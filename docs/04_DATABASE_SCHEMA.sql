-- =============================================================================
-- Database Schema: ValidatorVc (Supabase PostgreSQL)
-- Target System: validatorvc.com
-- Architect: Purneshwar (purneshwar.dev@gmail.com)
-- Guidelines: supabase-postgres-best-practices, strict RLS, zero data leakage
-- =============================================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- =============================================================================
-- 1. ENUMS & SHARED TYPES
-- =============================================================================
DO $$ BEGIN
    CREATE TYPE user_tier AS ENUM ('free', 'pro', 'founder_lifetime');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE validation_mode AS ENUM ('standard', 'stress_test');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- =============================================================================
-- 2. PHASE 1 TABLE: WAITLIST
-- Captures pre-launch early access signups with optional feature suggestions.
-- =============================================================================
CREATE TABLE IF NOT EXISTS public.waitlist (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT NOT NULL,
    feature_suggestion TEXT,
    source TEXT NOT NULL DEFAULT 'hero',
    referral_code TEXT UNIQUE DEFAULT encode(gen_random_bytes(6), 'hex'),
    referred_by TEXT,
    ip_hash TEXT,
    status TEXT NOT NULL DEFAULT 'pending',
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),

    -- Constraints
    CONSTRAINT waitlist_email_unique UNIQUE (email),
    CONSTRAINT waitlist_email_format CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$')
);

-- Indexes for Waitlist
CREATE INDEX IF NOT EXISTS idx_waitlist_email ON public.waitlist (email);
CREATE INDEX IF NOT EXISTS idx_waitlist_referral_code ON public.waitlist (referral_code);
CREATE INDEX IF NOT EXISTS idx_waitlist_created_at ON public.waitlist (created_at DESC);

-- Enable RLS for Waitlist
ALTER TABLE public.waitlist ENABLE ROW LEVEL SECURITY;

-- Explicit Table Grants (Required so anon and service_role have PostgreSQL table privileges)
GRANT ALL ON TABLE public.waitlist TO anon, authenticated, service_role;

-- Waitlist RLS Policies
-- Anon users can insert their own email into the waitlist
CREATE POLICY "Allow public anon inserts into waitlist"
    ON public.waitlist
    FOR INSERT
    TO anon, authenticated
    WITH CHECK (true);

-- Deny public reading of waitlist entries (protects founder email privacy)
CREATE POLICY "Deny public reading of waitlist"
    ON public.waitlist
    FOR SELECT
    TO anon
    USING (false);

-- Service role has unrestricted administrative access
CREATE POLICY "Allow service_role full management on waitlist"
    ON public.waitlist
    FOR ALL
    TO service_role
    USING (true)
    WITH CHECK (true);

-- =============================================================================
-- 3. PHASE 2 TABLE: PROFILES
-- Connected to Supabase auth.users via foreign key cascade.
-- =============================================================================
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL UNIQUE,
    full_name TEXT,
    avatar_url TEXT,
    tier user_tier NOT NULL DEFAULT 'free',
    credits_balance INT NOT NULL DEFAULT 5,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_profiles_email ON public.profiles (email);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

GRANT ALL ON TABLE public.profiles TO authenticated, service_role;

-- Profiles RLS Policies
CREATE POLICY "Users can read their own profile"
    ON public.profiles
    FOR SELECT
    TO authenticated
    USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
    ON public.profiles
    FOR UPDATE
    TO authenticated
    USING (auth.uid() = id)
    WITH CHECK (auth.uid() = id);

-- =============================================================================
-- 4. PHASE 2 TABLE: VALIDATIONS
-- Stores the 10-point AI Venture Validation audits.
-- =============================================================================
CREATE TABLE IF NOT EXISTS public.validations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    idea_title TEXT NOT NULL,
    idea_raw TEXT NOT NULL,
    category TEXT,
    mode validation_mode NOT NULL DEFAULT 'standard',
    viability_score INT NOT NULL CHECK (viability_score >= 0 AND viability_score <= 100),
    
    -- Structured JSON payloads for rapid frontend rendering
    competitors_json JSONB DEFAULT '[]'::jsonb,
    swot_analysis_json JSONB DEFAULT '{}'::jsonb,
    pricing_recommendations_json JSONB DEFAULT '{}'::jsonb,
    customer_pain_points_json JSONB DEFAULT '[]'::jsonb,
    
    full_report_markdown TEXT NOT NULL,
    is_public BOOLEAN NOT NULL DEFAULT false,
    view_count INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- Indexes for Validations
CREATE INDEX IF NOT EXISTS idx_validations_user_id ON public.validations (user_id);
CREATE INDEX IF NOT EXISTS idx_validations_is_public ON public.validations (is_public) WHERE is_public = true;
CREATE INDEX IF NOT EXISTS idx_validations_viability_score ON public.validations (viability_score DESC);
CREATE INDEX IF NOT EXISTS idx_validations_competitors_gin ON public.validations USING gin (competitors_json);

ALTER TABLE public.validations ENABLE ROW LEVEL SECURITY;

GRANT ALL ON TABLE public.validations TO anon, authenticated, service_role;

-- Validations RLS Policies
CREATE POLICY "Users can manage their own validations"
    ON public.validations
    FOR ALL
    TO authenticated
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Anyone can view public validations"
    ON public.validations
    FOR SELECT
    TO anon, authenticated
    USING (is_public = true);

-- =============================================================================
-- 5. PHASE 2 TABLE: SCRAPE_CACHE
-- Caches multi-source competitor and market query results for 72 hours.
-- =============================================================================
CREATE TABLE IF NOT EXISTS public.scrape_cache (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    query_hash TEXT NOT NULL UNIQUE,
    source_platform TEXT NOT NULL,
    raw_payload_json JSONB NOT NULL,
    expires_at TIMESTAMPTZ NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_scrape_cache_query_hash ON public.scrape_cache (query_hash);
CREATE INDEX IF NOT EXISTS idx_scrape_cache_expires_at ON public.scrape_cache (expires_at);

ALTER TABLE public.scrape_cache ENABLE ROW LEVEL SECURITY;

GRANT ALL ON TABLE public.scrape_cache TO service_role;

-- Scrape Cache RLS: Strictly accessible to backend service_role only
CREATE POLICY "Allow service_role full control on scrape_cache"
    ON public.scrape_cache
    FOR ALL
    TO service_role
    USING (true)
    WITH CHECK (true);

-- =============================================================================
-- 6. AUTOMATIC UPDATED_AT TRIGGER
-- Automatically keeps updated_at timestamps current on all modifications.
-- =============================================================================
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER trg_waitlist_updated_at
    BEFORE UPDATE ON public.waitlist
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_updated_at();

CREATE OR REPLACE TRIGGER trg_profiles_updated_at
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_updated_at();

CREATE OR REPLACE TRIGGER trg_validations_updated_at
    BEFORE UPDATE ON public.validations
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_updated_at();

-- =============================================================================
-- 7. NEW USER REGISTRATION PROFILE PROVISIONING TRIGGER
-- Hooks into Supabase Auth to automatically create profile record.
-- =============================================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, email, full_name, avatar_url, credits_balance, tier)
    VALUES (
        NEW.id,
        NEW.email,
        NEW.raw_user_meta_data->>'full_name',
        NEW.raw_user_meta_data->>'avatar_url',
        5,
        'free'
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_new_user();
