export type StageKey = "sentir" | "conectar" | "transformar" | "proyectar";

export interface Stage {
  key: StageKey;
  label: string;
  href: string;
  /** CSS custom property carrying this stage's accent color. */
  colorVar: string;
  meaning: string;
}

export const stages: Stage[] = [
  {
    key: "sentir",
    label: "Sentir",
    href: "/sentir",
    colorVar: "var(--accent-verde)",
    meaning: "Sensación · Origen",
  },
  {
    key: "conectar",
    label: "Conectar",
    href: "/conectar",
    colorVar: "var(--accent-borgona)",
    meaning: "Relación · Vínculo",
  },
  {
    key: "transformar",
    label: "Transformar",
    href: "/transformar",
    colorVar: "var(--accent-azul)",
    meaning: "Proceso · Devenir",
  },
  {
    key: "proyectar",
    label: "Proyectar",
    href: "/proyectar",
    colorVar: "var(--ink)",
    meaning: "Dirección · Porvenir",
  },
];

export function getStage(key: StageKey): Stage {
  return stages.find((s) => s.key === key)!;
}
