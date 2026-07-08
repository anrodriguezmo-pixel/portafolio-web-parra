import Link from "next/link";
import Symbol from "@/components/Symbol";
import Reveal from "@/components/Reveal";
import CaseCard from "@/components/CaseCard";
import { stages } from "@/lib/stages";
import { caseStudies } from "@/lib/projects";

const featured = caseStudies.filter((p) =>
  ["atlas", "casa-sendero", "jaboque-vivo"].includes(p.slug)
);

export default function Home() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-8 sm:pt-24">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <span className="mb-6 block text-[12.5px] font-semibold uppercase tracking-[0.16em] text-ink-soft">
              Belvenir — Sentido Conectivo
            </span>
            <h1 className="font-display text-4xl font-extrabold leading-[1.03] tracking-tight sm:text-6xl">
              El diseño empieza por{" "}
              <span className="text-accent-verde">sentir</span>, no por
              resolver.
            </h1>
            <p className="measure mt-6 text-lg text-ink-soft">
              Belvenir entiende el diseño como un proceso que nace de la
              sensibilidad y se proyecta hacia el futuro: percibir,
              comprender y conectar realidades humanas, emocionales y
              contextuales antes de proponer una sola forma.
            </p>
          </div>
          <div className="flex justify-start lg:justify-end">
            <Symbol
              animateOnMount
              className="h-40 w-auto text-accent-azul sm:h-52"
            />
          </div>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden border border-rule bg-rule sm:grid-cols-4">
          {stages.map((stage) => (
            <Link
              key={stage.key}
              href={stage.href}
              className="group bg-background p-5 transition-colors hover:bg-crema-2"
            >
              <span
                className="block text-[11px] font-semibold uppercase tracking-[0.1em]"
                style={{ color: stage.colorVar }}
              >
                {stage.meaning}
              </span>
              <span className="mt-1 flex items-center gap-2 font-display text-lg font-bold">
                {stage.label}
                <svg
                  viewBox="0 0 16 16"
                  className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                >
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-rule">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              Tres formas de transformar una relación en una propuesta
            </h2>
            <Link
              href="/transformar"
              className="text-sm font-semibold text-accent-azul hover:underline"
            >
              Ver los cinco proyectos →
            </Link>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((project, i) => (
              <Reveal key={project.slug} delay={i * 0.08}>
                <CaseCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-rule bg-negro text-crema">
        <div className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8">
          <p className="font-display text-2xl font-semibold leading-snug sm:text-3xl">
            “Belvenir no se define únicamente por lo que diseña, sino por la
            manera en que construye sentido a través del diseño.”
          </p>
          <Link
            href="/proyectar"
            className="mt-10 inline-flex items-center gap-2 border border-crema/40 px-6 py-3 font-display text-sm font-semibold uppercase tracking-[0.08em] transition-colors hover:bg-crema hover:text-negro"
          >
            Proyección profesional y contacto
          </Link>
        </div>
      </section>
    </>
  );
}
