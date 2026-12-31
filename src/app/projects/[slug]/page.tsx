import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, CheckCircle2, MapPin } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Badge, Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { SAMPLE_PROJECTS } from "@/data/catalog";

export function generateStaticParams() {
  return SAMPLE_PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = SAMPLE_PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = SAMPLE_PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <PageShell
      eyebrow={`${project.propertyType} · ${project.systemType}`}
      title={project.title}
      description={project.summary}
    >
      <section className="section-container py-16 space-y-8">
        <Link href="/projects" className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-solar-green">
          <ArrowLeft className="h-4 w-4" /> Back to Projects
        </Link>

        <div className="grid gap-8 lg:grid-cols-12">
          <Card className="lg:col-span-7 p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-bold text-forest">Scope of Work</h2>
            <ul className="space-y-3">
              {project.scope.map((s) => (
                <li key={s} className="flex items-start gap-3 text-sm text-midnight/85">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-solar-green" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="lg:col-span-5 p-6 sm:p-8 space-y-4">
            <Badge>Sample Specification</Badge>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between border-b border-surface-border pb-2">
                <span className="text-midnight/65">Location</span>
                <span className="font-semibold text-forest inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-solar-green" /> {project.location}
                </span>
              </div>
              <div className="flex justify-between border-b border-surface-border pb-2">
                <span className="text-midnight/65">Capacity</span>
                <span className="font-semibold text-forest">{project.capacity}</span>
              </div>
              <div className="flex justify-between border-b border-surface-border pb-2">
                <span className="text-midnight/65">System Type</span>
                <span className="font-semibold text-forest">{project.systemType}</span>
              </div>
            </div>
            <Link href="/quote" className={buttonVariants({ variant: "primary", size: "md" })}>
              Plan a Similar System
            </Link>
          </Card>
        </div>
      </section>
    </PageShell>
  );
}
