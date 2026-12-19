"use client";

import Particles from "@/components/Particles";

/**
 * Fondo de partículas compartido por las secciones (naranjas y grises).
 * El contenedor padre necesita `relative isolate` para que quede detrás del contenido.
 */
export default function ParticlesBg() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <Particles
        // Cada partícula toma un color al azar de la lista: 3 naranjas y 1 gris = 75% naranja.
        particleColors={["#f25c05", "#ff7a1a", "#f97316", "#9ca3af"]}
        particleCount={420}
        particleSpread={10}
        speed={0.1}
        particleBaseSize={120}
        glow={0.9}
        twinkle={0.7}
        moveParticlesOnHover={false}
        hoverEffect="parallax"
        shape="sparkle"
        cameraDistance={25}
      />
    </div>
  );
}
