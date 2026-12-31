import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CheckCircle2, ArrowRight, CalendarCheck } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { SERVICES } from "@/data/catalog";
import { siteConfig } from "@/lib/config";

export function generateStaticParams() {
  return SERVICES.filter((s) => s.enabled).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug && s.enabled);
  if (!service) return {};
  return {
    title: service.title,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug && s.enabled);
  if (!service) notFound();

  const isMaintenance = slug === "maintenance" || slug === "panel-cleaning";

  return (
    <PageShell
      eyebrow={service.eyebrow}
      title={service.title}
      description={service.summary}
    >
      <section className="section-container py-16 space-y-12">
        <div className="grid gap-8 lg:grid-cols-12">
          <Card className="lg:col-span-7 p-6 sm:p-8 space-y-5">
            <h2 className="text-xl font-bold text-primary">What&apos;s Included</h2>
            <ul className="space-y-3.5">
              {service.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink-primary/90 leading-relaxed">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="lg:col-span-5 p-6 sm:p-8 space-y-5 bg-primary text-white border-primary">
            <h2 className="text-xl font-bold">Ideal For</h2>
            <ul className="space-y-2.5 text-sm text-white/85">
              {service.idealFor.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4 flex flex-col gap-3">
              <Link
                href={isMaintenance ? "/book-maintenance" : "/quote"}
                className={buttonVariants({ variant: "solar", size: "md" })}
              >
                {isMaintenance ? "Schedule Maintenance" : siteConfig.quoteCtaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/book-inspection"
                className={buttonVariants({ variant: "outlineLight", size: "md" })}
              >
                <CalendarCheck className="h-4 w-4" />
                Book a Site Inspection
              </Link>
            </div>
          </Card>
        </div>

        <div>
          <h2 className="mb-6 text-2xl font-bold text-primary">Typical Process</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {service.workflow.map((step, i) => (
              <Card key={step} interactive className="p-5">
                <span className="text-xs font-bold uppercase tracking-wider text-secondary tabular-nums">
                  Step 0{i + 1}
                </span>
                <p className="mt-2 text-sm font-semibold text-primary leading-snug">{step}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
