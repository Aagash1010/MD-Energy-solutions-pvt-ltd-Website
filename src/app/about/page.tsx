import Link from "next/link";
import type { Metadata } from "next";
import { ShieldCheck, Users, Wrench, ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.companyName}'s engineering approach to solar installation and maintenance in Sri Lanka.`,
};

export default function AboutPage() {
  return (
    <PageShell
      eyebrow="About the Company"
      title={`About ${siteConfig.companyName}`}
      description="Committed to dependable solar engineering, transparent sizing, and structured after-sales maintenance across Sri Lanka."
    >
      <section className="section-container py-16 space-y-12">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: "Engineering Integrity",
              desc: "Every recommendation starts with realistic consumption analysis and a physical rooftop inspection — never inflated generation promises.",
            },
            {
              icon: Wrench,
              title: "Lifecycle Maintenance",
              desc: "Structured panel cleaning, electrical safety inspections, and documented service reports to protect system longevity.",
            },
            {
              icon: Users,
              title: "Customer Transparency",
              desc: "Clear quotations, explicit warranty documentation, and dedicated portals for tracking inspections and service visits.",
            },
          ].map((item) => (
            <Card key={item.title} interactive className="p-7 space-y-3.5">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-secondary-50 text-secondary">
                <item.icon className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-bold text-primary">{item.title}</h2>
              <p className="text-sm text-ink-body leading-relaxed">{item.desc}</p>
            </Card>
          ))}
        </div>

        <Card className="p-8 sm:p-10 bg-primary text-white border-primary flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-2xl font-bold text-shine-light">Ready to evaluate your rooftop?</h2>
            <p className="text-sm text-white/75 leading-relaxed">
              Official company registration, certifications, and team profiles can be updated here once confirmed by the client.
            </p>
          </div>
          <Link href="/quote" className={buttonVariants({ variant: "solar", size: "lg" })}>
            {siteConfig.quoteCtaLabel} <ArrowRight className="h-4 w-4" />
          </Link>
        </Card>
      </section>
    </PageShell>
  );
}
