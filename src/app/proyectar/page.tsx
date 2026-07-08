import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Proyectar",
  description:
    "Visión de marca, metodología y proyección profesional de Belvenir — Sentido Conectivo.",
};

const method = [
  {
    name: "Sentir",
    text: "Comprender personas, contextos y experiencias a través de la observación, la escucha y la sensibilidad.",
  },
  {
    name: "Conectar",
    text: "Relacionar hallazgos, identificar oportunidades y construir una visión integral del proyecto.",
  },
  {
    name: "Transformar",
    text: "Traducir las conexiones en conceptos, estrategias y propuestas de diseño.",
  },
  {
    name: "Proyectar",
    text: "Materializar soluciones con propósito, capaces de generar impacto y evolucionar en el tiempo.",
  },
];

export default function ProyectarPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
      <span className="mb-6 block text-[12.5px] font-semibold uppercase tracking-[0.16em] text-ink-soft">
        04 · Proyectar
      </span>
      <h1 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">
        Visión de marca
      </h1>
      <div className="measure mt-6 space-y-5 text-lg text-ink-soft">
        <p>
          Belvenir aspira a convertirse en una práctica de diseño donde la
          sensibilidad, la conexión y la proyección permitan construir
          soluciones con significado. Su propósito es explorar nuevas
          formas de comprender las relaciones entre las personas, los
          objetos, los sistemas y los contextos, transformando esa
          comprensión en experiencias capaces de generar valor e impacto.
        </p>
        <p>
          Desde una visión abierta al cambio y al aprendizaje, la marca
          busca evolucionar constantemente, ampliando sus campos de acción
          sin perder aquello que le da origen: la capacidad de sentir,
          conectar y proyectar hacia el porvenir.
        </p>
      </div>

      <div className="mt-20 border-t border-rule pt-14">
        <h2 className="font-display text-2xl font-bold">Metodología</h2>
        <p className="measure mt-4 text-[16px] leading-relaxed text-ink-soft">
          Más que una secuencia cerrada de pasos, la metodología de Belvenir
          es una forma de comprender, articular y materializar relaciones
          entre personas, contextos e ideas — la misma que estructura la
          navegación de este sitio.
        </p>

        <ol className="mt-10 space-y-8">
          {method.map((m, i) => (
            <li key={m.name} className="flex gap-5">
              <span className="font-display text-2xl font-extrabold text-rule">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-lg font-bold">{m.name}</h3>
                <p className="mt-1 text-sm text-ink-soft">{m.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-20 border-t border-rule pt-14">
        <h2 className="font-display text-2xl font-bold">
          Proyección profesional
        </h2>
        <div className="measure mt-6 space-y-5 text-[16px] leading-relaxed text-ink-soft">
          <p>
            Belvenir proyecta su práctica hacia escenarios donde el diseño
            actúe como un medio para comprender, conectar y transformar
            realidades. Su desarrollo profesional se orienta a la
            integración del diseño de producto, el diseño de experiencia,
            los factores humanos y la investigación en diseño,
            entendiendo estas áreas como oportunidades para generar
            soluciones con impacto y significado.
          </p>
          <p>
            A través de una mirada sensible y estratégica, la marca busca
            participar en proyectos interdisciplinarios que fortalezcan la
            relación entre las personas, los objetos y los contextos,
            explorando nuevas formas de interacción, inclusión e
            innovación.
          </p>
        </div>
      </div>

      <div className="mt-20 border-t border-rule bg-negro px-7 py-12 text-crema sm:px-10">
        <h2 className="font-display text-2xl font-bold">Contacto</h2>
        <p className="mt-3 max-w-md text-sm text-crema/80">
          Para hablar de un proyecto, una colaboración o simplemente
          conversar sobre diseño.
        </p>
        {/* TODO: reemplazar con el correo y redes reales de contacto */}
        <a
          href="mailto:hola@belvenir.co"
          className="mt-8 inline-flex items-center gap-2 border border-crema/40 px-6 py-3 font-display text-sm font-semibold uppercase tracking-[0.08em] transition-colors hover:bg-crema hover:text-negro"
        >
          hola@belvenir.co
        </a>
      </div>
    </div>
  );
}
