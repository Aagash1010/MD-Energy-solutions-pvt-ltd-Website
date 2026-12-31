"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";

const navItems = [
  {
    label: "Solutions",
    href: "/services/residential",
    children: [
      { label: "Residential Solar", href: "/services/residential" },
      { label: "Commercial Solar", href: "/services/commercial" },
      { label: "Industrial Solar", href: "/services/industrial" },
      { label: "On-Grid Systems", href: "/services/on-grid" },
      { label: "Off-Grid Systems", href: "/services/off-grid" },
      { label: "Hybrid Systems", href: "/services/hybrid" },
    ],
  },
  { label: "Products", href: "/products" },
  { label: "Maintenance", href: "/services/maintenance" },
  { label: "Projects", href: "/projects" },
  { label: "Calculator", href: "/calculator" },
  { label: "About", href: "/about" },
];

export function SiteHeader({ transparent = false }: { transparent?: boolean }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isLightText = transparent && !scrolled && !mobileOpen;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        isLightText
          ? "bg-transparent border-b border-transparent"
          : "bg-white/95 backdrop-blur-md border-b border-surface-border shadow-sm",
      )}
    >
      <div className="section-container flex h-20 items-center justify-between gap-4">
        <BrandLogo variant={isLightText ? "light" : "dark"} />

        <nav
          className="hidden lg:flex items-center gap-1"
          aria-label="Primary navigation"
        >
          {navItems.map((item) =>
            item.children ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                    isLightText
                      ? "text-white/90 hover:text-white hover:bg-white/10"
                      : "text-midnight/80 hover:text-forest hover:bg-forest-50",
                  )}
                  aria-expanded={openDropdown === item.label}
                >
                  {item.label}
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
                {openDropdown === item.label && (
                  <div className="absolute left-0 top-full pt-2 w-56">
                    <div className="rounded-2xl border border-surface-border bg-white p-2 shadow-elevated">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-midnight/85 hover:bg-forest-50 hover:text-forest transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                  isLightText
                    ? "text-white/90 hover:text-white hover:bg-white/10"
                    : "text-midnight/80 hover:text-forest hover:bg-forest-50",
                )}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
            className={cn(
              "inline-flex items-center gap-1.5 text-sm font-medium transition-colors",
              isLightText
                ? "text-white/90 hover:text-solar-yellow"
                : "text-forest hover:text-solar-green",
            )}
          >
            <Phone className="h-4 w-4" />
            <span className="hidden xl:inline">{siteConfig.phone}</span>
          </a>
          <Link
            href="/quote"
            className={buttonVariants({
              variant: isLightText ? "solar" : "primary",
              size: "sm",
            })}
          >
            {siteConfig.quoteCtaLabel}
          </Link>
        </div>

        <button
          type="button"
          className={cn(
            "inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border transition-colors",
            isLightText
              ? "border-white/25 text-white hover:bg-white/10"
              : "border-surface-border text-forest hover:bg-forest-50",
          )}
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-surface-border bg-white px-4 pb-6 pt-4 shadow-elevated">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-midnight hover:bg-forest-50 hover:text-forest"
            >
              Home
            </Link>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-midnight hover:bg-forest-50 hover:text-forest"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-midnight hover:bg-forest-50 hover:text-forest"
            >
              Contact
            </Link>
            <div className="mt-4 flex flex-col gap-2.5 border-t border-surface-border pt-4">
              <Link
                href="/quote"
                onClick={() => setMobileOpen(false)}
                className={buttonVariants({ variant: "primary", size: "md" })}
              >
                {siteConfig.quoteCtaLabel}
              </Link>
              <a
                href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                className={buttonVariants({ variant: "outline", size: "md" })}
              >
                <Phone className="h-4 w-4" />
                {siteConfig.phone}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
