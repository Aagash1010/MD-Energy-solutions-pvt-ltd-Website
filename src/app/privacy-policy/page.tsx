import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { Card } from "@/components/ui/card";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${siteConfig.companyName}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <PageShell
      eyebrow="Legal"
      title="Privacy Policy"
      description="Draft placeholder policy — review and finalize with legal counsel before production launch."
    >
      <section className="section-container py-16 max-w-4xl">
        <Card className="p-8 space-y-5 text-sm leading-relaxed text-ink-body">
          <h2 className="text-lg font-bold text-primary">1. Information We Collect</h2>
          <p>
            We collect only the contact and property information needed to respond to your solar quotation, site inspection, maintenance, or customer support requests.
          </p>
          <h2 className="text-lg font-bold text-primary">2. Payment Security</h2>
          <p>
            We do not store credit or debit card details directly on our servers. When online payments are enabled, they are processed through a secure third-party gateway.
          </p>
          <h2 className="text-lg font-bold text-primary">3. Access Control &amp; Data Protection</h2>
          <p>
            Customer records are restricted using role-based access control so authorized staff, assigned technicians, and the account holder can view only permitted data.
          </p>
        </Card>
      </section>
    </PageShell>
  );
}
