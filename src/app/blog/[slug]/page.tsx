import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Card } from "@/components/ui/card";
import { BLOG_POSTS } from "@/data/catalog";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <PageShell
      eyebrow={`${post.category} · ${post.readTime}`}
      title={post.title}
      description={post.excerpt}
    >
      <section className="section-container py-16 max-w-3xl space-y-8">
        <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-secondary transition-colors">
          <ArrowLeft className="h-4 w-4" /> Back to Articles
        </Link>
        <Card className="p-8 space-y-5 text-base leading-relaxed text-ink-primary/90">
          {post.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </Card>
      </section>
    </PageShell>
  );
}
