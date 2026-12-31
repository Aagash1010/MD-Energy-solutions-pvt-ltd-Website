import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { formatWhatsappUrl } from "@/lib/utils";

export function WhatsappFab() {
  const href = formatWhatsappUrl(
    siteConfig.whatsapp,
    `Hello ${siteConfig.companyName}, I would like to inquire about solar installation services.`,
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-white shadow-elevated transition-all duration-200 hover:scale-105 hover:bg-secondary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
