"use client";

import { useMemo, useState } from "react";
import Reveal from "./Reveal";
import CaseCard from "./CaseCard";
import type { CaseStudy } from "@/lib/projects";

export default function ProjectFilter({ projects }: { projects: CaseStudy[] }) {
  const categories = useMemo(
    () => ["Todos", ...Array.from(new Set(projects.map((p) => p.category)))],
    [projects]
  );
  const [active, setActive] = useState("Todos");

  const visible =
    active === "Todos" ? projects : projects.filter((p) => p.category === active);

  return (
    <div>
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filtrar proyectos por disciplina"
      >
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setActive(c)}
            aria-pressed={active === c}
            className={`border px-4 py-2 text-[13px] font-semibold transition-colors ${
              active === c
                ? "border-accent-azul bg-accent-azul text-crema"
                : "border-rule text-ink-soft hover:border-accent-azul hover:text-accent-azul"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project, i) => (
          <Reveal key={project.slug} delay={(i % 3) * 0.06}>
            <CaseCard project={project} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
