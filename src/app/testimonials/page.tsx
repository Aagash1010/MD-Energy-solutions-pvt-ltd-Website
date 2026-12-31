import Link from "next/link";
import type { Metadata } from "next";
import { MessageSquareQuote, ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Customer Testimonials",
  description: "Verified customer reviews published after completed solar installations and maintenance services.",
};

export default function TestimonialsPage() {
  return (
    <PageShell
      eyebrow="Customer Feedback"
      title="Verified Customer Testimonials"
      description="We publish only real, client-approved feedback from verified installations and maintenance engagements."
    >
      <section className="section-container py-16">
        <Card className="mx-auto max-w-2xl p-10 text-center space-y-4">
          <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-forest-50 text-solar-green">
            <MessageSquareQuote className="h-7 w-7" />
          </div>
          <h2 className="text-xl font-bold text-forest">
            Awaiting Verified Customer Reviews
          </h2>
          <p className="text-sm text-midnight/70 leading-relaxed">
            No fabricated testimonials are displayed here. Verified reviews with
            customer consent will be managed and published from the Admin
            Dashboard (`CustomerReview` module) once live.
          </p>
          <div className="pt-2">
            <Link href="/projects" className={buttonVariants({ variant: "outline", size: "md" })}>
              Explore Sample Project Layout <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Card>
      </section>
    </PageShell>
  );
}
