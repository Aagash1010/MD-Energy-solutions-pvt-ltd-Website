import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.companyName} | Solar Installation & Maintenance in Sri Lanka`,
    template: `%s | ${siteConfig.companyName}`,
  },
  description:
    "Modern residential, commercial, and industrial solar installations, energy storage, and maintenance services in Sri Lanka.",
  icons: {
    icon: "/images/md-energy-logo.jpg",
    apple: "/images/md-energy-logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-surface font-sans text-midnight antialiased">
        {children}
      </body>
    </html>
  );
}
