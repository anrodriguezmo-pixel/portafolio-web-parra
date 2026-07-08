import type { Metadata } from "next";
import { caseStudies } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Conectar",
  description:
    "El territorio de marca de Belvenir: diseño de experiencia, factores humanos, diseño emocional y diseño de producto.",
};

const territory = [
  {
    name: "Diseño de Experiencia",
    text: "Exploración de las interacciones entre personas, objetos, servicios y entornos para construir experiencias coherentes, memorables y centradas en el usuario.",
  },
  {
    name: "Factores Humanos",
    text: "Comprensión de las capacidades, limitaciones y comportamientos de las personas para favorecer experiencias más accesibles, intuitivas y adecuadas a sus contextos de uso.",
  },
  {
    name: "Diseño Emocional",
    text: "Desarrollo de propuestas capaces de generar vínculos significativos a través de la percepción, la identidad, la memoria y la experiencia sensible.",
  },
  {
    name: "Diseño de Producto",
    text: "Creación de objetos y sistemas que integran funcionalidad, significado y contexto, respondiendo a necesidades reales desde una visión humana y proyectual.",
  },
];

const competencies = Array.from(
  new Set(caseStudies.flatMap((p) => p.competencies))
);

const tools = Array.from(new Set(caseStudies.flatMap((p) => p.tools))).sort();

export default function ConectarPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
      <span className="mb-6 block text-[12.5px] font-semibold uppercase tracking-[0.16em] text-accent-borgona">
        02 · Conectar
      </span>
      <h1 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">
        Territorio de marca
      </h1>
      <p className="measure mt-6 text-lg text-ink-soft">
        Su enfoque se centra en comprender las relaciones humanas para
        transformarlas en propuestas significativas, funcionales y
        sensibles. Cuatro disciplinas conectadas se repiten, en proporciones
        distintas, en cada uno de los proyectos de este portafolio.
      </p>

      <div className="mt-14 grid gap-px overflow-hidden border border-rule bg-rule sm:grid-cols-2">
        {territory.map((t) => (
          <div key={t.name} className="bg-background p-7">
            <h2 className="font-display text-lg font-bold text-accent-borgona">
              {t.name}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
              {t.text}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-20 border-t border-rule pt-14">
        <h2 className="font-display text-2xl font-bold">
          Cómo se investiga cada proyecto
        </h2>
        <p className="measure mt-5 text-[16px] leading-relaxed text-ink-soft">
          Cada caso de estudio parte de un contexto real: un oficio, una
          familia, un centro de salud, una comunidad ribereña. Conectar
          significa relacionar esos hallazgos de campo con las
          competencias del equipo y las herramientas correctas para cada
          problema — nunca al revés.
        </p>

        <div className="mt-8 flex flex-wrap gap-2.5">
          {competencies.map((c) => (
            <span
              key={c}
              className="border border-rule px-3.5 py-1.5 text-[13px] text-ink-soft"
            >
              {c}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-16">
        <h3 className="font-display text-sm font-bold uppercase tracking-[0.1em] text-ink-soft">
          Herramientas usadas a lo largo del portafolio
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-ink-soft">
          {tools.join(" · ")}
        </p>
      </div>
    </div>
  );
}
