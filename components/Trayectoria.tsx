"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  type Variants,
} from "motion/react";
import ParticlesBg from "@/components/ParticlesBg";
import TrueFocus from "@/components/TrueFocus";
import { ESTUDIOS, EXPERIENCIA, type Entry, type Study } from "@/data/trayectoria";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/** Scroll (en vh) que "consume" cada experiencia antes de pasar a la siguiente. */
const STEP_VH = 40;

// Esquinas recortadas en diagonal, estilo Asiimov.
const chamfer = (px: number) =>
  `polygon(0 0, calc(100% - ${px}px) 0, 100% ${px}px, 100% 100%, ${px}px 100%, 0 calc(100% - ${px}px))`;

const reveal: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
};

/**
 * Sección fijada (ocupa una sola vista):
 * - arriba, la experiencia: línea de tiempo vertical con el año de cada punto;
 *   al hacer scroll avanza el punto activo y a la derecha cambia su tarjeta;
 * - abajo, mini tarjetas de estudios y cursos, con un botón para ver el certificado.
 */
export default function Trayectoria() {
  const sectionRef = useRef<HTMLElement>(null);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);
  const [started, setStarted] = useState(false);
  const [viewing, setViewing] = useState<Study | null>(null);
  const closeViewer = useCallback(() => setViewing(null), []);
  const studiesRef = useRef<HTMLUListElement>(null);
  useAutoScroll(studiesRef);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = Math.min(EXPERIENCIA.length - 1, Math.max(0, Math.floor(v * EXPERIENCIA.length)));
    setStarted(v > 0.01);
    if (next === activeRef.current) return;
    setDir(next > activeRef.current ? 1 : -1);
    activeRef.current = next;
    setActive(next);
  });

  // Click en un punto: desplaza el scroll hasta su tramo.
  const goTo = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const scrollable = section.offsetHeight - window.innerHeight;
    const top = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((index + 0.5) / EXPERIENCIA.length) * scrollable, behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="trayectoria"
      aria-labelledby="trayectoria-title"
      className="relative bg-paper text-ink"
      style={{ height: `calc(100dvh + ${EXPERIENCIA.length * STEP_VH}vh)` }}
    >
      <div className="sticky top-0 isolate flex h-dvh flex-col overflow-hidden px-[5vw] pb-[2.5vh] pt-[3.5vh] sm:px-[6vw] sm:pb-[4vh] sm:pt-[6vh]">
        <ParticlesBg />

        {/* Encabezado */}
        <motion.header
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.6 }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="flex w-full items-end justify-between gap-6 md:mx-auto md:max-w-[70rem]"
        >
          <motion.div variants={reveal}>
            <h2 id="trayectoria-title" className="sr-only">
              Experiencia y Estudios
            </h2>
            <div
              aria-hidden
              className="py-2.5 pl-2.5 text-[clamp(1.9rem,4vw,3.5rem)] font-semibold leading-none tracking-tight"
            >
              <TrueFocus
                sentence="Experiencia|y Estudios"
                separator="|"
                manualMode={false}
                focusStyle="brackets"
                easing="smooth"
                order="sequential"
                blurAmount={5}
                focusScale={1}
                unfocusedOpacity={1}
                borderColor="#f25c05"
                cornerSize={16}
                borderWidth={3}
                animationDuration={0.5}
                pauseBetweenAnimations={1}
              />
            </div>
          </motion.div>

          <motion.p
            aria-hidden
            animate={{ opacity: started ? 0 : 1 }}
            className="hidden items-center gap-3 font-mono text-xs tracking-widest text-neutral-500 sm:flex"
          >
            SCROLL
            <motion.span
              className="inline-block text-accent"
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            >
              ↓
            </motion.span>
          </motion.p>
        </motion.header>

        {/* ── Arriba: experiencia ── */}
        <div className="my-auto grid h-[54vh] min-h-0 w-full grid-cols-[auto_1fr] items-stretch gap-3 sm:my-0 sm:mt-[3vh] sm:h-auto sm:flex-1 sm:items-center sm:gap-[4vw] md:mx-auto md:max-w-[70rem] md:grid-cols-[minmax(15rem,19rem)_1fr]">
          <motion.ol
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
            aria-label="Línea de tiempo de experiencia"
            className="flex h-full flex-col sm:block sm:h-auto"
          >
            <motion.li
              variants={reveal}
              className="mb-2 hidden font-mono text-[11px] uppercase tracking-widest text-neutral-500 sm:block"
            >
              Experiencia
            </motion.li>
            {EXPERIENCIA.map((entry, i) => (
              <TimelineRow
                key={entry.title + entry.org}
                entry={entry}
                index={i}
                active={active}
                isLast={i === EXPERIENCIA.length - 1}
                onSelect={goTo}
              />
            ))}
          </motion.ol>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.2 }}
            className="relative flex h-full min-h-0 items-stretch sm:items-center"
          >
            <AnimatePresence mode="wait" custom={dir} initial={false}>
              <EntryCard key={active} entry={EXPERIENCIA[active]} index={active} dir={dir} />
            </AnimatePresence>
          </motion.div>
        </div>

        {/* ── Abajo: estudios y cursos ── */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={{ visible: { transition: { staggerChildren: 0.07, delayChildren: 0.3 } } }}
          className="mt-[2vh] w-full shrink-0 sm:mt-[3vh] md:mx-auto md:max-w-[70rem]"
        >
          <motion.p
            variants={reveal}
            className="mb-2 flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-neutral-500"
          >
            Estudios y certificados
            <span aria-hidden className="h-px flex-1 bg-neutral-200" />
          </motion.p>
          <ul
            ref={studiesRef}
            className="-mx-[5vw] flex gap-2.5 overflow-x-auto px-[5vw] pb-1 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-5 sm:gap-3 sm:overflow-visible sm:px-0 sm:pb-0"
          >
            {ESTUDIOS.map((study) => (
              <StudyCard key={study.title} study={study} onView={setViewing} />
            ))}
          </ul>
        </motion.div>
      </div>

      <CertViewer study={viewing} onClose={closeViewer} />
    </section>
  );
}

/* ───────────────────────── Línea de tiempo ───────────────────────── */

function TimelineRow({
  entry,
  index,
  active,
  isLast,
  onSelect,
}: {
  entry: Entry;
  index: number;
  active: number;
  isLast: boolean;
  onSelect: (index: number) => void;
}) {
  const isActive = index === active;
  const visited = index < active;

  return (
    <motion.li
      variants={reveal}
      className="relative grid min-h-7 flex-1 grid-cols-[2.25rem_1rem] items-center gap-1.5 sm:h-[clamp(2rem,5.2vh,2.75rem)] sm:flex-none sm:grid-cols-[3rem_1rem_1fr] sm:gap-3"
    >
      {/* Tramo de línea hasta el siguiente punto: se pinta al pasarlo. */}
      {!isLast && (
        <span
          aria-hidden
          className="absolute left-[calc(2.25rem+0.375rem+0.5rem-0.5px)] top-1/2 h-full w-px bg-neutral-200 sm:left-[calc(3rem+0.75rem+0.5rem-0.5px)]"
        >
          <span
            className="absolute inset-0 origin-top bg-accent transition-transform duration-500"
            style={{ transform: `scaleY(${visited ? 1 : 0})` }}
          />
        </span>
      )}
      <button
        type="button"
        onClick={() => onSelect(index)}
        aria-current={isActive ? "step" : undefined}
        aria-label={`${entry.year} — ${entry.title}`}
        className="absolute inset-0 z-20 cursor-pointer"
      />
      <span
        className={`text-right font-mono text-xs tabular-nums transition-colors duration-300 sm:text-sm ${
          isActive ? "font-semibold text-accent" : visited ? "text-ink" : "text-neutral-400"
        }`}
      >
        {entry.year}
      </span>
      <span className="relative z-10 mx-auto flex size-4 items-center justify-center">
        <span
          className={`block rounded-full transition-all duration-300 ${
            isActive
              ? "size-3.5 bg-accent ring-4 ring-accent/20"
              : visited
                ? "size-2.5 bg-accent"
                : "size-2.5 bg-neutral-300"
          }`}
        />
      </span>
      <span
        className={`hidden truncate text-sm transition-colors duration-300 sm:block ${
          isActive ? "font-medium text-ink" : "text-neutral-400"
        }`}
      >
        {entry.title}
      </span>
    </motion.li>
  );
}

/* ───────────────────────── Tarjeta de experiencia ───────────────────────── */

const card: Variants = {
  enter: (dir: number) => ({ opacity: 0, x: 60, y: dir * 24 }),
  center: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: { duration: 0.55, ease: EASE_OUT, staggerChildren: 0.06, delayChildren: 0.1 },
  },
  exit: (dir: number) => ({ opacity: 0, x: -30, y: dir * -24, transition: { duration: 0.25 } }),
};

const cardLine: Variants = {
  enter: { opacity: 0, y: 12 },
  center: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_OUT } },
};

function EntryCard({ entry, index, dir }: { entry: Entry; index: number; dir: number }) {
  return (
    <motion.article
      custom={dir}
      variants={card}
      initial="enter"
      animate="center"
      exit="exit"
      aria-live="polite"
      className="relative flex h-full max-h-full w-full flex-col gap-3 overflow-hidden bg-ink p-4 text-paper sm:h-auto sm:gap-4 sm:p-[clamp(1.25rem,2.6vw,2.25rem)]"
      style={{ clipPath: chamfer(26) }}
    >
      {/* Año grande de fondo */}
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-6 -right-2 select-none font-mono text-[clamp(5rem,11vw,9rem)] font-bold leading-none text-neutral-900"
      >
        {entry.year}
      </span>
      {/* Marca naranja en la esquina recortada */}
      <span
        aria-hidden
        className="absolute right-0 top-0 size-[26px] bg-accent-bright"
        style={{ clipPath: "polygon(0 0, 100% 100%, 100% 0)" }}
      />

      <motion.div variants={cardLine} className="relative flex flex-wrap items-center gap-3 font-mono text-xs">
        <span className="border border-accent-bright/50 px-2 py-0.5 uppercase tracking-widest text-accent-bright">
          {entry.kind}
        </span>
        <span className="text-neutral-400">{entry.date}</span>
        <span className="ml-auto hidden text-neutral-600 sm:inline">
          {String(index + 1).padStart(2, "0")} / {String(EXPERIENCIA.length).padStart(2, "0")}
        </span>
      </motion.div>

      <motion.div variants={cardLine} className="relative">
        <h3 className="text-lg font-semibold leading-tight sm:text-[clamp(1.35rem,2.2vw,1.85rem)]">
          {entry.title}
        </h3>
        <p className="mt-1.5 text-sm text-neutral-400">{entry.org}</p>
      </motion.div>

      {entry.points && (
        <ul className="relative flex flex-col gap-2 text-[13px] leading-snug text-neutral-300 sm:text-sm sm:leading-relaxed">
          {entry.points.map((p) => (
            <motion.li key={p} variants={cardLine} className="flex gap-2.5">
              <span aria-hidden className="text-accent-bright">›</span>
              <span>{p}</span>
            </motion.li>
          ))}
        </ul>
      )}

      {(entry.stack || entry.link) && (
        <motion.div variants={cardLine} className="relative mt-auto flex flex-wrap items-center gap-1.5 pt-1">
          {entry.stack?.map((s) => (
            <span key={s} className="bg-neutral-800 px-2 py-0.5 font-mono text-[11px] text-neutral-300">
              {s}
            </span>
          ))}
          {entry.link && (
            <a
              href={entry.link.href}
              target="_blank"
              rel="noreferrer"
              className="ml-auto font-mono text-xs text-accent-bright underline-offset-4 hover:underline"
            >
              {entry.link.label} ↗
            </a>
          )}
        </motion.div>
      )}
    </motion.article>
  );
}

/* ───────────────────────── Mini tarjetas de estudios ───────────────────────── */

const isLocal = (path: string) => path.startsWith("/");
const inProgress = (status: string) => /en curso/i.test(status);

function EyeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4" aria-hidden>
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

/** Velocidad del desplazamiento automático de los estudios en celular (px/s). */
const AUTO_SCROLL_PX_S = 14;
/** Tras tocar la fila, espera este tiempo antes de seguir moviéndose sola (ms). */
const AUTO_SCROLL_RESUME_MS = 2500;

/**
 * En celular, la fila horizontal se desliza sola muy despacio, de ida y vuelta.
 * Se pausa mientras el usuario la toca y solo corre cuando la fila está en pantalla.
 */
function useAutoScroll(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mobile = window.matchMedia("(max-width: 639px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    let raf = 0;
    let last = 0;
    let pos = el.scrollLeft;
    let dir = 1;
    let pausedUntil = 0;
    let visible = false;

    const tick = (t: number) => {
      raf = requestAnimationFrame(tick);
      const dt = last ? Math.min(0.05, (t - last) / 1000) : 0;
      last = t;
      const max = el.scrollWidth - el.clientWidth;
      if (!visible || !mobile.matches || reduce.matches || max <= 0 || t < pausedUntil) return;
      // Si el usuario la movió a mano, seguir desde ahí.
      if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft;
      pos += dir * AUTO_SCROLL_PX_S * dt;
      if (pos >= max) {
        pos = max;
        dir = -1;
        pausedUntil = t + 1200; // pequeña pausa en los extremos
      } else if (pos <= 0) {
        pos = 0;
        dir = 1;
        pausedUntil = t + 1200;
      }
      el.scrollLeft = pos;
    };

    const pause = () => {
      pausedUntil = Infinity;
    };
    const resume = () => {
      pausedUntil = performance.now() + AUTO_SCROLL_RESUME_MS;
      pos = el.scrollLeft;
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(el);
    el.addEventListener("pointerdown", pause);
    el.addEventListener("touchstart", pause, { passive: true });
    el.addEventListener("pointerup", resume);
    el.addEventListener("touchend", resume);
    el.addEventListener("touchcancel", resume);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointerdown", pause);
      el.removeEventListener("touchstart", pause);
      el.removeEventListener("pointerup", resume);
      el.removeEventListener("touchend", resume);
      el.removeEventListener("touchcancel", resume);
    };
  }, [ref]);
}

function StudyCard({ study, onView }: { study: Study; onView: (s: Study) => void }) {
  const eyeClass =
    "absolute bottom-2.5 right-2.5 z-10 flex size-8 items-center justify-center bg-accent-bright text-ink transition-transform duration-200 hover:scale-110 focus-visible:scale-110";

  return (
    <motion.li
      variants={reveal}
      whileHover={{ y: -4 }}
      className="relative flex h-[clamp(6.5rem,13vh,7.5rem)] w-[62vw] shrink-0 snap-start flex-col bg-ink p-3.5 pr-12 text-paper sm:w-auto"
      style={{ clipPath: chamfer(14) }}
    >
      <span
        aria-hidden
        className="absolute right-0 top-0 size-[14px] bg-accent-bright"
        style={{ clipPath: "polygon(0 0, 100% 100%, 100% 0)" }}
      />
      <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-neutral-400">
        {inProgress(study.status) && (
          <motion.span
            aria-hidden
            className="size-1.5 rounded-full bg-accent-bright"
            animate={{ opacity: [1, 0.25, 1] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
        )}
        {study.status}
      </span>
      <h4 className="mt-auto text-[15px] font-semibold leading-tight">{study.title}</h4>
      <p className="mt-0.5 truncate text-xs text-neutral-400">{study.org}</p>

      {study.cert &&
        (isLocal(study.cert) ? (
          <button
            type="button"
            onClick={() => onView(study)}
            aria-label={`Ver certificado de ${study.title}`}
            title="Ver certificado"
            className={eyeClass}
          >
            <EyeIcon />
          </button>
        ) : (
          <a
            href={study.cert}
            target="_blank"
            rel="noreferrer"
            aria-label={`Ver certificado de ${study.title} (se abre en una pestaña nueva)`}
            title="Ver certificado"
            className={eyeClass}
          >
            <EyeIcon />
          </a>
        ))}
    </motion.li>
  );
}

/* ───────────────────────── Visor de certificados ───────────────────────── */

function CertViewer({ study, onClose }: { study: Study | null; onClose: () => void }) {
  const open = !!study?.cert;

  // Cerrar con Esc y bloquear el scroll de la página mientras está abierto.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const isPdf = study?.cert?.toLowerCase().endsWith(".pdf");

  return (
    <AnimatePresence>
      {open && study && (
        <motion.div
          key="viewer"
          role="dialog"
          aria-modal="true"
          aria-label={`Certificado: ${study.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/80 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[min(85vh,52rem)] w-[min(92vw,64rem)] flex-col bg-ink text-paper"
            style={{ clipPath: chamfer(22) }}
          >
            <div className="flex items-center gap-3 border-b border-neutral-800 px-5 py-3">
              <span className="font-mono text-[11px] uppercase tracking-widest text-accent-bright">Certificado</span>
              <span className="truncate text-sm font-medium">
                {study.title} · {study.org}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar"
                className="ml-auto flex size-8 items-center justify-center text-neutral-400 transition-colors hover:text-accent-bright"
              >
                ✕
              </button>
            </div>
            <div className="min-h-0 flex-1 bg-neutral-900">
              {isPdf ? (
                <iframe src={study.cert} title={`Certificado de ${study.title}`} className="size-full" />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={study.cert} alt={`Certificado de ${study.title}`} className="size-full object-contain" />
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
