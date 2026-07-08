import type { Metadata } from "next";
import ProjectFilter from "@/components/ProjectFilter";
import { caseStudies } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Transformar",
  description:
    "Cinco casos de estudio donde Belvenir traduce sensibilidad y conexión en propuestas de diseño concretas.",
};

export default function TransformarPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <span className="mb-6 block text-[12.5px] font-semibold uppercase tracking-[0.16em] text-accent-azul">
        03 · Transformar
      </span>
      <h1 className="max-w-2xl font-display text-3xl font-extrabold leading-tight sm:text-4xl">
        Cinco relaciones convertidas en propuestas
      </h1>
      <p className="measure mt-6 text-lg text-ink-soft">
        Cada proyecto documentado aquí parte de un contexto humano concreto
        — un oficio, una familia, un centro de salud, un humedal — y lo
        traduce en un objeto, un espacio o un sistema. Las fichas técnicas
        originales sostienen cada palabra de estas páginas.
      </p>

      <div className="mt-14">
        <ProjectFilter projects={caseStudies} />
      </div>
    </div>
  );
}
