"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Sun,
  BatteryCharging,
  UtilityPole,
  Wrench,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import { SavingsScene } from "@/components/solar-journey/SavingsScene";

type SystemMode = "on-grid" | "off-grid" | "hybrid";

const MODE_COPY: Record<
  SystemMode,
  { label: string; desc: string; battery: boolean; grid: boolean }
> = {
  "on-grid": {
    label: "On-Grid",
    desc: "Powers daytime loads directly from solar and interacts with the national electricity grid. No battery storage required.",
    battery: false,
    grid: true,
  },
  "off-grid": {
    label: "Off-Grid",
    desc: "Independent solar generation paired with dedicated battery storage for locations without reliable grid access.",
    battery: true,
    grid: false,
  },
  hybrid: {
    label: "Hybrid",
    desc: "Combines rooftop solar, battery storage for outage continuity, and national grid connectivity in one intelligent system.",
    battery: true,
    grid: true,
  },
};

export function CinematicSolarExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [progressPct, setProgressPct] = useState(0);
  const [systemMode, setSystemMode] = useState<SystemMode>("hybrid");
  const modeInfo = MODE_COPY[systemMode];

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Subtle continuous progress bar
      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => setProgressPct(Math.round(self.progress * 100)),
      });

      // Gentle architectural parallax / Ken Burns zoom on each photographic stage
      gsap.utils.toArray<HTMLElement>(".cs-parallax-media").forEach((media) => {
        gsap.fromTo(
          media,
          { scale: 1.08, yPercent: -3 },
          {
            scale: 1,
            yPercent: 3,
            ease: "none",
            scrollTrigger: {
              trigger: media.closest("section"),
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });

      // Editorial copy reveal (subtle, reversible)
      gsap.utils.toArray<HTMLElement>(".cs-reveal").forEach((block) => {
        gsap.from(block, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: "power2.out",
          scrollTrigger: {
            trigger: block,
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        });
      });

      // Planning blueprint SVG draw reveal
      gsap.from(".cs-plan-rect", {
        opacity: 0,
        scale: 0.92,
        transformOrigin: "center",
        stagger: 0.06,
        duration: 0.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "#stage-planning",
          start: "top 65%",
          toggleActions: "play none none reverse",
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="relative bg-midnight text-white">
      {/* Subtle Top Scroll Progress Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-20 z-40 h-0.5 bg-white/10"
      >
        <div
          className="h-full bg-gradient-to-r from-solar-yellow to-solar-green transition-all duration-75"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* STAGE 01 — REAL HOUSE INTRODUCTION (Editorial Hero, NO oversized glass card) */}
      <section
        id="stage-hero"
        className="relative flex min-h-screen items-end overflow-hidden pb-16 pt-32 sm:pb-24"
      >
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/media/images/stage-01-hero-house.jpg"
            alt="Contemporary tropical luxury residence before solar panel installation"
            fill
            priority
            sizes="100vw"
            className="cs-parallax-media object-cover object-center"
          />
          {/* Restrained dark editorial scrim for crisp readability without covering architecture */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-midnight/90 via-midnight/35 to-midnight/40"
          />
        </div>

        <div className="section-container relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-5">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-solar-yellow">
              <Sun className="h-4 w-4" />
              {siteConfig.tagline}
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.06]">
              Power Your Home.
              <br />
              Transform Your Future.
            </h1>
            <p className="max-w-xl text-base text-white/85 sm:text-lg leading-relaxed">
              Professional solar installation and maintenance solutions for
              homes, commercial properties, and industries across Sri Lanka.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/quote"
                className={buttonVariants({ variant: "solar", size: "lg" })}
              >
                {siteConfig.quoteCtaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services/residential"
                className={buttonVariants({ variant: "outlineLight", size: "lg" })}
              >
                Explore Our Services
              </Link>
            </div>
          </div>

          <a
            href="#calculator-section"
            className="hidden lg:inline-flex items-center gap-2 self-end text-xs font-semibold uppercase tracking-[0.14em] text-white/80 hover:text-solar-yellow transition-colors"
          >
            Skip to Calculator
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>

      {/* STAGE 02 — PROFESSIONAL SITE INSPECTION */}
      <section
        id="stage-inspection"
        className="relative flex min-h-[88vh] items-center overflow-hidden bg-midnight"
      >
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/media/images/stage-02-inspection.jpg"
            alt="Solar engineers conducting a professional rooftop site inspection"
            fill
            sizes="100vw"
            className="cs-parallax-media object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-midnight/88 via-midnight/50 to-transparent" />
        </div>

        <div className="section-container relative z-10 py-24">
          <div className="cs-reveal max-w-xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-solar-yellow">
              Stage 01 · Site Assessment
            </span>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl leading-tight">
              Every Installation Begins with a Professional Assessment
            </h2>
            <p className="text-base text-white/82 leading-relaxed">
              Our field engineers inspect roof structure, sun exposure, shading
              patterns, and electrical capacity before recommending a system.
            </p>
            <ul className="space-y-2 pt-2 text-sm text-white/85">
              {[
                "Structural & roof material condition check",
                "Usable roof area & shading analysis",
                "Safe fall-protection & access planning",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-solar-green" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* STAGE 03 — SOLAR SYSTEM PLANNING (Architectural Layout Overlay) */}
      <section
        id="stage-planning"
        className="bg-surface py-24 sm:py-28 text-charcoal"
      >
        <div className="section-container">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="cs-reveal lg:col-span-5 space-y-4">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-solar-green">
                Stage 02 · System Planning
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-forest sm:text-4xl leading-tight">
                Thoughtful Rooftop Layout &amp; Clearances
              </h2>
              <p className="text-charcoal/75 leading-relaxed">
                We map proposed panel rows, service walkways, and conduit paths
                directly over your property&apos;s roofline before installation
                begins. Illustrative layout — final engineering drawings are
                prepared after site inspection.
              </p>
              <div className="pt-2">
                <Link
                  href="/book-inspection"
                  className={buttonVariants({ variant: "forest", size: "md" })}
                >
                  <CalendarCheck className="h-4 w-4" />
                  Book a Site Inspection
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-3xl border border-surface-border shadow-elevated">
                <Image
                  src="/media/images/stage-01-hero-house.jpg"
                  alt="Modern residential roof with illustrative proposed solar panel planning overlay"
                  width={1280}
                  height={720}
                  className="block w-full h-auto object-cover"
                />
                {/* Restrained Architectural Blueprint Overlay */}
                <svg
                  viewBox="0 0 1280 720"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  <g transform="translate(460, 155) skewX(-18) rotate(-4)">
                    {[0, 1, 2, 3, 4].map((c) =>
                      [0, 1].map((r) => (
                        <rect
                          key={`${c}-${r}`}
                          x={c * 66}
                          y={r * 42}
                          width="58"
                          height="34"
                          rx="2"
                          fill="#16C784"
                          fillOpacity="0.22"
                          stroke="#FFCA48"
                          strokeWidth="2"
                          className="cs-plan-rect"
                        />
                      )),
                    )}
                  </g>
                </svg>
                <div className="absolute bottom-4 left-4 rounded-full bg-midnight/80 px-4 py-1.5 text-[11px] font-semibold text-white backdrop-blur-sm">
                  Illustrative Proposed Layout Overlay
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STAGE 04 — ROOFTOP PREPARATION */}
      <section
        id="stage-mounting"
        className="relative flex min-h-[84vh] items-center overflow-hidden bg-midnight"
      >
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/media/images/stage-04-mounting.jpg"
            alt="Technicians installing anodized aluminum solar mounting rails on a sloped roof"
            fill
            sizes="100vw"
            className="cs-parallax-media object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-midnight/88 via-midnight/45 to-transparent" />
        </div>

        <div className="section-container relative z-10 py-24">
          <div className="cs-reveal ml-auto max-w-xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-solar-yellow">
              Stage 03 · Rooftop Preparation
            </span>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl leading-tight">
              Precision from the Foundation
            </h2>
            <p className="text-base text-white/82 leading-relaxed">
              Corrosion-resistant mounting rails and weather-sealed roof
              attachments establish a durable, properly ventilated structure
              engineered for Sri Lankan weather conditions.
            </p>
          </div>
        </div>
      </section>

      {/* STAGE 05 — SOLAR PANEL INSTALLATION */}
      <section
        id="stage-installation"
        className="relative flex min-h-[88vh] items-center overflow-hidden bg-midnight"
      >
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/media/images/stage-05-panel-install.jpg"
            alt="Solar technicians carrying and mounting monocrystalline solar panels onto rooftop rails"
            fill
            sizes="100vw"
            className="cs-parallax-media object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-midnight/88 via-midnight/45 to-transparent" />
        </div>

        <div className="section-container relative z-10 py-24">
          <div className="cs-reveal max-w-xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-solar-yellow">
              Stage 04 · Panel Installation
            </span>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl leading-tight">
              Transforming Sunlight into Your Power Source
            </h2>
            <p className="text-base text-white/82 leading-relaxed">
              Trained installation crews carefully position, align, and secure
              high-efficiency solar modules with clean framing and disciplined
              rooftop safety practices.
            </p>
          </div>
        </div>
      </section>

      {/* STAGE 06 — SYSTEM INTEGRATION (Educational On-Grid / Off-Grid / Hybrid Selector) */}
      <section
        id="stage-integration"
        className="bg-surface-alt py-24 sm:py-28 text-charcoal"
      >
        <div className="section-container">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-surface-border shadow-elevated">
                <Image
                  src="/media/images/stage-06-integration.jpg"
                  alt="Modern wall-mounted solar inverter, isolator enclosure, and lithium battery cabinet"
                  width={1200}
                  height={675}
                  className="block w-full h-auto object-cover"
                />
              </div>
            </div>

            <div className="cs-reveal lg:col-span-6 space-y-5">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-solar-green">
                Stage 05 · System Integration
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-forest sm:text-4xl leading-tight">
                Cleanly Integrated Inverter &amp; Storage Systems
              </h2>
              <p className="text-charcoal/75 leading-relaxed">
                Explore how your solar array connects with the inverter,
                optional lithium battery storage, and the national grid.
              </p>

              {/* System Selector placed inside its relevant educational section */}
              <div
                role="tablist"
                aria-label="Solar system configuration"
                className="inline-flex rounded-full border border-surface-border bg-white p-1 shadow-sm"
              >
                {(["on-grid", "off-grid", "hybrid"] as SystemMode[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    role="tab"
                    aria-selected={systemMode === m}
                    onClick={() => setSystemMode(m)}
                    className={cn(
                      "rounded-full px-4 py-2 text-xs font-semibold transition-all",
                      systemMode === m
                        ? "bg-forest text-white shadow-sm"
                        : "text-charcoal/70 hover:text-forest",
                    )}
                  >
                    {MODE_COPY[m].label}
                  </button>
                ))}
              </div>

              <p className="text-sm text-charcoal/80 leading-relaxed">
                {modeInfo.desc}
              </p>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div
                  className={cn(
                    "flex items-center gap-2.5 rounded-2xl border p-3.5 text-xs font-semibold",
                    modeInfo.battery
                      ? "border-solar-green/40 bg-forest-50 text-forest"
                      : "border-surface-border bg-white/60 text-charcoal/45",
                  )}
                >
                  <BatteryCharging className="h-4 w-4 shrink-0" />
                  <span>{modeInfo.battery ? "Battery Storage Active" : "No Battery Bank"}</span>
                </div>
                <div
                  className={cn(
                    "flex items-center gap-2.5 rounded-2xl border p-3.5 text-xs font-semibold",
                    modeInfo.grid
                      ? "border-solar-yellow/60 bg-solar-yellow/10 text-midnight"
                      : "border-surface-border bg-white/60 text-charcoal/45",
                  )}
                >
                  <UtilityPole className="h-4 w-4 shrink-0" />
                  <span>{modeInfo.grid ? "Grid Connected" : "Grid Independent"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STAGE 07 — TESTING & COMMISSIONING */}
      <section
        id="stage-commissioning"
        className="relative flex min-h-[82vh] items-center overflow-hidden bg-midnight"
      >
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/media/images/stage-07-commissioning.jpg"
            alt="Engineer inspecting and commissioning a residential solar inverter system"
            fill
            sizes="100vw"
            className="cs-parallax-media object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-midnight/88 via-midnight/48 to-transparent" />
        </div>

        <div className="section-container relative z-10 py-24">
          <div className="cs-reveal ml-auto max-w-xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-solar-yellow">
              Stage 06 · Commissioning
            </span>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl leading-tight">
              Professionally Tested. Ready for Tomorrow.
            </h2>
            <p className="text-base text-white/82 leading-relaxed">
              Every completed installation undergoes structured safety testing,
              inverter verification, monitoring activation, and formal customer
              handover with warranty documentation.
            </p>
          </div>
        </div>
      </section>

      {/* INTERACTIVE CALCULATOR */}
      <div id="calculator-section">
        <SavingsScene />
      </div>

      {/* STAGE 08 — COMPLETED SOLAR-POWERED HOME (Golden Hour Reveal) */}
      <section
        id="stage-completed"
        className="relative flex min-h-[92vh] items-end overflow-hidden bg-midnight pb-20 pt-32"
      >
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/media/images/stage-08-completed-home.jpg"
            alt="Completed luxury tropical residence with rooftop solar panels glowing at golden hour"
            fill
            sizes="100vw"
            className="cs-parallax-media object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight/92 via-midnight/30 to-transparent" />
        </div>

        <div className="section-container relative z-10">
          <div className="cs-reveal max-w-2xl space-y-5">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-solar-yellow">
              Stage 07 · Completed Solar Home
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl leading-tight">
              Your Future Starts with Clean Energy
            </h2>
            <p className="text-base text-white/85 sm:text-lg leading-relaxed">
              Partner with {siteConfig.companyName} for transparent engineering,
              dependable equipment, and structured long-term care.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/quote"
                className={buttonVariants({ variant: "solar", size: "lg" })}
              >
                Start Your Solar Journey
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/book-inspection"
                className={buttonVariants({ variant: "outlineLight", size: "lg" })}
              >
                <CalendarCheck className="h-4 w-4" />
                Book a Site Inspection
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* STAGE 09 — SOLAR MAINTENANCE */}
      <section
        id="stage-maintenance"
        className="bg-surface py-24 sm:py-28 text-charcoal"
      >
        <div className="section-container">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="cs-reveal lg:col-span-5 space-y-5">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-solar-green">
                After-Sales Care
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-forest sm:text-4xl leading-tight">
                Protect Your Solar Investment
              </h2>
              <p className="text-charcoal/75 leading-relaxed">
                Keep your installation clean, safe, and documented with
                scheduled panel cleaning, inverter diagnostics, and preventive
                maintenance visits.
              </p>
              <div className="pt-2">
                <Link
                  href="/book-maintenance"
                  className={buttonVariants({ variant: "primary", size: "lg" })}
                >
                  <Wrench className="h-4 w-4" />
                  Schedule Maintenance
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-3xl border border-surface-border shadow-elevated">
                <Image
                  src="/media/images/stage-09-maintenance.jpg"
                  alt="Technician safely cleaning rooftop solar panels with a soft-bristle water-fed pole"
                  width={1280}
                  height={720}
                  className="block w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
