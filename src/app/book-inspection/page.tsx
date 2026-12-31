import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { BookingForm } from "@/components/forms/BookingForm";

export const metadata: Metadata = {
  title: "Book a Site Inspection",
  description: "Schedule a professional rooftop inspection before finalizing your solar system design.",
};

export default function BookInspectionPage() {
  return (
    <PageShell
      eyebrow="Site Inspection"
      title="Book a Site Inspection"
      description="Final system sizing requires a physical assessment of roof structure, orientation, shading, and electrical distribution."
    >
      <section className="section-container py-16">
        <BookingForm kind="inspection" />
      </section>
    </PageShell>
  );
}
