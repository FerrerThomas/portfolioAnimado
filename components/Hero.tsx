"use client";

import { MOBILE_MEDIA, useIsMobile } from "@/hooks/useIsMobile";
import { useCallback, useEffect, useRef, useState } from "react";
import { getImageProps } from "next/image";
import { motion, useReducedMotion, type Variants } from "motion/react";
import TechText from "@/components/TechText";
import RedIcon from "@/components/RedIcon";
import { REDES } from "@/data/redes";

const VIDEO_SRC = "/intro.mp4";
const IMAGE_SRC = "/workspace.png";
// Versión vertical para celulares (por debajo de 768 px de ancho).
const VIDEO_SRC_MOBILE = "/introMovil.mp4";
const IMAGE_SRC_MOBILE = "/workspaceMovil.png";

/** Milisegundos desde que se abre la cortina hasta que aparece el saludo. */
const GREETING_DELAY_MS = 1000;
/**
 * Espera máxima con la cortina cerrada. Si el video no arrancó, se abre sobre
 * la imagen y el video entra con un fundido cuando termine de cargar.
 */
const LOAD_TIMEOUT_MS = 2000;

const GREETING = "Hola, soy Tomi";
const KEYWORDS = ["C#", ".NET", "Java", "SQL", "API REST"];
/** Etiquetas extra que solo se ven en celular (en PC la columna quedaría muy larga). */
const KEYWORDS_MOBILE = ["Node", "MVC"];
const ALL_KEYWORDS = [...KEYWORDS, ...KEYWORDS_MOBILE];

/** true en pantallas de celular (se lee en el cliente). */
// El canvas de TechText no entiende variables CSS: mismos valores que globals.css.
const INK = "#0d0d0d";
const ACCENT = "#f25c05";

const EASE_CURTAIN = [0.76, 0, 0.24, 1] as const;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/** Momento (s, desde que aparece el saludo) en que empiezan las palabras clave. */
const KEYWORDS_DELAY = 1.4;
const KEYWORD_STAGGER = 0.3;

const keywordList: Variants = {
  hidden: {},
  visible: { transition: { delayChildren: KEYWORDS_DELAY, staggerChildren: KEYWORD_STAGGER } },
};

const keywordItem: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04 } },
};

const keywordMarker: Variants = {
  hidden: { opacity: 0, x: -16 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE_OUT } },
};

// Cada letra aparece de golpe, una tras otra: efecto "tipeado".
const typedChar: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0 } },
};

const IMG_COMMON = { alt: "", fill: true, priority: true, quality: 95, sizes: "100vw" } as const;
const { props: desktopImg } = getImageProps({ ...IMG_COMMON, src: IMAGE_SRC });
const {
  props: { srcSet: mobileSrcSet },
} = getImageProps({ ...IMG_COMMON, src: IMAGE_SRC_MOBILE });
const mobileImg = { srcSet: mobileSrcSet };

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();
  const isMobile = useIsMobile();

  const [opened, setOpened] = useState(false); // cortina abierta
  const [showGreeting, setShowGreeting] = useState(false);
  const [videoOn, setVideoOn] = useState(false); // video reproduciéndose y visible
  const [videoLate, setVideoLate] = useState(false); // llegó con la cortina ya abierta → fundido
  const openedRef = useRef(false);
  const tryingRef = useRef(false);

  const open = useCallback(() => {
    openedRef.current = true;
    setOpened(true);
  }, []);

  // Sin video (reduced motion): imagen con el texto directamente.
  const skipVideo = useCallback(() => {
    open();
    setShowGreeting(true);
  }, [open]);

  // play() de entrada: algunos celulares ignoran preload="auto" y no cargan nada
  // hasta que se pide reproducir. La promesa se resuelve cuando arranca de verdad.
  const start = useCallback(() => {
    const video = videoRef.current;
    if (!video || tryingRef.current) return;
    tryingRef.current = true;
    video
      .play()
      .then(() => {
        setVideoLate(openedRef.current);
        setVideoOn(true);
        open();
      })
      .catch(() => {
        // Autoplay bloqueado (ahorro de batería, etc.): queda la imagen.
        // Se permite reintentar en el próximo canplay por si fue un aborto pasajero.
        tryingRef.current = false;
        open();
      });
  }, [open]);

  useEffect(() => {
    if (reduceMotion) {
      skipVideo();
      return;
    }
    if (videoRef.current) start();
    // Celulares con conexión lenta: no dejar la pantalla negra esperando.
    const timeout = setTimeout(open, LOAD_TIMEOUT_MS);
    return () => clearTimeout(timeout);
  }, [reduceMotion, skipVideo, start, open]);

  // El saludo entra a 1 s de abrirse la cortina.
  useEffect(() => {
    if (!opened || showGreeting) return;
    const t = setTimeout(() => setShowGreeting(true), GREETING_DELAY_MS);
    return () => clearTimeout(t);
  }, [opened, showGreeting]);

  return (
    <section id="inicio" className="relative h-dvh w-full overflow-hidden bg-white">
      {/* Capa base: imagen en alta calidad (queda debajo del video). */}
      {/* <picture>: el navegador descarga solo la versión que corresponde. */}
      <picture>
        <source media={MOBILE_MEDIA} srcSet={mobileImg.srcSet} />
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img
          {...desktopImg}
          alt="Tomi programando en su escritorio"
          className="absolute inset-0 h-full w-full object-cover object-[70%_center] max-md:object-center"
        />
      </picture>

      {/* Video en bucle. Si falla o tarda, queda la imagen y el video aparece cuando puede. */}
      {!reduceMotion && (
        <motion.video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden
          onCanPlay={start}
          onError={open}
          initial={{ opacity: 0 }}
          animate={{ opacity: videoOn ? 1 : 0 }}
          transition={{ duration: videoLate ? 1.2 : 0, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[70%_center] max-md:object-center"
        >
          <source src={VIDEO_SRC_MOBILE} media={MOBILE_MEDIA} type="video/mp4" />
          <source src={VIDEO_SRC} type="video/mp4" />
        </motion.video>
      )}

      {/* Nombre grande arriba, ocupando el ancho libre. */}
      {/* Se monta al mostrar el saludo, así su intro arranca a 1 s. */}
      {/* En celular: ancho completo y más bajo, en la zona vacía de arriba del video vertical. */}
      <h1 className="absolute left-0 top-[6vh] z-10 h-[30vh] w-[78vw] font-semibold max-md:top-[5vh] max-md:h-[13vh] max-md:w-full">
        {showGreeting ? (
          <TechText
            text={GREETING}
            fontWeight={600}
            fontSize={220}
            align={isMobile ? "center" : "left"}
            color={INK}
            accentColor={ACCENT}
            highlight="Tomi"
            highlightColor={ACCENT}
            reveal="letter"
            dashLength={4}
            dashGap={2}
            specks={15}
            intro="metrics"
            introDuration={2}
            clickKick
            guides={false}
          />
        ) : (
          <span className="sr-only">{GREETING}</span>
        )}
      </h1>

      {/* Palabras clave a la izquierda, "tipeadas" una tras otra. */}
      <motion.ul
        variants={keywordList}
        initial="hidden"
        animate={showGreeting ? "visible" : "hidden"}
        aria-label="Tecnologías"
        className="absolute left-[3.9vw] top-[38vh] z-10 flex flex-col gap-[1.6vh] font-mono text-[clamp(1.25rem,2.4vw,2.5rem)] font-medium text-neutral-900 max-md:left-[5vw] max-md:right-[5vw] max-md:top-[19vh] max-md:flex-row max-md:flex-wrap max-md:justify-center max-md:gap-x-5 max-md:gap-y-2 max-md:text-lg"
      >
        {ALL_KEYWORDS.map((kw, i) => (
          <motion.li
            key={kw}
            variants={keywordItem}
            className={`flex items-center gap-3 max-md:gap-2 ${KEYWORDS_MOBILE.includes(kw) ? "md:hidden" : ""}`}
          >
            <motion.span variants={keywordMarker} aria-hidden className="text-accent">
              ›
            </motion.span>
            {/* Flotado suave y continuo (CSS), desfasado por palabra. */}
            <span
              className={`inline-block ${showGreeting ? "animate-float" : ""}`}
              style={{ animationDelay: `${KEYWORDS_DELAY + KEYWORDS.length * KEYWORD_STAGGER + i * 0.45}s` }}
            >
              <span className="sr-only">{kw}</span>
              {[...kw].map((ch, ci) => (
                <motion.span key={ci} variants={typedChar} aria-hidden className="whitespace-pre">
                  {ch}
                </motion.span>
              ))}
            </span>
          </motion.li>
        ))}
      </motion.ul>

      {/* Redes, abajo a la izquierda: entran después de las palabras clave. */}
      <motion.ul
        initial="hidden"
        animate={showGreeting ? "visible" : "hidden"}
        variants={{
          hidden: {},
          visible: {
            transition: {
              delayChildren: KEYWORDS_DELAY + ALL_KEYWORDS.length * KEYWORD_STAGGER + 0.3,
              staggerChildren: 0.12,
            },
          },
        }}
        aria-label="Redes"
        className="absolute bottom-[5vh] left-[3.9vw] z-10 flex items-center gap-3 max-md:bottom-[4vh] max-md:left-0 max-md:right-0 max-md:justify-center"
      >
        {REDES.map((r) => (
          <motion.li
            key={r.label}
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT } },
            }}
          >
            <a
              href={r.href}
              target={r.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              aria-label={r.label}
              title={r.label}
              className="flex size-11 items-center justify-center bg-ink text-paper transition-colors hover:bg-accent"
              style={{ clipPath: "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))" }}
            >
              <RedIcon name={r.icon} />
            </a>
          </motion.li>
        ))}
      </motion.ul>

      {/* Cortina negra: dos mitades que se abren hacia los lados. */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-50 flex">
        {(["-100%", "100%"] as const).map((x) => (
          <motion.div
            key={x}
            className="h-full w-1/2 bg-neutral-950"
            initial={{ x: 0 }}
            animate={{ x: opened ? x : 0 }}
            transition={{ duration: reduceMotion ? 0 : 1.4, ease: EASE_CURTAIN }}
          />
        ))}
        {/* Indicador de carga mientras el video se prepara. */}
        <motion.span
          className="absolute left-1/2 top-1/2 h-px w-16 -translate-x-1/2 bg-white/60"
          initial={{ opacity: 0 }}
          animate={opened ? { opacity: 0 } : { opacity: [0.2, 1, 0.2] }}
          transition={opened ? { duration: 0.2 } : { duration: 1.4, repeat: Infinity }}
        />
      </div>
    </section>
  );
}
