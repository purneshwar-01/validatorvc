"use client";

import * as React from "react";
import { motion } from "framer-motion";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown, HelpCircle, ShieldCheck } from "lucide-react";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    id: "item-1",
    question: "How is ValidatorVc different from asking ChatGPT or Claude?",
    answer:
      "General foundation models are conversational agents trained with RLHF to be encouraging, polite, and agreeable. When you present an idea, they hallucinate compliments and validate fatally flawed business models. ValidatorVc is an empirical truth engine: it queries 100+ live databases in real time (SEC filings, Reddit communities, GitHub repos, USPTO patents), cross-checks existing VC funding records, and identifies real CAC/regulatory blockers without polite sugarcoating.",
  },
  {
    id: "item-2",
    question: "Who is Yashi?",
    answer:
      "Yashi is ValidatorVc's signature AI Venture Partner mascot. Rather than an impersonal corporate search bar, Yashi embodies an objective, razor-sharp venture capitalist who reviews your business model, flags hidden assumptions, and gives you actionable feedback with humor and clarity.",
  },
  {
    id: "item-3",
    question: "Will my pitch deck or startup thesis remain confidential?",
    answer:
      "100% yes. Your inputs, decks, and thesis queries are strictly scoped to your private session and are never indexed by public search engines, sold to data brokers, or used to fine-tune public AI models. We treat every submission with tier-1 venture confidentiality.",
  },
  {
    id: "item-4",
    question: "How is the 0–100 Venture Viability Score calculated?",
    answer:
      "The Viability Score evaluates 4 core pillars: (1) Addressable TAM and willingness-to-pay velocity; (2) Incumbent & stealth competitor density; (3) CAC-to-LTV distribution friction; and (4) Regulatory / platform-dependency risk. Scores above 75 indicate favorable venture tailwinds; scores below 50 indicate fatal unit economics or red-ocean traps.",
  },
  {
    id: "item-5",
    question: "What live data sources does ValidatorVc query?",
    answer:
      "We connect directly to SEC EDGAR 10-K/10-Q corporate disclosures, USPTO patent grants and applications, Product Hunt launch history, GitHub commit frequency and open-source forks, Reddit founder sentiment across 15+ subreddits, Stripe Radar pricing benchmarks, Crunchbase venture rounds, and G2 buyer dissatisfaction reviews.",
  },
  {
    id: "item-6",
    question: "Can I export audits to share with angel investors or co-founders?",
    answer:
      "Yes. Every audit generates an executive Venture Viability Memorandum complete with source citations, unit economics breakdown, competitor matrix, and Yashi's partner verdict, exportable to vector PDF or via private shareable link.",
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24 border-t border-border/80 scroll-mt-24">
      <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-surface text-xs font-sans font-medium text-muted-foreground shadow-xs">
          <HelpCircle className="w-3.5 h-3.5 text-primary" />
          <span>Frequently Asked Questions</span>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="section-h2 font-display text-foreground">
            Everything You Need To Know
          </h2>
        </motion.div>
        <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto font-sans">
          Clear answers on our empirical research methodologies, data confidentiality, and viability scoring.
        </p>
      </div>

      <Accordion.Root
        type="single"
        collapsible
        className="w-full space-y-4"
        defaultValue="item-1"
      >
        {FAQS.map((faq) => (
          <Accordion.Item
            key={faq.id}
            value={faq.id}
            className="rounded-2xl border border-border/80 bg-surface/80 backdrop-blur-md overflow-hidden shadow-xs data-[state=open]:border-primary/40 transition-colors"
          >
            <Accordion.Header className="flex">
              <Accordion.Trigger className="flex flex-1 items-center justify-between p-6 text-left text-base sm:text-lg font-semibold text-foreground hover:text-primary transition-colors duration-150 cursor-pointer group">
                <span>{faq.question}</span>
                <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180 group-hover:text-primary" />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="px-6 pb-6 text-sm sm:text-base text-muted-foreground leading-relaxed data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up overflow-hidden">
              <div className="pt-2 border-t border-border/40 font-sans">
                {faq.answer}
              </div>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </section>
  );
}
