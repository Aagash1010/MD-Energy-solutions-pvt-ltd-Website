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
      <main className="pt-28 pb-24">
        <div className="section-container">
          <div className="max-w-2xl space-y-3 mb-12">
            <Badge>Contact Us</Badge>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-forest">
              Speak With Our Solar Team
            </h1>
            <p className="text-midnight/70">
              Placeholder contact details below can be updated from the admin
              configuration before production launch.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card className="p-6 space-y-2">
              <Phone className="h-5 w-5 text-solar-green" />
              <h2 className="text-sm font-bold text-forest">Phone</h2>
              <p className="text-sm text-midnight/75">{siteConfig.phone}</p>
            </Card>
            <Card className="p-6 space-y-2">
              <Mail className="h-5 w-5 text-solar-green" />
              <h2 className="text-sm font-bold text-forest">Email</h2>
              <p className="text-sm text-midnight/75">{siteConfig.email}</p>
            </Card>
            <Card className="p-6 space-y-2">
              <MapPin className="h-5 w-5 text-solar-green" />
              <h2 className="text-sm font-bold text-forest">Location</h2>
              <p className="text-sm text-midnight/75">{siteConfig.address}</p>
            </Card>
            <Card className="p-6 space-y-2">
              <Clock className="h-5 w-5 text-solar-green" />
              <h2 className="text-sm font-bold text-forest">Hours</h2>
              <p className="text-sm text-midnight/75">{siteConfig.businessHours}</p>
            </Card>
          </div>
        </div>
      </main>
      <SiteFooter />
      <WhatsappFab />
    </>
  );
}
