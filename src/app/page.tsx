import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { WhatsappFab } from "@/components/layout/WhatsappFab";
import { SolarJourney } from "@/components/solar-journey/SolarJourney";

export default function HomePage() {
  return (
    <>
      <SiteHeader transparent />
      <main>
        <SolarJourney />
      </main>
      <SiteFooter />
      <WhatsappFab />
    </>
  );
}
