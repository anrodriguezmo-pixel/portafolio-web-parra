import type { Metadata } from "next";
import { DomeMarker } from "@/components/ModuleShapes";

export const metadata: Metadata = {
  title: "Sentir",
  description:
    "Manifiesto y esencia de marca de Belvenir: el diseño como un proceso que nace de la sensibilidad.",
};

const values = [
  {
    name: "Sensibilidad",
    meaning: "Sensación · Origen",
    text: "Permite comprender experiencias, emociones y necesidades desde la observación, la empatía y la atención al detalle.",
  },
  {
    name: "Conexión",
    meaning: "Relación · Vínculo",
    text: "Se manifiesta en la capacidad de relacionar ideas, personas y contextos para construir soluciones coherentes y significativas.",
  },
  {
    name: "Transformación",
    meaning: "Proceso · Devenir",
    text: "Entiende el diseño como un proceso dinámico capaz de reinterpretar situaciones y generar nuevas posibilidades.",
  },
  {
    name: "Proyección",
    meaning: "Dirección · Porvenir",
    text: "Impulsa la construcción de propuestas con visión, propósito y permanencia: cada decisión como parte de algo que continúa desarrollándose en el tiempo.",
  },
];

export default function SentirPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
      <span className="mb-6 block text-[12.5px] font-semibold uppercase tracking-[0.16em] text-accent-verde">
        01 · Sentir
      </span>
      <h1 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">
        Manifiesto
      </h1>

      <div className="measure mt-10 space-y-6 text-[17px] leading-relaxed text-ink-soft">
        <p>
          Belvenir — Sentido Conectivo entiende el diseño como un proceso
          que nace de la sensibilidad y se proyecta hacia el futuro.
          Encontramos fuerza conceptual en la cercanía con el devenir: la
          transformación constante, el cambio y la construcción continua de
          identidad a través del tiempo.
        </p>
        <p>
          Creemos que diseñar no es solo producir objetos o resolver
          funciones aisladas, sino percibir, comprender y conectar
          realidades humanas, emocionales y contextuales. Nuestra práctica
          parte de una visión sistémica: observar cómo se relacionan las
          personas, los entornos, los usos, las emociones y las decisiones
          dentro de un mismo proceso.
        </p>
        <p>
          Integramos pensamiento crítico, exploración visual y
          sensibilidad proyectual para construir propuestas con identidad
          y propósito. Porque diseñar no es únicamente crear soluciones,
          sino generar vínculos entre ideas, personas y futuro.
        </p>
      </div>

      <div className="mt-20 border-t border-rule pt-14">
        <h2 className="font-display text-2xl font-bold">Esencia de marca</h2>
        <div className="measure mt-6 space-y-5 text-[16px] leading-relaxed text-ink-soft">
          <p>
            Belvenir concibe el diseño como una herramienta capaz de
            conectar personas, ideas y contextos a partir de una
            comprensión sensible de la realidad. Antes de proponer
            soluciones, busca percibir, interpretar y reconocer las
            relaciones que existen entre los distintos elementos que
            conforman una experiencia.
          </p>
          <p>
            Su voz se caracteriza por ser cercana, reflexiva y
            propositiva: habla desde la observación y el análisis, pero
            también desde la empatía y la capacidad de encontrar
            significado en los detalles.
          </p>
        </div>
      </div>

      <div className="mt-20 border-t border-rule pt-14">
        <h2 className="font-display text-2xl font-bold">Valores</h2>
        <p className="mt-3 text-sm text-ink-soft">
          Más que atributos de marca, son una postura frente a los
          procesos, las personas y los contextos.
        </p>
        <dl className="mt-8 grid gap-8 sm:grid-cols-2">
          {values.map((v) => (
            <div key={v.name} className="flex gap-4">
              <DomeMarker className="mt-1.5 h-4 w-7 flex-none text-accent-verde" />
              <div>
                <dt className="font-display text-base font-bold">
                  {v.name}
                  <span className="ml-2 font-body text-[11px] font-normal uppercase tracking-[0.08em] text-ink-soft">
                    {v.meaning}
                  </span>
                </dt>
                <dd className="mt-1.5 text-sm text-ink-soft">{v.text}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-20 border-t border-rule pt-14">
        <h2 className="font-display text-2xl font-bold">Detrás de Belvenir</h2>
        <p className="measure mt-6 text-[16px] leading-relaxed text-ink-soft">
          Belvenir es la práctica de diseño de Alex Beltrán, diseñador
          industrial de la Universidad Nacional de Colombia. Los cinco
          proyectos que sostienen este portafolio nacieron de talleres de
          práctica proyectual y observatorios interdisciplinarios de la
          Escuela de Diseño Industrial, siempre en equipo — cada ficha
          técnica documenta con quién y cómo se construyó cada propuesta.
        </p>
      </div>
    </div>
  );
}
