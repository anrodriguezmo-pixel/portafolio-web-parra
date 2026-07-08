import Link from "next/link";
import { BlobDivider } from "./ModuleShapes";
import { stages } from "@/lib/stages";

export default function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <p className="max-w-md font-display text-xl font-semibold leading-snug">
          Diseñar es percibir relaciones, darles forma y proyectarlas hacia lo
          que está por venir.
        </p>

        <div className="mt-12 grid gap-10 sm:grid-cols-3">
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
              Recorrido
            </span>
            <ul className="mt-3 space-y-2">
              {stages.map((s) => (
                <li key={s.key}>
                  <Link href={s.href} className="text-sm text-ink hover:underline">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
              Contacto
            </span>
            <ul className="mt-3 space-y-2 text-sm">
              {/* TODO: reemplazar con el correo y redes reales de contacto */}
              <li>
                <a href="mailto:hola@belvenir.co" className="hover:underline">
                  hola@belvenir.co
                </a>
              </li>
              <li className="text-ink-soft">Bogotá, Colombia</li>
            </ul>
          </div>
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
              Belvenir
            </span>
            <p className="mt-3 text-sm text-ink-soft">
              Sentido Conectivo. Diseño de producto, experiencia y factores
              humanos.
            </p>
          </div>
        </div>

        <div className="mt-14 flex items-center justify-between border-t border-rule pt-6">
          <BlobDivider className="h-8 w-5 text-accent-azul" />
          <span className="text-xs text-ink-soft">
            © {new Date().getFullYear()} Belvenir — Sentido Conectivo
          </span>
        </div>
      </div>
    </footer>
  );
}
