import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Clock } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Badge, Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { BLOG_POSTS } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Blog & Solar Education",
  description: "Guides and articles on residential, commercial, and hybrid solar energy in Sri Lanka.",
};

export default function BlogPage() {
  return (
    <PageShell
      eyebrow="Solar Education"
      title="Blog & Learning Guides"
      description="Practical guides to help you understand solar architectures, site inspections, and long-term maintenance."
    >
      <section className="section-container py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {BLOG_POSTS.map((post) => (
            <Card key={post.slug} interactive className="flex flex-col p-7 space-y-4">
              <div className="flex items-center justify-between text-xs">
                <Badge>{post.category}</Badge>
                <span className="inline-flex items-center gap-1 text-ink-secondary">
                  <Clock className="h-3.5 w-3.5" /> {post.readTime}
                </span>
              </div>
              <h2 className="text-xl font-bold text-primary leading-snug">{post.title}</h2>
              <p className="flex-1 text-sm text-ink-body leading-relaxed">{post.excerpt}</p>
              <div className="pt-2">
                <Link href={`/blog/${post.slug}`} className={buttonVariants({ variant: "outline", size: "sm" })}>
                  Read Article <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
