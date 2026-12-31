"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calculator, Info } from "lucide-react";
import { Badge, Card } from "@/components/ui/card";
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
      className="bg-surface-alt py-24 sm:py-28"
    >
      <div className="section-container">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <Badge>04 · Solar Savings Estimator</Badge>
            <h2 className="text-3xl font-bold tracking-tight text-forest sm:text-4xl leading-tight">
              Estimate Your System Capacity Before Site Inspection
            </h2>
            <p className="text-midnight/75 leading-relaxed">
              Adjust your monthly electricity usage and system type to preview
              indicative generation and capacity. Final sizing always requires a
              professional rooftop inspection.
            </p>

            <div className="space-y-4 pt-2">
              <div>
                <div className="mb-2 flex items-center justify-between text-sm font-semibold text-forest">
                  <label htmlFor="sj-kwh-slider">Monthly Consumption</label>
                  <span>{monthlyKwh} kWh</span>
                </div>
                <input
                  id="sj-kwh-slider"
                  type="range"
                  min={100}
                  max={1500}
                  step={25}
                  value={monthlyKwh}
                  onChange={(e) => setMonthlyKwh(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-forest/15 accent-solar-green"
                />
                <div className="mt-1 flex justify-between text-[11px] text-midnight/50">
                  <span>100 kWh</span>
                  <span>1,500 kWh</span>
                </div>
              </div>

              <div>
                <span className="mb-2 block text-sm font-semibold text-forest">
                  System Type
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {(["on-grid", "hybrid", "off-grid"] as SystemType[]).map(
                    (type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setSystemType(type)}
                        className={`rounded-xl border px-3 py-2 text-xs font-semibold capitalize transition-all ${
                          systemType === type
                            ? "border-solar-green bg-solar-green text-white"
                            : "border-surface-border bg-white text-forest hover:border-solar-green/50"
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

          <div className="lg:col-span-7">
            <Card className="p-6 sm:p-8 space-y-6">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl bg-forest-50 p-4">
                  <p className="text-xs font-medium text-forest/70">
                    Indicative Capacity
                  </p>
                  <p className="mt-1 text-2xl font-bold text-forest">
                    {result.recommendedKw.toFixed(1)} kWp
                  </p>
                </div>
                <div className="rounded-2xl bg-sky-soft p-4">
                  <p className="text-xs font-medium text-midnight/65">
                    Est. Monthly Yield
                  </p>
                  <p className="mt-1 text-2xl font-bold text-midnight">
                    {result.monthlyGenerationKwh} kWh
                  </p>
                </div>
                <div className="rounded-2xl bg-solar-yellow/15 p-4">
                  <p className="text-xs font-medium text-midnight/70">
                    Est. Monthly Offset
                  </p>
                  <p className="mt-1 text-2xl font-bold text-midnight">
                    {formatLkr(result.estimatedMonthlySavingsLkr)}
                  </p>
                </div>
              </div>

              {/* Coverage Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-midnight/70">
                  <span>Estimated Demand Coverage</span>
                  <span className="text-solar-green">{coveragePct}%</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-surface-alt">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-solar-green to-solar-yellow transition-all duration-300"
                    style={{ width: `${coveragePct}%` }}
                  />
                </div>
              </div>

              <div className="grid gap-4 border-t border-surface-border pt-5 sm:grid-cols-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-midnight/65">Indicative Cost*</span>
                  <span className="font-bold text-forest">
                    {formatLkr(result.indicativeCostLkr)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-midnight/65">Est. Annual Yield</span>
                  <span className="font-bold text-forest">
                    {result.annualGenerationKwh.toLocaleString()} kWh
                  </span>
                </div>
              </div>

              <p className="flex items-start gap-2 rounded-xl bg-surface p-3 text-xs text-midnight/65 leading-relaxed">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-solar-green" />
                *Placeholder assumptions used during development (non-guaranteed
                estimates). Final system capacity, pricing, and yield require a
                site inspection and confirmed tariff settings.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
