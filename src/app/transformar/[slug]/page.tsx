import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import { DomeMarker } from "@/components/ModuleShapes";
import { caseStudies, getCaseStudy, getAdjacentCaseStudy } from "@/lib/projects";
import { stages } from "@/lib/stages";
import { withBase } from "@/lib/basePath";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getCaseStudy(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.contribution,
  };
}

const accentVar = {
  azul: "var(--accent-azul)",
  borgona: "var(--accent-borgona)",
  verde: "var(--accent-verde)",
} as const;

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getCaseStudy(slug);
  if (!project) notFound();

  const next = getAdjacentCaseStudy(project.slug);
  const accent = accentVar[project.accent];

  return (
    <article>
      <header className="mx-auto max-w-4xl px-5 pt-16 sm:px-8 sm:pt-24">
        <Link
          href="/transformar"
          className="text-sm font-semibold text-ink-soft hover:text-ink"
        >
          ← Transformar
        </Link>
        <span
          className="mt-6 block text-[12.5px] font-semibold uppercase tracking-[0.16em]"
          style={{ color: accent }}
        >
          {project.category} · {project.program}
        </span>
        <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
          {project.name}
        </h1>
        <p className="mt-3 text-lg text-ink-soft">{project.discipline}</p>

        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-rule pt-6 text-sm sm:grid-cols-4">
          <div>
            <dt className="text-ink-soft">Ubicación</dt>
            <dd className="font-semibold">{project.location}</dd>
          </div>
          <div>
            <dt className="text-ink-soft">Periodo</dt>
            <dd className="font-semibold">{project.year}</dd>
          </div>
          <div>
            <dt className="text-ink-soft">Estado</dt>
            <dd className="font-semibold">{project.status}</dd>
          </div>
          <div>
            <dt className="text-ink-soft">Modalidad</dt>
            <dd className="font-semibold">{project.modality}</dd>
          </div>
        </dl>
      </header>

      <div className="relative mx-auto mt-12 aspect-[16/10] max-w-6xl overflow-hidden px-5 sm:px-8">
        <Image
          src={withBase(project.cover.src)}
          alt={project.cover.alt}
          fill
          sizes="(min-width: 1024px) 1100px, 92vw"
          priority
          className="object-cover"
        />
      </div>

      {/* ① SENTIR */}
      <section className="mx-auto max-w-3xl px-5 py-20 sm:px-8">
        <SectionLabel n={1} label="Sentir" colorVar="var(--accent-verde)" />
        <p className="measure mt-5 font-display text-xl font-medium leading-relaxed sm:text-2xl">
          {project.context}
        </p>
      </section>

      {/* ② CONECTAR */}
      <section className="border-t border-rule bg-bg-raised">
        <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8">
          <SectionLabel n={2} label="Conectar" colorVar="var(--accent-borgona)" />
          <p className="measure mt-5 text-[16px] leading-relaxed text-ink-soft">
            {project.role}
          </p>

          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                Equipo
              </h3>
              <p className="mt-2 text-sm">{project.team.join(" · ")}</p>
            </div>
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                Herramientas
              </h3>
              <p className="mt-2 text-sm">{project.tools.join(" · ")}</p>
            </div>
            <div className="sm:col-span-2">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                Competencias
              </h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {project.competencies.map((c) => (
                  <span
                    key={c}
                    className="flex items-center gap-1.5 border border-rule px-3 py-1 text-[13px]"
                  >
                    <DomeMarker className="h-2.5 w-4 text-accent-borgona" />
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ③ TRANSFORMAR */}
      <section className="mx-auto max-w-5xl px-5 py-20 sm:px-8">
        <SectionLabel n={3} label="Transformar" colorVar="var(--accent-azul)" />
        <p className="measure mt-5 text-[16px] leading-relaxed text-ink-soft">
          {project.process}
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {project.gallery.map((img, i) => (
            <Reveal key={img.src} delay={(i % 2) * 0.08}>
              <div className="relative aspect-[4/3] overflow-hidden bg-bg-raised">
                <Image
                  src={withBase(img.src)}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 640px) 46vw, 92vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ④ PROYECTAR */}
      <section className="border-t border-rule bg-negro text-crema">
        <div className="mx-auto max-w-3xl px-5 py-24 sm:px-8">
          <SectionLabel n={4} label="Proyectar" colorVar="currentColor" inverted />
          <p className="mt-6 font-display text-2xl font-semibold leading-snug sm:text-3xl">
            {project.contribution}
          </p>
        </div>
      </section>

      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-14 sm:px-8">
        <Link href="/transformar" className="text-sm font-semibold text-ink-soft hover:text-ink">
          ← Todos los proyectos
        </Link>
        <Link
          href={`/transformar/${next.slug}`}
          className="group flex items-center gap-2 font-display text-base font-bold"
        >
          Siguiente: {next.name}
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </Link>
      </nav>
    </article>
  );
}

function SectionLabel({
  n,
  label,
  colorVar,
  inverted,
}: {
  n: number;
  label: string;
  colorVar: string;
  inverted?: boolean;
}) {
  const stage = stages.find((s) => s.label === label);
  return (
    <div className="flex items-center gap-3">
      <span
        className="flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold"
        style={{
          background: inverted ? "currentColor" : colorVar,
          color: inverted ? "var(--color-negro)" : "var(--bg)",
        }}
      >
        {n}
      </span>
      <span
        className="font-display text-sm font-bold uppercase tracking-[0.1em]"
        style={inverted ? undefined : { color: colorVar }}
      >
        {label}
      </span>
      {stage && (
        <span className={`text-xs ${inverted ? "text-crema/60" : "text-ink-soft"}`}>
          {stage.meaning}
        </span>
      )}
    </div>
  );
}
