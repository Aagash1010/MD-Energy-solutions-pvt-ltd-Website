import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { WhatsappFab } from "@/components/layout/WhatsappFab";
import { SavingsScene } from "@/components/solar-journey/SavingsScene";

export const metadata: Metadata = {
  title: "Solar Savings Calculator",
  description:
    "Estimate recommended solar system capacity, generation, and indicative savings using configurable Sri Lankan assumptions.",
};

export default function CalculatorPage() {
  return (
    <>
      <SiteHeader />
      <main className="pt-20">
        <SavingsScene />
      </main>
      <SiteFooter />
      <WhatsappFab />
    </>
  );
}
