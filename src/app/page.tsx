import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { WhatsappFab } from "@/components/layout/WhatsappFab";
import { CinematicSolarExperience } from "@/components/cinematic/CinematicSolarExperience";

export default function HomePage() {
  return (
    <>
      <SiteHeader transparent />
      <main>
        <CinematicSolarExperience />
      </main>
      <SiteFooter />
      <WhatsappFab />
    </>
  );
}
