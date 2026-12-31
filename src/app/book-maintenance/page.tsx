import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { BookingForm } from "@/components/forms/BookingForm";

export const metadata: Metadata = {
  title: "Book Solar Maintenance",
  description: "Schedule panel cleaning, electrical inspection, inverter troubleshooting, or preventive solar maintenance.",
};

export default function BookMaintenancePage() {
  return (
    <PageShell
      eyebrow="Maintenance Service"
      title="Book Solar Maintenance"
      description="Request panel cleaning, system inspection, inverter or battery diagnostics, or an Annual Maintenance Contract (AMC)."
    >
      <section className="section-container py-16">
        <BookingForm kind="maintenance" />
      </section>
    </PageShell>
  );
}
