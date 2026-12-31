import Link from "next/link";
import { ArrowRight, CalendarCheck, PhoneCall } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/card";
import { siteConfig } from "@/lib/config";

export function SustainableFutureScene() {
  return (
    <section
      id="scene-future"
      aria-label="Scene 06: Sustainable Future"
      className="relative overflow-hidden bg-gradient-to-b from-sky-tint via-forest-50 to-forest-900 pt-24 pb-20 text-center"
    >
      <div className="section-container relative z-10">
        <div className="mx-auto max-w-3xl space-y-6">
          <Badge>06 · Sustainable Future</Badge>
          <h2 className="text-3xl font-bold tracking-tight text-forest sm:text-5xl leading-tight">
            Start Your Solar Journey Today
          </h2>
          <p className="text-base sm:text-lg text-midnight/75 leading-relaxed">
            Join homes and businesses building a cleaner, more resilient energy
            future across Sri Lanka.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/quote"
              className={buttonVariants({ variant: "primary", size: "lg" })}
            >
              {siteConfig.quoteCtaLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/book-inspection"
              className={buttonVariants({ variant: "forest", size: "lg" })}
            >
              <CalendarCheck className="h-4 w-4" />
              Book a Site Inspection
            </Link>
            <Link
              href="/contact"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              <PhoneCall className="h-4 w-4" />
              Contact Us
            </Link>
          </div>
        </div>

        {/* Community Vector Vista */}
        <div className="mt-14 overflow-hidden rounded-3xl border border-white/40 bg-white/30 backdrop-blur-sm p-2 sm:p-4 shadow-card">
          <svg
            viewBox="0 0 1200 260"
            className="w-full h-auto"
            role="img"
            aria-label="Renewable energy community with solar-powered homes, commercial building, and greenery"
          >
            {/* Sun */}
            <circle cx="960" cy="70" r="38" fill="#FFC928" />
            <circle cx="960" cy="70" r="64" fill="#FFC928" fillOpacity="0.22" />

            {/* Rolling green hills */}
            <path d="M0 190 Q280 125 600 180 T1200 165 L1200 260 L0 260 Z" fill="#16A34A" fillOpacity="0.28" />
            <path d="M0 210 Q380 165 760 205 T1200 190 L1200 260 L0 260 Z" fill="#073B2A" />

            {/* Commercial Building */}
            <rect x="490" y="96" width="150" height="122" rx="6" fill="#FFFFFF" stroke="#D8E4DD" strokeWidth="2" />
            <rect x="502" y="88" width="126" height="10" rx="2" fill="#0B1628" />
            {[0, 1, 2].map((r) =>
              [0, 1, 2].map((c) => (
                <rect
                  key={`bw-${r}-${c}`}
                  x={510 + c * 40}
                  y={114 + r * 30}
                  width="28"
                  height="18"
                  rx="2"
                  fill="#DDF3FF"
                />
              )),
            )}

            {/* Left Solar Home */}
            <g transform="translate(150, 138)">
              <rect x="20" y="34" width="150" height="62" rx="3" fill="#F7FAF8" />
              <polygon points="0,38 95,0 190,38" fill="#0B1628" />
              <rect x="55" y="16" width="44" height="14" rx="2" fill="#16A34A" transform="rotate(-18 55 16)" />
              <rect x="44" y="52" width="32" height="22" rx="2" fill="#FFC928" />
              <rect x="108" y="52" width="28" height="44" rx="2" fill="#073B2A" />
            </g>

            {/* Right Solar Home */}
            <g transform="translate(800, 144)">
              <rect x="20" y="30" width="140" height="58" rx="3" fill="#F7FAF8" />
              <polygon points="0,34 90,0 180,34" fill="#0B1628" />
              <rect x="50" y="14" width="42" height="13" rx="2" fill="#16A34A" transform="rotate(-16 50 14)" />
              <rect x="42" y="48" width="28" height="20" rx="2" fill="#FFC928" />
              <rect x="100" y="48" width="26" height="40" rx="2" fill="#073B2A" />
            </g>

            {/* Trees */}
            {[85, 390, 710, 1055, 1110].map((tx, idx) => (
              <g key={tx} transform={`translate(${tx}, ${196 - (idx % 2) * 8})`}>
                <rect x="-3" y="0" width="6" height="24" fill="#04261B" />
                <circle cx="0" cy="-14" r={idx % 2 === 0 ? 22 : 17} fill="#16A34A" />
              </g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}
