import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { WhatsappFab } from "./WhatsappFab";
import { Badge } from "@/components/ui/card";

export function PageShell({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main className="pt-20">
        <section className="border-b border-surface-border bg-gradient-to-b from-forest-50/70 to-surface py-14 sm:py-16">
          <div className="section-container max-w-4xl">
            {eyebrow && <Badge className="mb-4">{eyebrow}</Badge>}
            <h1 className="text-3xl font-bold tracking-tight text-forest sm:text-4xl lg:text-5xl">
              {title}
            </h1>
            {description && (
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-midnight/75 sm:text-lg">
                {description}
              </p>
            )}
          </div>
        </section>
        {children}
      </main>
      <SiteFooter />
      <WhatsappFab />
    </>
  );
}
