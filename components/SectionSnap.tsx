"use client";

import { useEffect } from "react";
import { animate } from "motion/react";

const EASE = [0.65, 0, 0.35, 1] as const;
/** Duración del salto entre vistas (segundos). */
const DURATION = 0.9;
/** Tras el salto, ignora la inercia del trackpad durante este tiempo (ms). */
const COOLDOWN_MS = 450;
/** Distancia mínima de deslizamiento en pantallas táctiles (px). */
const SWIPE_PX = 24;
/** Tolerancia de posición (px). */
const EPS = 2;

/**
 * Saltos entre secciones. Cada par `[desde, hasta]` son ids de secciones contiguas:
 * - al final de `desde`, un poco de scroll hacia abajo lleva directo al inicio de `hasta`;
 * - al inicio de `hasta`, un poco de scroll hacia arriba vuelve al final de `desde`.
 * Dentro de una sección (ej. la parte fija de Experiencia) el scroll es normal.
 * Funciona con rueda/trackpad, gestos táctiles y teclado.
 */
export default function SectionSnap({ pairs }: { pairs: [string, string][] }) {
  const key = pairs.map((p) => p.join(">")).join("|");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let busyUntil = 0;
    let animating = false;
    let touchStart: number | null = null;

    const docTop = (el: Element) => el.getBoundingClientRect().top + window.scrollY;

    /** Rangos [a, b]: a = final de la sección `desde`, b = inicio de `hasta`. */
    const ranges = () =>
      pairs.flatMap(([from, to]) => {
        const f = document.getElementById(from);
        const t = document.getElementById(to);
        if (!f || !t) return [];
        const a = Math.max(0, Math.round(docTop(f) + f.offsetHeight - window.innerHeight));
        const b = Math.round(docTop(t));
        return b > a ? [{ a, b }] : [];
      });

    const busy = () => animating || performance.now() < busyUntil;
    const inSnapZone = () => {
      const y = window.scrollY;
      return ranges().some(({ a, b }) => y >= a - EPS && y <= b + EPS);
    };

    const go = (y: number) => {
      if (reduce) {
        window.scrollTo(0, y);
        busyUntil = performance.now() + COOLDOWN_MS;
        return;
      }
      animating = true;
      animate(window.scrollY, y, {
        duration: DURATION,
        ease: EASE,
        onUpdate: (v) => window.scrollTo(0, v),
        onComplete: () => {
          animating = false;
          busyUntil = performance.now() + COOLDOWN_MS;
        },
      });
    };

    /** Devuelve true si el gesto se usó para saltar de vista. */
    const handle = (dir: 1 | -1) => {
      const y = window.scrollY;
      for (const { a, b } of ranges()) {
        if (dir === 1 && y >= a - EPS && y < b - EPS) {
          go(b);
          return true;
        }
        if (dir === -1 && y > a + EPS && y <= b + EPS) {
          go(a);
          return true;
        }
      }
      return false;
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return; // zoom con Ctrl + rueda
      if (busy()) {
        if (inSnapZone()) e.preventDefault();
        return;
      }
      if (Math.abs(e.deltaY) < 4) return;
      if (handle(e.deltaY > 0 ? 1 : -1)) e.preventDefault();
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStart = e.touches[0]?.clientY ?? null;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (busy()) {
        if (inSnapZone()) e.preventDefault();
        return;
      }
      if (touchStart === null) return;
      const dy = touchStart - (e.touches[0]?.clientY ?? touchStart);
      if (Math.abs(dy) < SWIPE_PX) return;
      if (handle(dy > 0 ? 1 : -1)) {
        e.preventDefault();
        touchStart = null;
      }
    };

    const onKey = (e: KeyboardEvent) => {
      // No interferir al escribir en campos de texto ni con las flechas de un carrusel enfocado.
      const el = e.target instanceof Element ? e.target : null;
      if (el?.closest("input, textarea, select, [contenteditable='true'], [aria-roledescription='carousel']")) return;
      const down = ["ArrowDown", "PageDown"].includes(e.key) || (e.key === " " && !e.shiftKey);
      const up = ["ArrowUp", "PageUp"].includes(e.key) || (e.key === " " && e.shiftKey);
      if (!down && !up) return;
      if (busy()) {
        if (inSnapZone()) e.preventDefault();
        return;
      }
      if (handle(down ? 1 : -1)) e.preventDefault();
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return null;
}
