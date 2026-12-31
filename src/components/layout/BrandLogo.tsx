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
        "inline-flex items-center rounded-xl transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-green",
        isLight
          ? "bg-white px-2.5 py-1.5 shadow-sm"
          : "bg-transparent py-0.5",
        className,
      )}
      aria-label={`${siteConfig.companyName} Home`}
    >
      <Image
        src="/images/md-energy-logo.jpg"
        alt={siteConfig.companyName}
        width={152}
        height={102}
        priority
        className={cn(
          "h-12 w-auto object-contain sm:h-14",
          !isLight && "mix-blend-multiply",
        )}
      />
    </Link>
  );
}
