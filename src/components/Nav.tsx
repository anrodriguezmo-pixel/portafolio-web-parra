"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Symbol from "./Symbol";
import ThemeToggle from "./ThemeToggle";
import { stages } from "@/lib/stages";

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-rule/70 bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <Symbol className="h-7 w-auto text-accent-azul" />
          <span className="font-display text-[15px] font-bold tracking-tight">
            Bel·venir
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {stages.map((stage) => {
            const active = pathname === stage.href || pathname.startsWith(stage.href + "/");
            return (
              <Link
                key={stage.key}
                href={stage.href}
                className="relative px-4 py-2 font-display text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-soft transition-colors hover:text-ink"
                style={active ? { color: stage.colorVar } : undefined}
              >
                {stage.label}
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-x-4 -bottom-[1px] h-[2px]"
                    style={{ background: stage.colorVar }}
                  />
                )}
              </Link>
            );
          })}
          <div className="ml-3 pl-3 border-l border-rule">
            <ThemeToggle />
          </div>
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              {open ? <path d="M5 5l14 14M19 5 5 19" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-rule/70 md:hidden"
          >
            <ul className="flex flex-col px-5 py-2">
              {stages.map((stage) => (
                <li key={stage.key}>
                  <Link
                    href={stage.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 font-display text-base font-semibold"
                    style={{ color: stage.colorVar }}
                  >
                    {stage.label}
                    <span className="ml-2 font-body text-xs font-normal normal-case text-ink-soft">
                      {stage.meaning}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
