import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { WhatsappFab } from "@/components/layout/WhatsappFab";
import { Card, Badge } from "@/components/ui/card";
import { siteConfig } from "@/lib/config";
import { Mail, MapPin, Phone, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Reach our solar engineering team for enquiries, site inspections, and maintenance.",
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main className="pt-28 pb-24 bg-surface">
        <div className="section-container">
          <div className="max-w-2xl space-y-3.5 mb-12">
            <Badge>Contact Us</Badge>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-primary leading-[1.12]">
              Speak With Our Solar Team
            </h1>
            <p className="text-base text-ink-body leading-relaxed">
              Placeholder contact details below can be updated from the admin
              configuration before production launch.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card interactive className="p-6 space-y-2.5">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-secondary-50 text-secondary">
                <Phone className="h-5 w-5" />
              </div>
              <h2 className="text-sm font-bold text-primary">Phone</h2>
              <p className="text-sm text-ink-body">{siteConfig.phone}</p>
            </Card>
            <Card interactive className="p-6 space-y-2.5">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-secondary-50 text-secondary">
                <Mail className="h-5 w-5" />
              </div>
              <h2 className="text-sm font-bold text-primary">Email</h2>
              <p className="text-sm text-ink-body">{siteConfig.email}</p>
            </Card>
            <Card interactive className="p-6 space-y-2.5">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-secondary-50 text-secondary">
                <MapPin className="h-5 w-5" />
              </div>
              <h2 className="text-sm font-bold text-primary">Location</h2>
              <p className="text-sm text-ink-body">{siteConfig.address}</p>
            </Card>
            <Card interactive className="p-6 space-y-2.5">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-secondary-50 text-secondary">
                <Clock className="h-5 w-5" />
              </div>
              <h2 className="text-sm font-bold text-primary">Hours</h2>
              <p className="text-sm text-ink-body">{siteConfig.businessHours}</p>
            </Card>
          </div>
        </div>
      </main>
      <SiteFooter />
      <WhatsappFab />
    </>
  );
}
