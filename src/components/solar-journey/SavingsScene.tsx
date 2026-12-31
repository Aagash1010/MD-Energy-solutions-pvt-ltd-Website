"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calculator, Info } from "lucide-react";
import { Badge, Card } from "@/components/ui/card";
import { Tilt3D } from "@/components/ui/Tilt3D";
import { buttonVariants } from "@/components/ui/button";
import {
  calculateSolarEstimate,
  type SystemType,
} from "@/lib/calculator";
import { formatLkr } from "@/lib/utils";

export function SavingsScene() {
  const [monthlyKwh, setMonthlyKwh] = useState(350);
  const [systemType, setSystemType] = useState<SystemType>("on-grid");

  const result = useMemo(
    () =>
      calculateSolarEstimate({
        monthlyKwh,
        systemType,
        batteryKwh: systemType === "on-grid" ? 0 : 5,
      }),
    [monthlyKwh, systemType],
  );

  const coveragePct =
    monthlyKwh > 0
      ? Math.min(100, Math.round((result.monthlyGenerationKwh / monthlyKwh) * 100))
      : 0;

  return (
    <section
      id="scene-savings"
      aria-label="Scene 04: Interactive Solar Savings Estimator"
      className="bg-surface-alt py-24 sm:py-28 text-ink-primary"
    >
      <div className="section-container">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <Badge>04 · Solar Savings Estimator</Badge>
            <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl leading-[1.15]">
              Estimate Your System Capacity Before Site Inspection
            </h2>
            <p className="text-base text-ink-body leading-relaxed">
              Adjust your monthly electricity usage and system type to preview
              indicative generation and capacity. Final sizing always requires a
              professional rooftop inspection.
            </p>

            <div className="space-y-5 pt-2">
              <div>
                <div className="mb-2.5 flex items-center justify-between text-sm font-semibold text-primary">
                  <label htmlFor="sj-kwh-slider">Monthly Consumption</label>
                  <span className="tabular-nums font-bold text-secondary">{monthlyKwh} kWh</span>
                </div>
                <input
                  id="sj-kwh-slider"
                  type="range"
                  min={100}
                  max={1500}
                  step={25}
                  value={monthlyKwh}
                  onChange={(e) => setMonthlyKwh(Number(e.target.value))}
                  className="solar-range h-2 w-full cursor-pointer"
                />
                <div className="mt-1.5 flex justify-between text-xs font-medium text-ink-secondary tabular-nums">
                  <span>100 kWh</span>
                  <span>1,500 kWh</span>
                </div>
              </div>

              <div>
                <span className="mb-2.5 block text-sm font-semibold text-primary">
                  System Type
                </span>
                <div className="grid grid-cols-3 gap-2.5">
                  {(["on-grid", "hybrid", "off-grid"] as SystemType[]).map(
                    (type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setSystemType(type)}
                        className={`cursor-pointer rounded-xl border-2 px-3 py-2.5 text-xs sm:text-sm font-semibold capitalize transition-all duration-200 ${
                          systemType === type
                            ? "border-secondary bg-secondary text-white shadow-md"
                            : "border-primary/20 bg-white text-primary hover:border-secondary hover:bg-secondary-50"
                        }`}
                      >
                        {type}
                      </button>
                    ),
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/calculator"
                className={buttonVariants({ variant: "forest", size: "md" })}
              >
                <Calculator className="h-4 w-4" />
                Full Calculator
              </Link>
              <Link
                href="/quote"
                className={buttonVariants({ variant: "outline", size: "md" })}
              >
                Request Quotation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 perspective-stage">
            <Tilt3D maxTilt={2.5} perspective={1300} glare={false} className="rounded-2xl">
              <Card className="p-6 sm:p-8 space-y-6">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl border border-secondary/25 bg-secondary-50 p-4">
                    <p className="text-xs font-semibold text-secondary-700">
                      Indicative Capacity
                    </p>
                    <p className="mt-1.5 text-2xl font-bold tracking-tight text-primary tabular-nums">
                      {result.recommendedKw.toFixed(1)} kWp
                    </p>
                  </div>
                  <div className="rounded-2xl border border-primary/15 bg-surface p-4">
                    <p className="text-xs font-semibold text-ink-body">
                      Est. Monthly Yield
                    </p>
                    <p className="mt-1.5 text-2xl font-bold tracking-tight text-primary tabular-nums">
                      {result.monthlyGenerationKwh} kWh
                    </p>
                  </div>
                  <div className="rounded-2xl border border-accent/40 bg-accent-soft p-4">
                    <p className="text-xs font-semibold text-primary/85">
                      Est. Monthly Offset
                    </p>
                    <p className="mt-1.5 text-2xl font-bold tracking-tight text-primary tabular-nums">
                      {formatLkr(result.estimatedMonthlySavingsLkr)}
                    </p>
                  </div>
                </div>

                {/* Coverage Bar */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-primary">
                    <span>Estimated Demand Coverage</span>
                    <span className="text-secondary font-bold tabular-nums">{coveragePct}%</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-surface-alt border border-primary/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-secondary to-accent transition-all duration-300"
                      style={{ width: `${coveragePct}%` }}
                    />
                  </div>
                </div>

                <div className="grid gap-4 border-t border-primary/12 pt-5 sm:grid-cols-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-ink-body">Indicative Cost*</span>
                    <span className="font-bold text-primary tabular-nums">
                      {formatLkr(result.indicativeCostLkr)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-ink-body">Est. Annual Yield</span>
                    <span className="font-bold text-primary tabular-nums">
                      {result.annualGenerationKwh.toLocaleString()} kWh
                    </span>
                  </div>
                </div>

                <p className="flex items-start gap-2.5 rounded-xl border border-primary/12 bg-surface p-3.5 text-xs text-ink-body leading-relaxed">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                  *Placeholder assumptions used during development (non-guaranteed
                  estimates). Final system capacity, pricing, and yield require a
                  site inspection and confirmed tariff settings.
                </p>
              </Card>
            </Tilt3D>
          </div>
        </div>
      </div>
    </section>
  );
}
