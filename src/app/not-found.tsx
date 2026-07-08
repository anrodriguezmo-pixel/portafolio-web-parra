import Link from "next/link";
import Symbol from "@/components/Symbol";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-32 text-center sm:px-8">
      <Symbol className="h-16 w-auto text-accent-borgona" />
      <h1 className="mt-8 font-display text-3xl font-extrabold">
        Esta conexión no existe todavía
      </h1>
      <p className="mt-4 text-ink-soft">
        La página que buscas no está en este recorrido. Puede que el enlace
        haya cambiado o que el proyecto aún esté por venir.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 border border-rule px-6 py-3 font-display text-sm font-semibold uppercase tracking-[0.08em] transition-colors hover:border-accent-azul hover:text-accent-azul"
      >
        Volver al inicio
      </Link>
    </div>
  );
}
