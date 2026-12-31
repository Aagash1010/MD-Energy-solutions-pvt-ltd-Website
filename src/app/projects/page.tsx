import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, MapPin } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Badge, Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { SAMPLE_PROJECTS } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Completed Projects",
  description: "Showcase gallery for completed residential, commercial, and industrial solar installations.",
};

export default function ProjectsPage() {
  return (
    <PageShell
      eyebrow="Project Gallery"
      title="Completed Solar Installations"
      description="Sample layout entries shown during development. Replace with authentic, verified photography and client-approved project details before launch."
    >
      <section className="section-container py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {SAMPLE_PROJECTS.map((project) => (
            <Card key={project.slug} interactive className="flex flex-col overflow-hidden">
              <div className="flex h-44 items-center justify-center bg-gradient-to-br from-primary via-primary-light to-secondary p-6 text-white">
                <div className="text-center">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">Sample Entry</p>
                  <p className="mt-1.5 text-2xl font-bold tracking-tight tabular-nums">{project.capacity}</p>
                  <p className="mt-0.5 text-xs text-white/75">{project.systemType}</p>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6 space-y-3">
                <div className="flex items-center gap-1.5 text-xs text-ink-secondary">
                  <MapPin className="h-3.5 w-3.5 text-secondary" />
                  <span>{project.location}</span>
                </div>
                <h2 className="text-lg font-bold text-primary">{project.title}</h2>
                <p className="flex-1 text-sm text-ink-body leading-relaxed">{project.summary}</p>
                <div className="pt-3">
                  <Link
                    href={`/projects/${project.slug}`}
                    className={buttonVariants({ variant: "outline", size: "sm" })}
                  >
                    View Details <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
        <div className="mt-10 rounded-2xl border border-surface-border bg-surface-alt p-4 text-xs text-ink-body">
          <Badge variant="outline" className="mr-2">Note</Badge>
          Authentic project photography and verified metrics will be published directly from the Admin Dashboard in Phase 07.
        </div>
      </section>
    </PageShell>
  );
}
