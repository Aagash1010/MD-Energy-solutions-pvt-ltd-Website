import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { QuoteWizard } from "@/components/forms/QuoteWizard";

export const metadata: Metadata = {
  title: "Request a Quotation",
  description: "Submit your property and electricity usage details to request a tailored solar quotation.",
};

export default function QuotePage() {
  return (
    <PageShell
      eyebrow="Quotation Request"
      title="Request a Solar Quotation"
      description="Share your contact details, property location, and electricity consumption. Our team will prepare a tailored proposal after reviewing your requirements."
    >
      <section className="section-container py-16">
        <QuoteWizard />
      </section>
    </PageShell>
  );
}
