"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Wrench, ArrowRight } from "lucide-react";
import { Badge, Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";

const checklist = [
  "Gentle deionized panel cleaning (dust & debris removal)",
  "DC/AC connector, isolator, and conduit visual inspection",
  "Inverter status, error history & performance verification",
  "Mounting rail & roof penetration weather-seal check",
];

export function MaintenanceScene() {
  const [cleanReveal, setCleanReveal] = useState(65);

  return (
    <section
      id="scene-maintenance"
      aria-label="Scene 05: Solar Maintenance and Cleaning"
      className="bg-white py-24 sm:py-28"
    >
      <div className="section-container">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Interactive Before / After SVG Comparison */}
          <div className="lg:col-span-7">
            <Card className="overflow-hidden p-4 sm:p-6">
              <div className="relative overflow-hidden rounded-2xl bg-midnight">
                {/* "After" Clean Array */}
                <svg
                  viewBox="0 0 640 340"
                  className="block w-full h-auto"
                  role="img"
                  aria-label="Comparison of dusty versus freshly serviced solar panels"
                >
                  <rect width="640" height="340" fill="#0B1628" />
                  <rect x="30" y="34" width="580" height="272" rx="12" fill="#0F2D46" stroke="#16A34A" strokeWidth="2.5" />
                  {[0, 1, 2, 3].map((col) =>
                    [0, 1].map((row) => (
                      <rect
                        key={`c-${col}-${row}`}
                        x={52 + col * 136}
                        y={56 + row * 116}
                        width="124"
                        height="104"
                        rx="6"
                        fill="#113B5C"
                        stroke="#DDF3FF"
                        strokeWidth="1.2"
                      />
                    )),
                  )}
                  <polygon points="120,34 260,34 150,306 40,306" fill="#FFFFFF" fillOpacity="0.08" />
                  <text x="590" y="294" textAnchor="end" fill="#16A34A" fontSize="13" fontWeight="700">
                    Serviced &amp; Clean
                  </text>
                </svg>

                {/* "Before" Dust Overlay clipped by slider */}
                <div
                  className="pointer-events-none absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - cleanReveal}% 0 0)` }}
                >
                  <svg viewBox="0 0 640 340" className="block w-full h-auto">
                    <rect width="640" height="340" fill="#1F1D18" />
                    <rect x="30" y="34" width="580" height="272" rx="12" fill="#3C372B" stroke="#8F8268" strokeWidth="2.5" />
                    {[0, 1, 2, 3].map((col) =>
                      [0, 1].map((row) => (
                        <g key={`d-${col}-${row}`}>
                          <rect
                            x={52 + col * 136}
                            y={56 + row * 116}
                            width="124"
                            height="104"
                            rx="6"
                            fill="#4D4536"
                            stroke="#8A7E66"
                            strokeWidth="1.2"
                          />
                          <circle cx={90 + col * 136} cy={95 + row * 116} r="14" fill="#A6987C" fillOpacity="0.32" />
                          <circle cx={142 + col * 136} cy={132 + row * 116} r="18" fill="#B5A689" fillOpacity="0.24" />
                        </g>
                      )),
                    )}
                    <text x="50" y="294" fill="#FFC928" fontSize="13" fontWeight="700">
                      Dust Buildup
                    </text>
                  </svg>
                </div>

                {/* Vertical divider line */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 w-0.5 bg-solar-yellow shadow"
                  style={{ left: `${cleanReveal}%` }}
                />
              </div>

              {/* Accessible Range Control */}
              <div className="mt-4 flex items-center gap-4">
                <span className="shrink-0 text-xs font-semibold text-midnight/65">
                  Before
                </span>
                <input
                  type="range"
                  min={5}
                  max={95}
                  value={cleanReveal}
                  onChange={(e) => setCleanReveal(Number(e.target.value))}
                  aria-label="Compare dust buildup and cleaned solar panels"
                  className="h-2 flex-1 cursor-pointer appearance-none rounded-full bg-surface-alt accent-solar-green"
                />
                <span className="shrink-0 text-xs font-semibold text-solar-green">
                  After
                </span>
              </div>
            </Card>
          </div>

          {/* Checklist & CTA */}
          <div className="lg:col-span-5 space-y-6">
            <Badge>05 · Solar Maintenance</Badge>
            <h2 className="text-3xl font-bold tracking-tight text-forest sm:text-4xl leading-tight">
              Protect Reliability With Scheduled Maintenance
            </h2>
            <p className="text-midnight/75 leading-relaxed">
              Environmental dust, salt air, and loose wiring affect long-term
              system safety. Our trained technicians deliver documented cleaning
              and inspection reports for every visit.
            </p>

            <ul className="space-y-3">
              {checklist.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-midnight/85">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-solar-green" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <Link
                href="/book-maintenance"
                className={buttonVariants({ variant: "primary", size: "lg" })}
              >
                <Wrench className="h-4 w-4" />
                Schedule Solar Maintenance
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
