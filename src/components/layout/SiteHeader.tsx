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
          ? "bg-gradient-to-b from-primary/70 via-primary/35 to-transparent border-b border-white/10"
          : "bg-white/95 backdrop-blur-md border-b border-primary/12 shadow-sm",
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
                  onClick={() =>
                    setOpenDropdown((prev) =>
                      prev === item.label ? null : item.label,
                    )
                  }
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-semibold transition-colors",
                    isLightText
                      ? "text-white hover:text-white hover:bg-white/15"
                      : "text-primary hover:text-secondary hover:bg-secondary-50",
                  )}
                  aria-expanded={openDropdown === item.label}
                >
                  {item.label}
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform duration-200",
                      openDropdown === item.label && "rotate-180",
                    )}
                  />
                </button>
                {openDropdown === item.label && (
                  <div className="absolute left-0 top-full pt-2 w-60">
                    <div className="rounded-2xl border border-primary/15 bg-white p-2 shadow-elevated">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setOpenDropdown(null)}
                          className="block rounded-xl px-3.5 py-2.5 text-sm font-semibold text-primary hover:bg-secondary-50 hover:text-secondary transition-colors"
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
                  "rounded-full px-3.5 py-2 text-sm font-semibold transition-colors",
                  isLightText
                    ? "text-white hover:text-white hover:bg-white/15"
                    : "text-primary hover:text-secondary hover:bg-secondary-50",
                )}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
            className={cn(
              "inline-flex items-center gap-1.5 text-sm font-semibold transition-colors",
              isLightText
                ? "text-white hover:text-accent-light"
                : "text-primary hover:text-secondary",
            )}
          >
            <Phone className="h-4 w-4" />
            <span className="hidden xl:inline">{siteConfig.phone}</span>
          </a>
          <Link
            href="/quote"
            className={buttonVariants({
              variant: isLightText ? "solar" : "forest",
              size: "sm",
            })}
          >
            {siteConfig.quoteCtaLabel}
          </Link>
        </div>

        <button
          type="button"
          className={cn(
            "inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border-2 transition-colors",
            isLightText
              ? "border-white/40 bg-primary/30 text-white hover:bg-white/15"
              : "border-primary/20 bg-surface text-primary hover:bg-secondary-50",
          )}
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-primary/15 bg-white px-4 pb-6 pt-4 shadow-elevated">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-primary hover:bg-secondary-50 hover:text-secondary"
            >
              Home
            </Link>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-primary hover:bg-secondary-50 hover:text-secondary"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-primary hover:bg-secondary-50 hover:text-secondary"
            >
              Contact
            </Link>
            <div className="mt-4 flex flex-col gap-2.5 border-t border-primary/12 pt-4">
              <Link
                href="/quote"
                onClick={() => setMobileOpen(false)}
                className={buttonVariants({ variant: "forest", size: "md" })}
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
