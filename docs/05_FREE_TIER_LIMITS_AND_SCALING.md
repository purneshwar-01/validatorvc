# Free Tier Capacity Math & Scaling Blueprint — ValidatorVc

**Target Baseline:** 1,000 Daily Active Users (DAU) & up to 1,000 concurrent hits/second viral bursts.  
**Philosophy:** Zero-cost bootstrap architecture engineered with mathematical rigor. Every infrastructure component is configured to stay within genuine free-tier limits without risk of surprise cloud billing or service blackout.

---

## 1. Comprehensive Free-Tier Infrastructure Matrix

| Service | Free Tier Allocation | ValidatorVc Usage (1,000 DAU) | Safety Buffer | Cost |
| :--- | :--- | :--- | :--- | :--- |
| **Cloudflare Pages** | Unlimited requests, unlimited bandwidth | ~250,000 reqs/month | **Infinite / 100%** | **$0.00** |
| **Cloudflare R2** | 10 GB storage, 1M Class A, 10M Class B, $0 egress | 0.026 GB storage, ~30,000 Class B ops | **99.7% Headroom** | **$0.00** |
| **Cloudflare Turnstile** | Unlimited challenges/month | ~5,000 challenges/month | **100% Free** | **$0.00** |
| **Supabase PostgreSQL** | 500 MB database, 50,000 MAU Auth, 2 GB egress | ~35 MB DB size, ~1,500 MAU, ~250 MB egress | **93% Headroom** | **$0.00** |
| **Upstash Redis** | 10,000 commands/day, 256 MB memory | ~4,500 commands/day (burst queue & rate limit) | **55% Headroom** | **$0.00** |
| **Groq AI (Llama-3.3-70b)** | 30 RPM, 6,000 TPM, 14,400 RPD | Primary engine for ~1,200 requests/day | Protected by Queue | **$0.00** |
| **Cerebras AI** | 30 RPM, 1M tokens/day | Secondary fallback engine | 80% Buffer | **$0.00** |
| **Google Gemini 2.5 Flash** | 15 RPM, 1,500 RPD, 1M TPM | Tertiary multimodal fallback | 75% Buffer | **$0.00** |
| **OpenRouter (:free)** | Varies per model (zero rate floor) | Quaternary ultimate safety net | 100% Redundant | **$0.00** |
| **Tavily Search API** | 1,000 searches/month | ~400 cache-miss queries/month | Supabase 72h Cache | **$0.00** |
| **Jina Reader (r.jina.ai)** | Free public markdown scraping proxy | Fallback web extraction | Unlimited | **$0.00** |

---

## 2. Rigorous Capacity Math for 1,000 DAU

### 2.1 Bandwidth & Media Delivery (The 26 MB Asset Challenge)
- **Problem Statement:** Loading 3D models (`character.vrm` 17.4 MB, `Walking.fbx` 4.04 MB, `Waving.fbx` 3.77 MB) and `logo-intro.mp4` (886 KB) for 1,000 daily visitors would consume **26.1 GB/day (~780 GB/month)**, which would immediately bankrupt or suspend standard Vercel/AWS bandwidth free tiers.
- **The Solution:** Cloudflare R2 + HTTP Edge Cache.
  - Cloudflare R2 has **$0.00 egress fees forever**.
  - All media assets are served with:
    `Cache-Control: public, max-age=31536000, immutable`
  - Browser Cache Hit Rate: **~78%** on repeat founder visits.
  - Net monthly Cloudflare R2 egress billed: **$0.00**.

### 2.2 Database Storage Math (Supabase 500 MB Free Tier)
- **Waitlist Record:** `~280 bytes` per row.
  - 10,000 waitlist signups = `2.8 MB` (< 1% of 500 MB).
- **Validation Record (Phase 2):**
  - Average structured report JSON: `~12 KB`.
  - Average markdown report: `~8 KB`.
  - Total per validation: `~20 KB`.
  - 1,000 active validations = `20 MB`.
  - At 1,000 validations/month with a 6-month retention: `~120 MB` (24% of 500 MB).
  - Safe operating runway on free tier: **> 18 months**.

### 2.3 Upstash Redis Burst Absorption Math (1,000 hits/sec)
When a post goes viral on Hacker News, Reddit, or Product Hunt:
- Traffic spike: **1,000 concurrent hits/sec**.
- Direct database writes would trigger PostgreSQL connection pool exhaustion (Supabase free tier max connections = 60).
- **Architecture Defense:**
  1. Requests hit Cloudflare Pages edge.
  2. Edge route queries Upstash Redis using REST pipeline (`@upstash/ratelimit`).
  3. Sliding window checks IP limit in < 15ms.
  4. If user is over quota: Instantly returns `429 Too Many Requests` with friendly countdown header, shedding 90% of abusive load before reaching Supabase.
  5. 10,000 daily commands budget:
     - 1,000 DAU × 3 average checks = 3,000 checks.
     - Leaves 7,000 commands for burst dampening.

### 2.4 Multi-Tier LLM Fallback Math (Zero Downtime)
Groq provides 30 requests/minute (RPM) on `llama-3.3-70b-versatile`.
- If 45 founders submit ideas simultaneously in a 60-second window:
  - First 30 requests: Processed by **Groq** in < 400ms.
  - Requests 31–45: Receive `429` from Groq → catch block immediately routes to **Cerebras** (30 RPM capacity).
  - If both saturated: Route to **Gemini 2.5 Flash** (15 RPM capacity).
  - Combined immediate concurrent throughput: **75 validations/minute** across free tiers.
  - If all free tiers exceed limits: Upstash queue holds request in pending state for 15 seconds rather than dropping the user.

### 2.5 100+ Sites Scraping & Search Quotas
- Tavily Free Tier: **1,000 queries/month**.
- 1,000 DAU generating 300 validations/month:
  - Without cache: 300 validations × 3 search queries = 900 queries (dangerously close to 1,000 limit).
  - With Supabase 72h Scrape Cache: ~45% of ideas overlap in popular categories (AI wrappers, CRM, productivity), dropping queries to ~495/month.
  - If Tavily reaches 1,000: Auto-failover executes **DuckDuckGo HTML search + Jina Reader (`r.jina.ai`)**, providing $0.00 unlimited fallback.

### 2.6 Supabase Free-Tier Inactivity Auto-Pause Prevention (3-Day GitHub Ping)
- **Problem Statement:** Supabase automatically pauses Free Tier databases after 7 consecutive days of zero database requests, causing cold startup delays or temporary API errors for returning visitors.
- **Automated Keep-Alive Solution:** `.github/workflows/supabase-keepalive.yml` runs every 3 days (`cron: "0 0 */3 * *"`) via GitHub Actions to send an authenticated `GET` request to `${{ secrets.SUPABASE_URL }}/rest/v1/` with `apikey: ${{ secrets.SUPABASE_ANON_KEY }}`.
- **Resource Footprint:** Consumes < 10 seconds of GitHub Actions runner time per month ($0.00 cost within GitHub's 2,000 free minutes/month).
- **Result:** Keeps the PostgreSQL instance and PostgREST connection pool persistently warm and active indefinitely.

---

## 3. Paid-Upgrade Trigger Thresholds

We strictly maintain the free tier until revenue or user metrics objectively justify upgrading:

```mermaid
flowchart TD
    Free["Free Tier Operation (1,000 DAU / $0 Burn)"] --> MetricCheck{"Metrics Trigger Met?"}
    MetricCheck -- "Waitlist > 25,000 / MRR > $500" --> UpstashPro["1. Upstash Pay-As-You-Go ($0.20/100K commands)"]
    MetricCheck -- "DB Size > 400 MB / MRR > $1,000" --> SupabasePro["2. Supabase Pro Plan ($25/mo)"]
    MetricCheck -- "Concurrent Validations > 100/min" --> GroqPaid["3. Groq Provisioned Throughput ($0.59/M tokens)"]
    MetricCheck -- "MRR > $2,500" --> CFEnterprise["4. Cloudflare Pro ($20/mo for Advanced WAF)"]
```

### Trigger 1: Upstash Pay-As-You-Go
- **Condition:** Daily Redis commands exceed 9,000/day for 3 consecutive days.
- **Cost:** ~$0.20 per 100,000 requests.
- **Monthly Impact:** ~$5.00/month.

### Trigger 2: Supabase Pro Tier ($25/month)
- **Condition:** Database storage reaches 400 MB (80% of free limit) OR active validations exceed 10,000/month.
- **Benefits:** 8 GB storage, 100,000 MAU, compute upgrade from micro to small, point-in-time recovery (PITR).

### Trigger 3: Groq Paid API Tier
- **Condition:** Monthly Revenue (MRR) exceeds $500 from Phase 5 micro-transactions (Razorpay/Stripe).
- **Cost:** Pay-per-token at ~$0.59 / million input tokens, ~$0.79 / million output tokens.
- **Unit Economics:** Each 15-page validation costs ~$0.008 to generate; sold at ₹99 ($1.18) or $3.00, yielding a **98%+ gross margin**.
