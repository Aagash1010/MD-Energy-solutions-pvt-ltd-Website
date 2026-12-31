import Link from "next/link";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { siteConfig } from "@/lib/config";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-midnight text-white/80">
      <div className="section-container py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <BrandLogo variant="light" />
            <p className="text-sm leading-relaxed text-white/65">
              {siteConfig.tagline}. Placeholder company details can be updated
              anytime from the administration settings.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Solar Solutions
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/services/residential" className="hover:text-solar-yellow transition-colors">
                  Residential Solar
                </Link>
              </li>
              <li>
                <Link href="/services/commercial" className="hover:text-solar-yellow transition-colors">
                  Commercial Solar
                </Link>
              </li>
              <li>
                <Link href="/services/industrial" className="hover:text-solar-yellow transition-colors">
                  Industrial Solar
                </Link>
              </li>
              <li>
                <Link href="/services/hybrid" className="hover:text-solar-yellow transition-colors">
                  Hybrid &amp; Battery Storage
                </Link>
              </li>
              <li>
                <Link href="/services/maintenance" className="hover:text-solar-yellow transition-colors">
                  Maintenance &amp; Cleaning
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/calculator" className="hover:text-solar-yellow transition-colors">
                  Solar Savings Calculator
                </Link>
              </li>
              <li>
                <Link href="/quote" className="hover:text-solar-yellow transition-colors">
                  Request a Quotation
                </Link>
              </li>
              <li>
                <Link href="/book-inspection" className="hover:text-solar-yellow transition-colors">
                  Book a Site Inspection
                </Link>
              </li>
              <li>
                <Link href="/book-maintenance" className="hover:text-solar-yellow transition-colors">
                  Book Maintenance
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-solar-yellow transition-colors">
                  FAQ &amp; Solar Education
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-solar-yellow" />
                <span>{siteConfig.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-solar-yellow" />
                <a
                  href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                  className="hover:text-white transition-colors"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-solar-yellow" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-white transition-colors"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-solar-yellow" />
                <span>{siteConfig.businessHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/50 sm:flex-row">
          <p>
            © {year} {siteConfig.companyName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
