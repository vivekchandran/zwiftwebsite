import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, ChevronRight, Clock, User } from "lucide-react";
import { CtaSection } from "@/components/home/cta-section";
import { blogPosts } from "@/data/blog";
import { breadcrumbSchema } from "@/lib/schema";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { title: post.title, description: post.excerpt, type: "article", publishedTime: post.date },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", url: "/" },
              { name: "Blog", url: "/blog" },
              { name: post.title, url: `/blog/${post.slug}` },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.excerpt,
            datePublished: post.date,
            author: { "@type": "Organization", name: post.author },
          }),
        }}
      />

      <section className="relative overflow-hidden bg-primary py-24">
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
        <div className="container relative max-w-3xl">
          <nav className="flex items-center gap-1.5 text-xs text-primary-400">
            <Link href="/" className="hover:text-highlight">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/blog" className="hover:text-highlight">Blog</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-primary-200">{post.title}</span>
          </nav>
          <span className="mt-6 inline-block rounded-full border border-highlight/30 bg-highlight/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-highlight">
            {post.category}
          </span>
          <h1 className="mt-5 font-heading text-3xl font-semibold leading-tight text-white sm:text-4xl">
            {post.title}
          </h1>
          <div className="mt-6 flex flex-wrap gap-6 text-sm text-primary-300">
            <span className="flex items-center gap-1.5"><User className="h-4 w-4 text-highlight" />{post.author}</span>
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-highlight" />
              {new Date(post.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
            </span>
            <span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-highlight" />{post.readTime}</span>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-primary-900">
        <div className="container max-w-3xl space-y-6">
          {post.content.map((paragraph, i) => (
            <p key={i} className="text-base leading-relaxed text-primary-600 dark:text-primary-200">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <CtaSection />
    </>
  );
}
