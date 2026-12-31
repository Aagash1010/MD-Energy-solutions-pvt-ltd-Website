import * as React from "react";
import { cn } from "@/lib/utils";

export function Card({
  className,
  interactive = false,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { interactive?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-primary/14 bg-surface-card shadow-card",
        interactive && "card-3d-surface hover:border-secondary/45",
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
    default: "bg-secondary-50 text-secondary-700 border-secondary/30",
    solar: "bg-accent-soft text-primary border-accent/45",
    dark: "bg-white/12 text-white border-white/25",
    outline: "bg-surface text-primary border-primary/20",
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
