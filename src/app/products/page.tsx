import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Badge, Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { PRODUCTS, SOLAR_PACKAGES } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Products & Solar Packages",
  description: "Explore configurable solar panels, inverters, battery storage, and system packages.",
};

export default function ProductsPage() {
  return (
    <PageShell
      eyebrow="Products & Packages"
      title="Configurable Solar Equipment & Packages"
      description="Sample catalog shown during development. Actual brands, specifications, warranties, and pricing are managed from the Admin Dashboard once approved."
    >
      <section className="section-container py-16 space-y-16">
        {/* Category Links */}
        <div className="flex flex-wrap gap-3">
          {[
            { label: "Solar Panels", href: "/products/panels" },
            { label: "Inverters", href: "/products/inverters" },
            { label: "Batteries", href: "/products/batteries" },
          ].map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              {c.label}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          ))}
        </div>

        {/* Packages */}
        <div>
          <h2 className="mb-6 text-2xl font-bold text-primary">Indicative Packages</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {SOLAR_PACKAGES.map((pkg) => (
              <Card key={pkg.slug} interactive className="flex flex-col p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <Badge>{pkg.systemType}</Badge>
                  <span className="text-xs font-semibold text-ink-secondary">{pkg.capacity}</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-primary">{pkg.name}</h3>
                  <p className="text-xs text-ink-secondary mt-1">{pkg.target}</p>
                </div>
                <ul className="flex-1 space-y-2.5 text-sm text-ink-primary/85">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-secondary" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="border-t border-surface-border pt-4 flex items-center justify-between">
                  <span className="text-xs font-bold text-primary">{pkg.priceLabel}</span>
                  <Link href="/quote" className={buttonVariants({ variant: "primary", size: "sm" })}>
                    Enquire
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Featured Equipment */}
        <div>
          <h2 className="mb-6 text-2xl font-bold text-primary">Hardware Categories (Placeholder)</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((p) => (
              <Card key={p.id} interactive className="p-6 space-y-3">
                <Badge variant="outline" className="capitalize">{p.category}</Badge>
                <h3 className="text-base font-bold text-primary">{p.name}</h3>
                <p className="text-xs font-semibold text-secondary">{p.rating} · {p.brand}</p>
                <p className="text-sm text-ink-body leading-relaxed">{p.summary}</p>
                <p className="text-[11px] text-ink-secondary pt-1">{p.warrantyNote}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
