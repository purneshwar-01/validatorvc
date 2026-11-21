import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { getAssetUrl } from "@/lib/utils";

export function Footer() {
  const logoUrl = getAssetUrl("/brand/logo-static.jpg");

  return (
    <footer className="w-full border-t border-border bg-surface/50 backdrop-blur-xs transition-colors duration-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand Info */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg border border-border/60 bg-surface/90 p-0.5 flex items-center justify-center overflow-hidden">
              <Image
                src={logoUrl}
                alt="ValidatorVc Logo"
                width={28}
                height={28}
                className="w-full h-full object-contain rounded-md"
              />
            </div>
            <div>
              <p className="font-semibold text-sm text-foreground">ValidatorVc</p>
              <p className="text-xs text-muted-foreground">The AI Venture Partner & Idea Truth Engine</p>
            </div>
          </div>

          {/* Operational Status Badge */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-border/80 bg-surface text-xs font-sans font-medium text-muted-foreground">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-success opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-success" />
            </span>
            <span>All Systems Operational</span>
          </div>

          {/* Legal & Links */}
          <div className="flex items-center gap-6 text-xs text-muted-foreground">
            <a 
              href="mailto:purneshwar.dev@gmail.com" 
              className="hover:text-foreground transition-colors"
            >
              Contact
            </a>
            <a 
              href="#faq" 
              className="hover:text-foreground transition-colors"
            >
              FAQ
            </a>
            <span>© 2026 ValidatorVc</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
