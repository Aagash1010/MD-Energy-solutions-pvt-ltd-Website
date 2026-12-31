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
        "inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-green rounded-lg",
        className,
      )}
      aria-label={`${siteConfig.companyName} Home`}
    >
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <rect
          width="36"
          height="36"
          rx="10"
          fill={isLight ? "rgba(255,255,255,0.12)" : "#073B2A"}
        />
        <circle cx="18" cy="14" r="5" fill="#FFC928" />
        <path
          d="M18 5.5V7.5M11.6 8.2L13 9.6M24.4 8.2L23 9.6M8.5 14H10.5M25.5 14H27.5"
          stroke="#FFC928"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M9 26.5L12.5 20.5H23.5L27 26.5H9Z"
          fill="#16A34A"
          stroke={isLight ? "#FFFFFF" : "#DDF3FF"}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M14.8 20.5L13 26.5M21.2 20.5L23 26.5M10.7 23.5H25.3"
          stroke={isLight ? "#FFFFFF" : "#DDF3FF"}
          strokeWidth="1"
        />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "text-base font-bold tracking-tight",
            isLight ? "text-white" : "text-forest",
          )}
        >
          {siteConfig.companyName}
        </span>
        <span
          className={cn(
            "text-[10px] font-medium uppercase tracking-[0.14em]",
            isLight ? "text-sky-tint/80" : "text-solar-green",
          )}
        >
          Solar Energy
        </span>
      </div>
    </Link>
  );
}
