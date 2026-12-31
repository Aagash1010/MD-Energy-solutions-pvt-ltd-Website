"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Home, Building2, Factory, ArrowUpRight } from "lucide-react";
import { Badge, Card } from "@/components/ui/card";

const segments = [
  {
    icon: Home,
    title: "Residential Solar",
    desc: "Clean rooftop arrays sized for household loads, net metering, and optional backup batteries.",
    href: "/services/residential",
  },
  {
    icon: Building2,
    title: "Commercial Solar",
    desc: "Scalable rooftop systems for offices, hotels, schools, and retail facilities looking to reduce operating costs.",
    href: "/services/commercial",
  },
  {
    icon: Factory,
    title: "Industrial Solar",
    desc: "High-capacity engineering with structural assessment, inverter synchronization, and preventive service plans.",
    href: "/services/industrial",
  },
];

export function InstallationScene() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".sj-install-panel", {
        y: -28,
        opacity: 0,
        scale: 0.94,
        stagger: 0.08,
        duration: 0.65,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 68%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".sj-sunbeam", {
        scaleY: 0,
        opacity: 0,
        transformOrigin: "top center",
        stagger: 0.1,
        duration: 0.7,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 58%",
          toggleActions: "play none none reverse",
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="scene-installation"
      aria-label="Scene 02: Solar Panel Installation"
      className="relative bg-surface py-24 sm:py-28 overflow-hidden"
    >
      <div className="section-container">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Vector Illustration */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-surface-border bg-gradient-to-b from-sky-tint via-sky-soft to-white p-4 sm:p-8 shadow-card">
              <svg
                viewBox="0 0 720 440"
                className="w-full h-auto"
                role="img"
                aria-label="Vector illustration of solar panels being installed on a modern rooftop"
              >
                {/* Sun rays */}
                <g className="sj-sunbeam" opacity="0.55">
                  <polygon points="160,0 240,0 380,210 290,210" fill="#FFC928" fillOpacity="0.22" />
                  <polygon points="290,0 360,0 490,210 410,210" fill="#FFC928" fillOpacity="0.16" />
                </g>

                {/* Ground */}
                <rect x="0" y="370" width="720" height="70" fill="#D5EAE0" />

                {/* House Body */}
                <rect x="130" y="210" width="460" height="165" rx="6" fill="#FFFFFF" stroke="#D8E4DD" strokeWidth="2" />
                {/* Windows & Door */}
                <rect x="175" y="255" width="90" height="65" rx="4" fill="#DDF3FF" stroke="#073B2A" strokeWidth="2" />
                <rect x="305" y="255" width="110" height="65" rx="4" fill="#DDF3FF" stroke="#073B2A" strokeWidth="2" />
                <rect x="465" y="260" width="78" height="115" rx="4" fill="#073B2A" />
                <circle cx="528" cy="322" r="4" fill="#FFC928" />

                {/* Roof Structure */}
                <polygon points="90,215 360,72 630,215 612,232 360,98 108,232" fill="#0B1628" />
                {/* Mounting Rails */}
                <line x1="175" y1="186" x2="545" y2="186" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
                <line x1="215" y1="152" x2="505" y2="152" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" opacity="0.7" />

                {/* Staggered Solar Panels */}
                {[0, 1, 2, 3].map((i) => (
                  <g key={`row1-${i}`} className="sj-install-panel">
                    <rect
                      x={190 + i * 86}
                      y={156}
                      width="78"
                      height="42"
                      rx="3"
                      fill="#0B1628"
                      stroke="#DDF3FF"
                      strokeWidth="1.5"
                    />
                    <line
                      x1={229 + i * 86}
                      y1={156}
                      x2={229 + i * 86}
                      y2={198}
                      stroke="#16A34A"
                      strokeWidth="1"
                    />
                    <line
                      x1={190 + i * 86}
                      y1={177}
                      x2={268 + i * 86}
                      y2={177}
                      stroke="#16A34A"
                      strokeWidth="1"
                    />
                  </g>
                ))}
                {[0, 1, 2].map((i) => (
                  <g key={`row2-${i}`} className="sj-install-panel">
                    <rect
                      x={234 + i * 86}
                      y={108}
                      width="78"
                      height="42"
                      rx="3"
                      fill="#0B1628"
                      stroke="#DDF3FF"
                      strokeWidth="1.5"
                    />
                    <line
                      x1={273 + i * 86}
                      y1={108}
                      x2={273 + i * 86}
                      y2={150}
                      stroke="#FFC928"
                      strokeWidth="0.9"
                      strokeOpacity="0.6"
                    />
                  </g>
                ))}

                {/* Stylized Technician */}
                <g transform="translate(88, 286)">
                  <circle cx="24" cy="18" r="11" fill="#073B2A" />
                  <path d="M12 15C12 8 36 8 36 15Z" fill="#FFC928" />
                  <rect x="11" y="32" width="26" height="36" rx="8" fill="#16A34A" />
                  <rect x="13" y="66" width="9" height="24" rx="4" fill="#0B1628" />
                  <rect x="26" y="66" width="9" height="24" rx="4" fill="#0B1628" />
                </g>

                {/* Trees */}
                <g fill="#073B2A" opacity="0.85">
                  <rect x="620" y="330" width="10" height="42" rx="3" fill="#04261B" />
                  <circle cx="625" cy="308" r="32" />
                  <circle cx="655" cy="324" r="22" fill="#16A34A" fillOpacity="0.8" />
                </g>
              </svg>
            </div>
          </div>

          {/* Copy & Service Highlights */}
          <div className="lg:col-span-5 space-y-6">
            <Badge>02 · Precision Installation</Badge>
            <h2 className="text-3xl font-bold tracking-tight text-forest sm:text-4xl leading-tight">
              Engineered Rooftop Arrays Built for Decades of Sun
            </h2>
            <p className="text-midnight/75 leading-relaxed">
              Every installation starts with a structural and shading assessment
              by our field team — ensuring clean mounting geometry, safe
              electrical routing, and neat commissioning.
            </p>

            <div className="space-y-3 pt-2">
              {segments.map((seg) => (
                <Link key={seg.href} href={seg.href} className="block group">
                  <Card className="flex items-start gap-4 p-4 transition-all duration-200 hover:border-solar-green/40 hover:shadow-elevated">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-50 text-solar-green group-hover:bg-solar-green group-hover:text-white transition-colors">
                      <seg.icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-bold text-forest">
                          {seg.title}
                        </h3>
                        <ArrowUpRight className="h-4 w-4 text-midnight/40 group-hover:text-solar-green transition-colors" />
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-midnight/70">
                        {seg.desc}
                      </p>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
