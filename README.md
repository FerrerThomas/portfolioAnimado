# Portfolio animado — Tomás Ferrer

Portfolio personal con estética negro, blanco y naranja (inspirada en la skin Asiimov).

## Stack

- [Next.js 16](https://nextjs.org) (App Router) + React 19 + TypeScript
- Tailwind CSS 4
- [Motion](https://motion.dev) para animaciones
- Componentes de [React Bits](https://reactbits.dev): TechText, Particles, TrueFocus, CardSwap

## Secciones

1. **Inicio**: telón con video en loop, saludo animado, tecnologías y redes.
2. **Experiencia y Estudios**: línea de tiempo y certificados.
3. **Proyectos**: mazo de tarjetas con descripción, stack y links a repo y web.

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de producción
npm run typecheck  # chequeo de tipos
```

Requiere Node 20.9 o superior.

## Contenido

- Proyectos: `data/proyectos.ts` (imágenes en `public/proyectos/`)
- Experiencia y estudios: `data/trayectoria.ts` (certificados en `public/Certificados/`)
- Redes: `data/redes.ts`

## Deploy

Pensado para [Vercel](https://vercel.com): importar el repositorio y desplegar sin configuración extra.
