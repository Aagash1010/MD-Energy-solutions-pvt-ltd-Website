"use client";

import { useState } from "react";
import { Sun, Cpu, Home, BatteryCharging, UtilityPole } from "lucide-react";
import { Badge } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type SystemMode = "on-grid" | "off-grid" | "hybrid";

const modeDetails: Record<
  SystemMode,
  {
    label: string;
    summary: string;
    battery: boolean;
    grid: boolean;
  }
> = {
  "on-grid": {
    label: "On-Grid",
    summary:
      "Solar panels power your property directly and export excess generation to the national electricity grid. No battery bank required.",
    battery: false,
    grid: true,
  },
  "off-grid": {
    label: "Off-Grid",
    summary:
      "Independent solar energy with dedicated battery storage so your lights and appliances run reliably without a grid connection.",
    battery: true,
    grid: false,
  },
  hybrid: {
    label: "Hybrid",
    summary:
      "Combines solar panels, battery storage for outage backup, and national grid connectivity for maximum flexibility.",
    battery: true,
    grid: true,
  },
};

export function EnergyFlowScene() {
  const [mode, setMode] = useState<SystemMode>("hybrid");
  const info = modeDetails[mode];

  return (
    <section
      id="scene-energy-flow"
      aria-label="Scene 03: Interactive Solar Energy Flow"
      className="bg-midnight py-24 sm:py-28 text-white"
    >
      <div className="section-container">
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <Badge variant="dark">03 · Interactive Energy Flow</Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            How Solar Power Moves Through Your Home
          </h2>
          <p className="text-white/75 leading-relaxed">
            Switch between system architectures to see how sunlight converts
            from DC to AC power, charges batteries, and interacts with the grid.
          </p>

          {/* Accessible Mode Switcher */}
          <div
            role="tablist"
            aria-label="Solar system architecture"
            className="inline-flex rounded-full border border-white/15 bg-white/5 p-1.5 backdrop-blur-sm"
          >
            {(["on-grid", "off-grid", "hybrid"] as SystemMode[]).map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={mode === key}
                onClick={() => setMode(key)}
                className={cn(
                  "rounded-full px-5 py-2 text-sm font-semibold transition-all",
                  mode === key
                    ? "bg-solar-yellow text-midnight shadow-sm"
                    : "text-white/75 hover:text-white",
                )}
              >
                {modeDetails[key].label}
              </button>
            ))}
          </div>
        </div>

        {/* Diagram Card */}
        <div className="mt-12 rounded-3xl border border-white/10 bg-midnight-light/80 p-6 sm:p-10 shadow-elevated">
          <div className="grid items-center gap-6 lg:grid-cols-5">
            {/* 1. Sunlight */}
            <FlowNode
              icon={Sun}
              title="Sunlight"
              subtitle="Solar irradiance"
              accent="yellow"
              active
            />
            {/* 2. Panels */}
            <FlowNode
              icon={Sun}
              title="Solar Panels"
              subtitle="Generates DC power"
              accent="green"
              active
              badge="DC"
            />
            {/* 3. Inverter */}
            <FlowNode
              icon={Cpu}
              title="Inverter"
              subtitle="Converts DC → AC"
              accent="yellow"
              active
              badge="AC"
            />
            {/* 4. Home */}
            <FlowNode
              icon={Home}
              title="Home Appliances"
              subtitle="Daytime loads"
              accent="green"
              active
            />
            {/* 5. Optional Branches */}
            <div className="flex flex-col gap-3">
              <div
                className={cn(
                  "rounded-2xl border p-4 transition-all duration-300",
                  info.battery
                    ? "border-solar-green/60 bg-solar-green/15 opacity-100"
                    : "border-white/10 bg-white/[0.02] opacity-35",
                )}
              >
                <div className="flex items-center gap-2.5">
                  <BatteryCharging
                    className={cn(
                      "h-5 w-5",
                      info.battery ? "text-solar-green" : "text-white/50",
                    )}
                  />
                  <div>
                    <p className="text-sm font-bold">Battery Storage</p>
                    <p className="text-xs text-white/65">
                      {info.battery ? "Active backup & storage" : "Not included"}
                    </p>
                  </div>
                </div>
              </div>

              <div
                className={cn(
                  "rounded-2xl border p-4 transition-all duration-300",
                  info.grid
                    ? "border-solar-yellow/60 bg-solar-yellow/10 opacity-100"
                    : "border-white/10 bg-white/[0.02] opacity-35",
                )}
              >
                <div className="flex items-center gap-2.5">
                  <UtilityPole
                    className={cn(
                      "h-5 w-5",
                      info.grid ? "text-solar-yellow" : "text-white/50",
                    )}
                  />
                  <div>
                    <p className="text-sm font-bold">National Grid</p>
                    <p className="text-xs text-white/65">
                      {info.grid ? "Import / Export enabled" : "Independent"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Animated Conduit Indicator */}
          <div className="mt-8 flex items-center gap-3 overflow-hidden rounded-full bg-white/5 p-2">
            <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full w-full rounded-full bg-gradient-to-r from-solar-yellow via-solar-green to-solar-yellow animate-pulse"
                aria-hidden="true"
              />
            </div>
            <span className="shrink-0 pr-2 text-xs font-medium text-sky-tint">
              {info.label} Mode Active
            </span>
          </div>

          <p className="mt-5 text-center text-sm text-white/75 max-w-2xl mx-auto">
            {info.summary}
          </p>
        </div>
      </div>
    </section>
  );
}

function FlowNode({
  icon: Icon,
  title,
  subtitle,
  accent,
  active,
  badge,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  subtitle: string;
  accent: "yellow" | "green";
  active?: boolean;
  badge?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex flex-col items-center rounded-2xl border p-5 text-center transition-all",
        active
          ? "border-white/15 bg-white/[0.06]"
          : "border-white/10 bg-white/[0.02] opacity-50",
      )}
    >
      {badge && (
        <span className="absolute right-3 top-3 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold tracking-wider text-sky-tint">
          {badge}
        </span>
      )}
      <div
        className={cn(
          "mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl",
          accent === "yellow"
            ? "bg-solar-yellow/15 text-solar-yellow"
            : "bg-solar-green/20 text-solar-green",
        )}
      >
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="text-sm font-bold text-white">{title}</h3>
      <p className="mt-1 text-xs text-white/65">{subtitle}</p>
    </div>
  );
}
