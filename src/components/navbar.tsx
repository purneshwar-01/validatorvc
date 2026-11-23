"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { getAssetUrl } from "@/lib/utils";
import { ArrowRight, Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);
  const { setTheme, resolvedTheme } = useTheme();
  const logoUrl = getAssetUrl("/brand/logo-static.jpg");

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (typeof window !== "undefined" && window.location.hash) {
      window.history.pushState(null, "", window.location.pathname);
    }
  };

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      window.history.pushState(null, "", `#${sectionId}`);
    }
  };

  return (
    <div className="sticky top-5 z-50 w-full px-4 flex justify-center pointer-events-none">
      <header className="pointer-events-auto max-w-fit rounded-full border border-border/80 bg-surface/85 backdrop-blur-md px-3.5 py-1.5 shadow-sm transition-[border-color,background-color,box-shadow] duration-150 hover:border-border flex items-center gap-3 sm:gap-6">
        {/* Brand Logo & Title */}
        <Link
          href="/"
          onClick={scrollToTop}
          className="flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus rounded-full"
          aria-label="ValidatorVc Home"
        >
          {/* Dark Mode Shielded Logo Container */}
          <div className="w-7 h-7 rounded-full border border-border/60 bg-surface/90 p-0.5 flex items-center justify-center overflow-hidden transition-transform duration-150 [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-105">
            <Image
              src={logoUrl}
              alt="ValidatorVc Logo"
              width={24}
              height={24}
              className="w-full h-full object-contain rounded-full"
              priority
            />
          </div>
          <span className="font-semibold tracking-tight text-foreground text-sm leading-none flex items-center">
            Validator<span className="text-primary">Vc</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav
          className="hidden md:flex items-center gap-5 text-xs font-medium text-muted-foreground"
          aria-label="Main Navigation"
        >
          <a
            href="#social-proof"
            onClick={(e) => scrollToSection(e, "social-proof")}
            className="hover:text-foreground transition-colors duration-150 cursor-pointer"
          >
            Social Proof
          </a>
          <a
            href="#problem"
            onClick={(e) => scrollToSection(e, "problem")}
            className="hover:text-foreground transition-colors duration-150 cursor-pointer"
          >
            Problem
          </a>
          <a
            href="#solution"
            onClick={(e) => scrollToSection(e, "solution")}
            className="hover:text-foreground transition-colors duration-150 cursor-pointer"
          >
            Solution
          </a>
          <a
            href="#how-it-works"
            onClick={(e) => scrollToSection(e, "how-it-works")}
            className="hover:text-foreground transition-colors duration-150 cursor-pointer"
          >
            How it Works
          </a>
          <a
            href="#faq"
            onClick={(e) => scrollToSection(e, "faq")}
            className="hover:text-foreground transition-colors duration-150 cursor-pointer"
          >
            FAQ
          </a>
        </nav>

        {/* Header Right Actions */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            className="p-1.5 rounded-full border border-border/70 bg-surface/80 text-foreground hover:bg-surface-elevated transition-colors cursor-pointer flex items-center justify-center"
            aria-label="Toggle color theme"
            title={mounted ? `Switch to ${resolvedTheme === "dark" ? "light" : "dark"} mode` : "Toggle theme"}
          >
            {mounted && resolvedTheme === "dark" ? (
              <Sun className="w-3.5 h-3.5 text-amber-400" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-zinc-600 dark:text-zinc-300" />
            )}
            {!mounted && <span className="w-3.5 h-3.5 block" />}
          </button>

          <a
            href="#waitlist"
            onClick={(e) => scrollToSection(e, "waitlist")}
            className="inline-flex items-center gap-1.5 bg-primary hover:bg-primary-hover text-white text-xs font-medium px-3.5 py-1.5 rounded-full transition-[background-color,box-shadow,transform] duration-150 shadow-xs hover:shadow-primary/25 active:scale-[0.98] cursor-pointer"
          >
            <span>Join Waitlist</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 rounded-full border border-border/80 bg-surface text-foreground hover:bg-surface-elevated transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Dropdown Modal / Pill Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -6 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto fixed top-20 inset-x-4 max-w-sm mx-auto z-50 rounded-2xl border border-border bg-surface/95 backdrop-blur-xl p-4 shadow-xl space-y-3 origin-top"
          >
            <nav className="flex flex-col gap-2 text-sm font-medium">
              <a
                href="#social-proof"
                onClick={(e) => scrollToSection(e, "social-proof")}
                className="px-3 py-2 rounded-lg hover:bg-surface-elevated text-foreground transition-colors"
              >
                Social Proof
              </a>
              <a
                href="#problem"
                onClick={(e) => scrollToSection(e, "problem")}
                className="px-3 py-2 rounded-lg hover:bg-surface-elevated text-foreground transition-colors"
              >
                Problem
              </a>
              <a
                href="#solution"
                onClick={(e) => scrollToSection(e, "solution")}
                className="px-3 py-2 rounded-lg hover:bg-surface-elevated text-foreground transition-colors"
              >
                Solution
              </a>
              <a
                href="#how-it-works"
                onClick={(e) => scrollToSection(e, "how-it-works")}
                className="px-3 py-2 rounded-lg hover:bg-surface-elevated text-foreground transition-colors"
              >
                How it Works
              </a>
              <a
                href="#faq"
                onClick={(e) => scrollToSection(e, "faq")}
                className="px-3 py-2 rounded-lg hover:bg-surface-elevated text-foreground transition-colors"
              >
                FAQ
              </a>
              <div className="pt-2 border-t border-border/60 flex items-center justify-between px-3">
                <span className="text-xs text-muted-foreground font-sans">Theme</span>
                <button
                  type="button"
                  onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
                  className="p-1.5 rounded-full border border-border/80 bg-surface text-foreground hover:bg-surface-elevated transition-colors cursor-pointer flex items-center gap-1.5 text-xs px-2.5"
                  aria-label="Toggle color theme"
                >
                  {mounted && resolvedTheme === "dark" ? (
                    <>
                      <Sun className="w-3.5 h-3.5 text-amber-400" />
                      <span>Light</span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-3.5 h-3.5 text-zinc-600" />
                      <span>Dark</span>
                    </>
                  )}
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Navbar;
