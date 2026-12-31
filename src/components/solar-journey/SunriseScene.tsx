"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Sun } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/card";
import { siteConfig } from "@/lib/config";

export function SunriseScene() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const isDesktop = window.innerWidth >= 768;

      // Ambient gentle cloud drift
      gsap.to(".sj-cloud-slow", {
        x: 34,
        duration: 18,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".sj-cloud-fast", {
        x: -28,
        duration: 13,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      tl.to(".sj-sun-group", { y: isDesktop ? -95 : -45, scale: 1.08, ease: "none" }, 0)
        .to(".sj-day-sky", { opacity: 0.92, ease: "none" }, 0)
        .to(".sj-mountains-far", { y: isDesktop ? 40 : 18, ease: "none" }, 0)
        .to(".sj-hills-mid", { y: isDesktop ? 24 : 10, ease: "none" }, 0)
        .to(".sj-hero-copy", { y: isDesktop ? -32 : -14, opacity: 0.85, ease: "none" }, 0);
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="scene-sunrise"
      aria-label="Scene 01: Sunrise and Solar Energy"
      className="relative flex min-h-[96vh] flex-col justify-between overflow-hidden bg-midnight pt-28 pb-12 text-white"
    >
      {/* Layered Sky & Landscape SVG */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {/* Dawn base gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #0B1628 0%, #10323B 52%, #073B2A 100%)",
          }}
        />
        {/* Daylight crossfade overlay */}
        <div
          className="sj-day-sky absolute inset-0 opacity-25"
          style={{
            background:
              "linear-gradient(180deg, #0E3B5A 0%, #2B7A78 46%, #DDF3FF 100%)",
          }}
        />

        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMax slice"
          className="absolute inset-0 h-full w-full"
        >
          <defs>
            <radialGradient id="sjSunGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFC928" stopOpacity="0.95" />
              <stop offset="40%" stopColor="#FFC928" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#FFC928" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="sjMtnFar" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#164E4A" />
              <stop offset="100%" stopColor="#0C2E2B" />
            </linearGradient>
            <linearGradient id="sjHillMid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0D4F38" />
              <stop offset="100%" stopColor="#073B2A" />
            </linearGradient>
          </defs>

          {/* Rising Sun */}
          <g className="sj-sun-group" transform="translate(1060, 410)">
            <circle r="210" fill="url(#sjSunGlow)" />
            <circle r="110" fill="#FFC928" fillOpacity="0.18" />
            <circle r="62" fill="#FFC928" />
            <circle r="54" fill="#FFE073" />
          </g>

          {/* Clouds */}
          <g className="sj-cloud-slow" opacity="0.24" fill="#DDF3FF">
            <path d="M120 220c0-22 18-40 40-40 8 0 15 2 21 6 10-20 31-34 55-34 34 0 62 27 62 61 0 2 0 5-1 7h12c19 0 35 16 35 35s-16 35-35 35H155c-19 0-35-16-35-35z" />
          </g>
          <g className="sj-cloud-fast" opacity="0.18" fill="#DDF3FF">
            <path d="M880 180c0-18 15-33 33-33 6 0 12 2 17 5 9-16 26-27 46-27 28 0 51 22 51 50v4h10c16 0 29 13 29 29s-13 29-29 29H909c-16 0-29-13-29-29z" />
          </g>

          {/* Distant Mountains */}
          <path
            className="sj-mountains-far"
            d="M0 640 L180 480 L340 560 L560 410 L760 545 L980 440 L1180 540 L1360 460 L1440 520 L1440 900 L0 900 Z"
            fill="url(#sjMtnFar)"
          />

          {/* Midground Hills */}
          <path
            className="sj-hills-mid"
            d="M0 690 Q240 600 480 675 T980 650 T1440 670 L1440 900 L0 900 Z"
            fill="url(#sjHillMid)"
          />

          {/* Modern Residential House Silhouette (Right-Center) */}
          <g transform="translate(880, 560)">
            {/* Main walls */}
            <rect x="30" y="95" width="320" height="125" rx="4" fill="#F7FAF8" />
            <rect x="30" y="150" width="320" height="70" fill="#E3ECE7" />
            {/* Sloped roof */}
            <path d="M0 105 L190 25 L380 105 L360 118 L190 46 L20 118 Z" fill="#0B1628" />
            {/* Rooftop solar array */}
            <g transform="translate(115, 58) rotate(22.5)">
              <rect x="0" y="0" width="44" height="24" rx="2" fill="#0B1628" stroke="#DDF3FF" strokeWidth="1.2" />
              <rect x="48" y="0" width="44" height="24" rx="2" fill="#0B1628" stroke="#DDF3FF" strokeWidth="1.2" />
              <rect x="96" y="0" width="44" height="24" rx="2" fill="#0B1628" stroke="#DDF3FF" strokeWidth="1.2" />
              <line x1="22" y1="0" x2="22" y2="24" stroke="#16A34A" strokeWidth="0.9" />
              <line x1="70" y1="0" x2="70" y2="24" stroke="#16A34A" strokeWidth="0.9" />
              <line x1="118" y1="0" x2="118" y2="24" stroke="#16A34A" strokeWidth="0.9" />
            </g>
            {/* Warm lit windows */}
            <rect x="65" y="122" width="58" height="44" rx="3" fill="#FFC928" fillOpacity="0.82" />
            <rect x="148" y="122" width="76" height="44" rx="3" fill="#FFC928" fillOpacity="0.65" />
            <rect x="256" y="138" width="50" height="82" rx="3" fill="#073B2A" />
            <rect x="65" y="182" width="58" height="38" rx="2" fill="#0B1628" fillOpacity="0.12" />
          </g>

          {/* Foreground Ground & Foliage */}
          <path
            d="M0 780 Q360 740 720 775 T1440 760 L1440 900 L0 900 Z"
            fill="#04261B"
          />
          <g fill="#073B2A">
            <circle cx="95" cy="770" r="56" />
            <circle cx="155" cy="785" r="44" />
            <circle cx="1325" cy="765" r="62" />
            <circle cx="1390" cy="785" r="48" />
          </g>
        </svg>
      </div>

      {/* Foreground Content */}
      <div className="section-container sj-hero-copy relative z-10 flex flex-1 flex-col justify-center">
        <div className="max-w-2xl space-y-6">
          <Badge variant="dark">
            <Sun className="h-3.5 w-3.5 text-solar-yellow" />
            01 · From Sunlight to a Sustainable Future
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl leading-[1.06]">
            Power Your Future with{" "}
            <span className="text-solar-yellow">Solar Energy</span>
          </h1>
          <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-xl">
            Clean, reliable solar installations and dependable maintenance for
            Sri Lankan homes, businesses, and industries.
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
              href="#scene-installation"
              className={buttonVariants({ variant: "outlineLight", size: "lg" })}
            >
              Explore Solar Solutions
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="section-container relative z-10 flex items-center justify-between text-xs text-white/70">
        <span>Scroll to explore the 6-stage solar journey</span>
        <span className="hidden sm:inline font-medium tracking-wider uppercase text-solar-yellow/90">
          On-Grid · Off-Grid · Hybrid
        </span>
      </div>
    </section>
  );
}
