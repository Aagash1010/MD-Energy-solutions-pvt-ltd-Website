import * as React from "react";
import { cn } from "@/lib/utils";

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-surface-border bg-white shadow-card",
        className,
      )}
      {...props}
    />
  );
}

export function Badge({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & {
  variant?: "default" | "solar" | "dark" | "outline";
}) {
  const styles = {
    default: "bg-forest-50 text-forest border-forest/10",
    solar: "bg-solar-yellow/20 text-midnight border-solar-yellow/40",
    dark: "bg-white/10 text-white border-white/20",
    outline: "bg-transparent text-forest border-surface-border",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide",
        styles[variant],
        className,
      )}
      {...props}
    />
  );
}
