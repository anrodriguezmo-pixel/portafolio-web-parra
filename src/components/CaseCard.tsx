import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/lib/projects";
import { withBase } from "@/lib/basePath";

const accentVar: Record<CaseStudy["accent"], string> = {
  azul: "var(--accent-azul)",
  borgona: "var(--accent-borgona)",
  verde: "var(--accent-verde)",
};

export default function CaseCard({ project }: { project: CaseStudy }) {
  return (
    <Link
      href={`/transformar/${project.slug}`}
      className="group block"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-bg-raised">
        <Image
          src={withBase(project.cover.src)}
          alt={project.cover.alt}
          fill
          sizes="(min-width: 1024px) 32vw, (min-width: 640px) 46vw, 92vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <span
          className="absolute left-0 top-0 h-1 w-10"
          style={{ background: accentVar[project.accent] }}
        />
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-3">
        <h3 className="font-display text-lg font-bold">{project.name}</h3>
        <span className="whitespace-nowrap text-xs text-ink-soft">{project.year}</span>
      </div>
      <p className="mt-1 text-[13px] text-ink-soft">{project.discipline}</p>
      <p className="mt-2 text-sm text-ink-soft">{project.contribution}</p>
    </Link>
  );
}
