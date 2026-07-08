import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, MapPin, Calendar, Layers } from "lucide-react";
import { CtaSection } from "@/components/home/cta-section";
import { projects } from "@/data/projects";
import { breadcrumbSchema } from "@/lib/schema";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} — ${project.client}`,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

const stages = [
  { key: "challenge", label: "Challenge" },
  { key: "solution", label: "Solution" },
  { key: "implementation", label: "Implementation" },
  { key: "outcome", label: "Outcome" },
] as const;

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", url: "/" },
              { name: "Projects", url: "/projects" },
              { name: project.title, url: `/projects/${project.slug}` },
            ])
          ),
        }}
      />
      <section className="relative overflow-hidden bg-primary py-24">
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
        <div className="container relative">
          <nav className="flex items-center gap-1.5 text-xs text-primary-400">
            <Link href="/" className="hover:text-highlight">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/projects" className="hover:text-highlight">Projects</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-primary-200">{project.title}</span>
          </nav>
          <span className="mt-6 inline-block rounded-full border border-highlight/30 bg-highlight/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-highlight">
            {project.category} · Case Study
          </span>
          <h1 className="mt-5 max-w-3xl font-heading text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
            {project.title}
          </h1>
          <div className="mt-6 flex flex-wrap gap-6 text-sm text-primary-300">
            <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-highlight" />{project.location}</span>
            <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4 text-highlight" />{project.year}</span>
            <span className="flex items-center gap-1.5"><Layers className="h-4 w-4 text-highlight" />{project.client}</span>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-primary-900">
        <div className="container">
          <div className="relative h-72 w-full overflow-hidden rounded-xl2 shadow-card-hover sm:h-96">
            <Image src={project.image} alt={project.title} fill className="object-cover" priority />
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-10">
              {stages.map((stage) => (
                <div key={stage.key}>
                  <h2 className="font-heading text-2xl font-semibold text-primary dark:text-white">
                    {stage.label}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-primary-500 dark:text-primary-300">
                    {project[stage.key]}
                  </p>
                </div>
              ))}
            </div>

            <aside className="space-y-6">
              <div className="rounded-xl2 border border-primary-100 bg-surface p-6 dark:border-white/10 dark:bg-white/[0.03]">
                <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-primary-400">
                  Services Delivered
                </h3>
                <ul className="mt-4 space-y-2">
                  {project.services.map((s) => (
                    <li key={s} className="text-sm text-primary-600 dark:text-primary-200">· {s}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl2 border border-primary-100 bg-surface p-6 dark:border-white/10 dark:bg-white/[0.03]">
                <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-primary-400">
                  Technology Used
                </h3>
                <ul className="mt-4 space-y-2">
                  {project.technologies.map((t) => (
                    <li key={t} className="text-sm text-primary-600 dark:text-primary-200">· {t}</li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
