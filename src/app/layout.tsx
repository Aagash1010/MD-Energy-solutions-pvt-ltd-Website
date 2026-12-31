import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/config";

const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const fontDisplay = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.companyName} | Solar Installation & Maintenance in Sri Lanka`,
    template: `%s | ${siteConfig.companyName}`,
  },
  description:
    "Modern residential, commercial, and industrial solar installations, energy storage, and maintenance services in Sri Lanka.",
  icons: {
    icon: "/images/md-energy-mark.png",
    apple: "/images/md-energy-mark.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fontSans.variable} ${fontDisplay.variable}`}
    >
      <body className="min-h-screen bg-surface font-sans text-ink-primary antialiased selection:bg-secondary/20 selection:text-primary">
        {children}
      </body>
    </html>
  );
}
