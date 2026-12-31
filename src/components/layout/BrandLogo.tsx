import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/config";

export function BrandLogo({
  variant = "dark",
  className,
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  const isLight = variant === "light";
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-3 rounded-xl py-1 transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary",
        className,
      )}
      aria-label={`${siteConfig.companyName} Home`}
    >
      <span
        className={cn(
          "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl p-1.5 transition-colors",
          isLight
            ? "bg-white/95 shadow-sm ring-1 ring-white/25"
            : "bg-secondary-50/90 ring-1 ring-primary/10",
        )}
      >
        <Image
          src="/images/md-energy-mark.png"
          alt=""
          width={64}
          height={64}
          priority
          className="h-full w-full object-contain"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-base sm:text-[17px] font-extrabold tracking-tight",
            isLight ? "text-white" : "text-primary",
          )}
        >
          MD ENERGY
        </span>
        <span
          className={cn(
            "mt-1 text-[10px] font-semibold uppercase tracking-[0.14em]",
            isLight ? "text-white/75" : "text-secondary-700",
          )}
        >
          Solutions (Pvt) Ltd
        </span>
      </span>
    </Link>
  );
}
