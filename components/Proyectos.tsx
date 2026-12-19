"use client";

import { useRef, useState } from "react";
import { getImageProps } from "next/image";
import { AnimatePresence, motion, type Variants } from "motion/react";
import ParticlesBg from "@/components/ParticlesBg";
import CardSwap,{ type CardSwapHandle, type CardSwapItem } from "@/components/CardSwap";
import { PROYECTOS } from "@/data/proyectos";
import { useIsMobile } from "@/hooks/useIsMobile";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const chamfer = (px: number) =>
  `polygon(0 0, calc(100% - ${px}px) 0, 100% ${px}px, 100% 100%, ${px}px 100%, 0 calc(100% - ${px}px))`;

const reveal: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
};

/** Sube hasta el inicio (sección 1). */
function scrollToTop() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
}

/** Ítems del mazo tal como los usa CardSwap por defecto (título + imagen). */
const ITEMS: CardSwapItem[] = PROYECTOS.map((p) => ({ title: p.title, image: optimized(p.image), alt: p.alt }));

/** Las capturas PNG pasan por el optimizador de Next (más livianas); los SVG van tal cual. */
function optimized(src: string) {
  if (src.endsWith(".svg")) return src;
  return getImageProps({ src, alt: "", width: 960, height: 600, quality: 75 }).props.src;
}

/**
 * Sección de proyectos (una vista): mazo de tarjetas (CardSwap) a la derecha
 * y la info del proyecto del frente a la izquierda, con los enlaces
 * al repositorio y a la web.
 */
export default function Proyectos() {
  const [active, setActive] = useState(0);
  const swapRef = useRef<CardSwapHandle>(null);
  // En móvil el arrastre compite con el scroll de la página: solo tap.
  const isMobile = useIsMobile();

  const current = PROYECTOS[active];

  return (
    <section
      id="proyectos"
      aria-labelledby="proyectos-title"
      className="relative isolate flex h-dvh flex-col overflow-hidden bg-paper px-[5vw] pb-[3vh] pt-[3.5vh] text-ink sm:px-[6vw] sm:pb-[5vh] sm:pt-[6vh]"
    >
      <ParticlesBg />
      <div className="grid min-h-0 w-full flex-1 grid-rows-[auto_minmax(0,1fr)_auto_auto_minmax(0,1fr)] gap-2 md:mx-auto md:max-w-[70rem] md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:grid-rows-[auto_1fr] md:gap-x-[3vw]">
        {/* Encabezado */}
        <motion.header
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.6 }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="md:col-span-2"
        >
          <motion.h2
            id="proyectos-title"
            variants={reveal}
            className="text-[clamp(1.9rem,4vw,3.5rem)] font-semibold leading-none tracking-tight"
          >
            Proyectos<span className="text-accent">.</span>
          </motion.h2>
        </motion.header>

        {/* Info del proyecto del frente */}
        <div className="order-3 flex min-w-0 flex-col justify-center max-md:row-start-4 max-md:-mt-5 md:order-none">
          <div className="flex items-center gap-3 font-mono text-xs tabular-nums text-neutral-400">
            <span className="text-accent">{String(active + 1).padStart(2, "0")}</span>
            <span className="h-px w-8 bg-neutral-300" />
            <span>{String(PROYECTOS.length).padStart(2, "0")}</span>
            <button
              type="button"
              onClick={() => swapRef.current?.next()}
              aria-label="Siguiente proyecto"
              className="ml-1 flex size-7 items-center justify-center border border-neutral-300 text-neutral-500 transition-colors hover:border-accent hover:text-accent"
            >
              ↓
            </button>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: EASE_OUT }}
              className="mt-2 sm:mt-4"
            >
              <p className="font-mono text-xs uppercase tracking-widest text-accent">{current.subtitle}</p>
              <h3 className="mt-1 text-xl font-semibold leading-tight sm:mt-2 sm:text-[clamp(1.5rem,2.6vw,2.25rem)]">
                {current.title}
              </h3>
              <p className="mt-2 line-clamp-2 max-w-md text-sm leading-relaxed text-neutral-500 sm:mt-3 sm:line-clamp-3">
                {current.description}
              </p>
              <ul className="mt-3 hidden flex-wrap gap-1.5 sm:flex">
                {current.stack.slice(0, 4).map((s) => (
                  <li key={s} className="bg-neutral-100 px-2 py-0.5 font-mono text-[11px] text-neutral-600">
                    {s}
                  </li>
                ))}
              </ul>

              {/* Enlaces */}
              <div className="mt-3 flex flex-wrap items-center gap-2 sm:mt-6">
                {current.repo && (
                  <a
                    href={current.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-2 bg-ink px-5 py-3 font-mono text-xs uppercase tracking-widest text-paper transition-colors hover:bg-accent"
                    style={{ clipPath: chamfer(8) }}
                  >
                    Ver repositorio
                    <span aria-hidden className="text-accent-bright transition-colors group-hover:text-paper">
                      ↗
                    </span>
                  </a>
                )}
                {current.demo && (
                  <a
                    href={current.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 bg-accent px-5 py-3 font-mono text-xs uppercase tracking-widest text-paper transition-colors hover:bg-ink"
                    style={{ clipPath: chamfer(8) }}
                  >
                    Ver web
                    <span aria-hidden>↗</span>
                  </a>
                )}
                {!current.repo && !current.demo && current.note && (
                  <p className="font-mono text-xs text-neutral-400">{current.note}</p>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mazo de tarjetas */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          // En celular el mazo toma solo la altura de las tarjetas y queda pegado al texto.
          // Solo en celular: las tarjetas suben un 10% de su alto sin mover el texto.
          className="relative min-h-0 max-md:-translate-y-[10%] max-md:row-start-3 max-md:aspect-[726/616] max-md:w-full"
        >
          <CardSwap
            ref={swapRef}
            items={ITEMS}
            delay={4000}
            cardDistance={120}
            verticalDistance={82}
            depth={110}
            skewAmount={11}
            speed={1.2}
            bounce={0.4}
            parallax={0.4}
            hoverSpread={0}
            dim={0.45}
            draggable={!isMobile}
            onChange={setActive}
          />
        </motion.div>
      </div>

      {/* Volver al inicio */}
      <motion.button
        type="button"
        onClick={scrollToTop}
        aria-label="Volver arriba"
        title="Volver arriba"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 1 }}
        transition={{ duration: 0.5, delay: 0.6, ease: EASE_OUT }}
        className="group absolute bottom-[3vh] left-1/2 z-10 -ml-6 flex size-12 items-center justify-center bg-ink text-accent-bright transition-colors hover:bg-accent hover:text-paper"
        style={{ clipPath: chamfer(10) }}
      >
        <span aria-hidden className="animate-float text-xl leading-none">
          ↑
        </span>
      </motion.button>
    </section>
  );
}
