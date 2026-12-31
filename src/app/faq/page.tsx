import Link from "next/link";
import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { buttonVariants } from "@/components/ui/button";
import { FAQ_ITEMS } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers to common questions about solar systems, maintenance, calculators, and quotations in Sri Lanka.",
};

export default function FaqPage() {
  return (
    <PageShell
      eyebrow="Support & Answers"
      title="Frequently Asked Questions"
      description="Clear explanations of our solar installation process, system types, savings estimator assumptions, and maintenance services."
    >
      <section className="section-container py-16 max-w-4xl space-y-10">
        <FaqAccordion items={FAQ_ITEMS} />
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-surface-border bg-white p-6 shadow-card">
          <p className="text-sm font-medium text-primary">
            Still have a question? Speak directly with our team.
          </p>
          <Link href="/contact" className={buttonVariants({ variant: "primary", size: "sm" })}>
            Contact Us
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
