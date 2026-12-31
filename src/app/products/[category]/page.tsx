import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Badge, Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { PRODUCTS } from "@/data/catalog";

const categoryMeta = {
  panels: { title: "Solar Panel Products", desc: "Placeholder module listings awaiting client-approved datasheets and brands." },
  inverters: { title: "Inverter Products", desc: "Grid-tie and hybrid inverter placeholders awaiting approved manufacturer details." },
  batteries: { title: "Battery Storage Products", desc: "Energy storage module placeholders awaiting approved specifications and warranty terms." },
} as const;

type CategoryKey = keyof typeof categoryMeta;

export function generateStaticParams() {
  return [{ category: "panels" }, { category: "inverters" }, { category: "batteries" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const meta = categoryMeta[category as CategoryKey];
  if (!meta) return {};
  return { title: meta.title, description: meta.desc };
}

export default async function ProductCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  if (!(category in categoryMeta)) notFound();
  const key = category as CategoryKey;
  const items = PRODUCTS.filter((p) => p.category === key);

  return (
    <PageShell
      eyebrow="Product Category"
      title={categoryMeta[key].title}
      description={categoryMeta[key].desc}
    >
      <section className="section-container py-16 space-y-8">
        <Link href="/products" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-secondary transition-colors">
          <ArrowLeft className="h-4 w-4" /> All Products &amp; Packages
        </Link>
        <div className="grid gap-6 md:grid-cols-2">
          {items.map((p) => (
            <Card key={p.id} interactive className="p-6 space-y-3">
              <div className="flex items-center justify-between">
                <Badge>{p.rating}</Badge>
                <span className="text-xs text-ink-secondary">{p.brand}</span>
              </div>
              <h2 className="text-lg font-bold text-primary">{p.name}</h2>
              <p className="text-sm text-ink-body leading-relaxed">{p.summary}</p>
              <div className="flex items-center justify-between pt-3 border-t border-surface-border">
                <span className="text-xs text-ink-secondary">{p.warrantyNote}</span>
                <Link href="/quote" className={buttonVariants({ variant: "outline", size: "sm" })}>
                  Request Quote <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
