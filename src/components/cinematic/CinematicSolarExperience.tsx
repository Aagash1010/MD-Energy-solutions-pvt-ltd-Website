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
import { Tilt3D } from "@/components/ui/Tilt3D";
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
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const [progressPct, setProgressPct] = useState(0);
  const [systemMode, setSystemMode] = useState<SystemMode>("hybrid");
  const modeInfo = MODE_COPY[systemMode];

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
    } else {
      video.play().catch(() => {
        // Autoplay may be deferred by browser power-saving mode; poster remains visible.
      });
    }
  }, []);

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
          { scale: 1.04, yPercent: -2 },
          {
            scale: 1,
            yPercent: 2,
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

      // Editorial 3D perspective copy reveal (subtle, reversible)
      gsap.utils.toArray<HTMLElement>(".cs-reveal").forEach((block) => {
        gsap.from(block, {
          y: 34,
          rotateX: 9,
          z: -36,
          opacity: 0,
          transformPerspective: 1200,
          transformOrigin: "center bottom",
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: block,
            start: "top 84%",
            toggleActions: "play none none reverse",
          },
        });
      });

      // 3D architectural media card entrance
      gsap.utils.toArray<HTMLElement>(".cs-media-3d").forEach((frame) => {
        gsap.from(frame, {
          y: 40,
          rotateX: 7,
          rotateY: -5,
          scale: 0.96,
          opacity: 0,
          transformPerspective: 1300,
          duration: 0.95,
          ease: "power3.out",
          scrollTrigger: {
            trigger: frame,
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        });
      });

      // Planning blueprint SVG 3D draw reveal
      gsap.from(".cs-plan-rect", {
        opacity: 0,
        scale: 0.86,
        y: -14,
        transformOrigin: "center",
        stagger: 0.055,
        duration: 0.55,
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
    <div ref={rootRef} className="relative bg-surface text-ink-primary">
      {/* Subtle Top Scroll Progress Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-20 z-40 h-0.5 bg-primary/15"
      >
        <div
          className="h-full bg-gradient-to-r from-secondary via-accent to-accent-light transition-all duration-75"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* STAGE 01 — SOLAR PANEL VIDEO HERO */}
      <section
        id="stage-hero"
        className="relative flex min-h-screen items-end overflow-hidden bg-primary text-white pb-16 pt-32 sm:pb-24"
      >
        <div className="absolute inset-0 overflow-hidden">
          <video
            ref={heroVideoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster="/media/images/stage-01-hero-house.jpg"
            aria-label="Solar panels being precision-mounted on a rooftop array"
            className="cs-parallax-media h-full w-full object-cover object-center brightness-[0.80] contrast-[1.06] saturate-[0.86]"
          >
            <source src="/media/videos/hero-solar.mp4" type="video/mp4" />
          </video>
          {/* Cohesive Deep Charcoal & subtle Muted Teal atmospheric tint matched to the UI palette */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-secondary/15 mix-blend-multiply"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/55 to-primary/50"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-primary/75 via-primary/30 to-transparent"
          />
        </div>

        <div className="section-container relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-5">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-primary/70 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md">
              <Sun className="h-3.5 w-3.5 text-secondary-100" />
              <span>{siteConfig.tagline}</span>
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-6xl leading-[1.06]">
              Power Your Home.
              <br />
              <span className="text-shine-light">Transform Your Future.</span>
            </h1>
            <p className="max-w-xl text-base text-white/90 sm:text-lg leading-relaxed">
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
            className="hidden lg:inline-flex items-center gap-2 self-end rounded-full border border-white/30 bg-primary/65 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md hover:bg-white hover:text-primary transition-colors"
          >
            Skip to Calculator
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>

      {/* STAGE 02 — PROFESSIONAL SITE INSPECTION */}
      <section
        id="stage-inspection"
        className="relative flex min-h-[88vh] items-center overflow-hidden bg-primary text-white perspective-stage"
      >
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/media/images/stage-02-inspection.jpg"
            alt="Sri Lankan solar engineers conducting a professional rooftop site inspection"
            fill
            quality={95}
            sizes="100vw"
            className="cs-parallax-media object-cover object-center blur-[2px] scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/52 to-transparent" />
        </div>

        <div className="section-container relative z-10 py-24">
          <div className="cs-reveal max-w-xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-primary/70 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-secondary-100" />
              Stage 01 · Site Assessment
            </span>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl leading-[1.12]">
              Every Installation Begins with a Professional Assessment
            </h2>
            <p className="text-base text-white/90 leading-relaxed">
              Our field engineers inspect roof structure, sun exposure, shading
              patterns, and electrical capacity before recommending a system.
            </p>
            <ul className="space-y-2.5 pt-2 text-sm text-white/92">
              {[
                "Structural & roof material condition check",
                "Usable roof area & shading analysis",
                "Safe fall-protection & access planning",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-secondary-100" />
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
        className="bg-surface py-24 sm:py-28 text-ink-primary perspective-stage"
      >
        <div className="section-container">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="cs-reveal lg:col-span-5 space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-secondary-800">
                <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                Stage 02 · System Planning
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl leading-[1.15]">
                Thoughtful Rooftop Layout &amp; Clearances
              </h2>
              <p className="text-base text-ink-body leading-relaxed">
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

            <div className="lg:col-span-7 cs-media-3d">
              <Tilt3D
                maxTilt={4.5}
                perspective={1200}
                className="overflow-hidden rounded-3xl border border-surface-border shadow-elevated"
              >
                <Image
                  src="/media/images/stage-01-hero-house.jpg"
                  alt="Modern Sri Lankan residential roof with illustrative proposed solar panel planning overlay"
                  width={1920}
                  height={1080}
                  quality={95}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="block w-full h-auto object-cover"
                />
                {/* Restrained Architectural Blueprint Overlay */}
                <svg
                  viewBox="0 0 1280 720"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  <g transform="translate(520, 145) skewX(-16) rotate(-3)">
                    {[0, 1, 2, 3, 4].map((c) =>
                      [0, 1].map((r) => (
                        <rect
                          key={`${c}-${r}`}
                          x={c * 66}
                          y={r * 42}
                          width="58"
                          height="34"
                          rx="2"
                          fill="#397C78"
                          fillOpacity="0.35"
                          stroke="#D8EAE8"
                          strokeWidth="2"
                          className="cs-plan-rect"
                        />
                      )),
                    )}
                  </g>
                </svg>
                <div className="absolute bottom-4 left-4 rounded-full bg-primary/85 px-4 py-1.5 text-[11px] font-semibold tracking-wide text-white backdrop-blur-md">
                  Illustrative Proposed Layout Overlay
                </div>
              </Tilt3D>
            </div>
          </div>
        </div>
      </section>

      {/* STAGE 04 — ROOFTOP PREPARATION */}
      <section
        id="stage-mounting"
        className="relative flex min-h-[84vh] items-center overflow-hidden bg-primary text-white perspective-stage"
      >
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/media/images/stage-04-mounting.jpg"
            alt="Sri Lankan technicians installing anodized aluminum solar mounting rails on a sloped roof"
            fill
            quality={95}
            sizes="100vw"
            className="cs-parallax-media object-cover object-center blur-[2px] scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-primary/90 via-primary/48 to-transparent" />
        </div>

        <div className="section-container relative z-10 py-24">
          <div className="cs-reveal ml-auto max-w-xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-primary/70 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-secondary-100" />
              Stage 03 · Rooftop Preparation
            </span>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl leading-[1.12]">
              Precision from the Foundation
            </h2>
            <p className="text-base text-white/90 leading-relaxed">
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
        className="relative flex min-h-[88vh] items-center overflow-hidden bg-primary text-white perspective-stage"
      >
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/media/images/stage-05-panel-install.jpg"
            alt="Sri Lankan solar technicians carrying and mounting monocrystalline solar panels onto rooftop rails"
            fill
            quality={95}
            sizes="100vw"
            className="cs-parallax-media object-cover object-center blur-[2px] scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/48 to-transparent" />
        </div>

        <div className="section-container relative z-10 py-24">
          <div className="cs-reveal max-w-xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-primary/70 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-secondary-100" />
              Stage 04 · Panel Installation
            </span>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl leading-[1.12]">
              Transforming Sunlight into Your Power Source
            </h2>
            <p className="text-base text-white/90 leading-relaxed">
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
        className="bg-surface-alt py-24 sm:py-28 text-ink-primary perspective-stage"
      >
        <div className="section-container">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 cs-media-3d">
              <Tilt3D
                maxTilt={4.5}
                perspective={1200}
                className="overflow-hidden rounded-3xl border border-surface-border shadow-elevated"
              >
                <Image
                  src="/media/images/stage-06-integration.jpg"
                  alt="Modern wall-mounted solar inverter, isolator enclosure, and lithium battery cabinet"
                  width={1920}
                  height={1080}
                  quality={95}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="block w-full h-auto object-cover"
                />
              </Tilt3D>
            </div>

            <div className="cs-reveal lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-secondary-800">
                <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                Stage 05 · System Integration
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl leading-[1.15]">
                Cleanly Integrated Inverter &amp; Storage Systems
              </h2>
              <p className="text-ink-body leading-relaxed">
                Explore how your solar array connects with the inverter,
                optional lithium battery storage, and the national grid.
              </p>

              {/* System Selector placed inside its relevant educational section */}
              <div
                role="tablist"
                aria-label="Solar system configuration"
                className="inline-flex rounded-full border-2 border-primary/20 bg-white p-1.5 shadow-sm"
              >
                {(["on-grid", "off-grid", "hybrid"] as SystemMode[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    role="tab"
                    aria-selected={systemMode === m}
                    onClick={() => setSystemMode(m)}
                    className={cn(
                      "cursor-pointer rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-200",
                      systemMode === m
                        ? "bg-primary text-white shadow-sm"
                        : "text-primary/80 hover:text-primary hover:bg-surface-alt",
                    )}
                  >
                    {MODE_COPY[m].label}
                  </button>
                ))}
              </div>

              <p className="text-sm sm:text-base text-ink-body leading-relaxed">
                {modeInfo.desc}
              </p>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div
                  className={cn(
                    "flex items-center gap-2.5 rounded-2xl border-2 p-3.5 text-xs sm:text-sm font-semibold transition-colors duration-200",
                    modeInfo.battery
                      ? "border-secondary/45 bg-secondary-50 text-primary"
                      : "border-primary/15 bg-white text-ink-secondary",
                  )}
                >
                  <BatteryCharging
                    className={cn(
                      "h-4 w-4 shrink-0",
                      modeInfo.battery ? "text-secondary" : "text-ink-secondary",
                    )}
                  />
                  <span>{modeInfo.battery ? "Battery Storage Active" : "No Battery Bank"}</span>
                </div>
                <div
                  className={cn(
                    "flex items-center gap-2.5 rounded-2xl border-2 p-3.5 text-xs sm:text-sm font-semibold transition-colors duration-200",
                    modeInfo.grid
                      ? "border-secondary/45 bg-secondary-50 text-primary"
                      : "border-primary/15 bg-white text-ink-secondary",
                  )}
                >
                  <UtilityPole
                    className={cn(
                      "h-4 w-4 shrink-0",
                      modeInfo.grid ? "text-secondary" : "text-ink-secondary",
                    )}
                  />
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
        className="relative flex min-h-[82vh] items-center overflow-hidden bg-primary text-white perspective-stage"
      >
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/media/images/stage-07-commissioning.jpg"
            alt="Sri Lankan engineer inspecting and commissioning a residential solar inverter system"
            fill
            quality={95}
            sizes="100vw"
            className="cs-parallax-media object-cover object-center blur-[2px] scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-primary/90 via-primary/50 to-transparent" />
        </div>

        <div className="section-container relative z-10 py-24">
          <div className="cs-reveal ml-auto max-w-xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-primary/70 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-secondary-100" />
              Stage 06 · Commissioning
            </span>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl leading-[1.12]">
              Professionally Tested. Ready for Tomorrow.
            </h2>
            <p className="text-base text-white/90 leading-relaxed">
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
        className="relative flex min-h-[92vh] items-end overflow-hidden bg-primary text-white pb-20 pt-32 perspective-stage"
      >
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/media/images/stage-08-completed-home.jpg"
            alt="Completed Sri Lankan tropical residence with rooftop solar panels at golden hour"
            fill
            quality={95}
            sizes="100vw"
            className="cs-parallax-media object-cover object-center blur-[1.5px] scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/92 via-primary/32 to-transparent" />
        </div>

        <div className="section-container relative z-10">
          <div className="cs-reveal max-w-2xl space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-primary/70 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-secondary-100" />
              Stage 07 · Completed Solar Home
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl leading-[1.1]">
              Your Future Starts with{" "}
              <span className="text-shine-light">Clean Energy</span>
            </h2>
            <p className="text-base text-white/90 sm:text-lg leading-relaxed">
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
        className="bg-surface py-24 sm:py-28 text-ink-primary perspective-stage"
      >
        <div className="section-container">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="cs-reveal lg:col-span-5 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-secondary-800">
                <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                After-Sales Care
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl leading-[1.15]">
                Protect Your Solar Investment
              </h2>
              <p className="text-ink-body leading-relaxed">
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

            <div className="lg:col-span-7 cs-media-3d">
              <Tilt3D
                maxTilt={4.5}
                perspective={1200}
                className="overflow-hidden rounded-3xl border border-surface-border shadow-elevated"
              >
                <Image
                  src="/media/images/stage-09-maintenance.jpg"
                  alt="Sri Lankan technician safely cleaning rooftop solar panels with a soft-bristle water-fed pole"
                  width={1920}
                  height={1080}
                  quality={95}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="block w-full h-auto object-cover"
                />
              </Tilt3D>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
