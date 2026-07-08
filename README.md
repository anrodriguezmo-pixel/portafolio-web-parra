# Belvenir — Sentido Conectivo

Sitio de portafolio de diseño industrial construido con Next.js (App
Router), TypeScript, Tailwind CSS v4 y Framer Motion, siguiendo la
identidad visual del Brandbook de Belvenir.

La navegación está organizada según los cuatro tiempos metodológicos de la
marca — **Sentir · Conectar · Transformar · Proyectar** — y los cinco
casos de estudio (Atlas, Casa Sendero, Abonita, Pueblo Bienestar, Jaboque
Vivo) viven bajo `/transformar`, con contenido tomado directamente de las
fichas técnicas originales.

## Desarrollo

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Estructura

- `src/app` — rutas (App Router): portada, las cuatro páginas de
  movimiento y la plantilla de caso de estudio en `transformar/[slug]`.
- `src/components` — símbolo de marca, navegación, tarjetas de proyecto,
  utilidades de animación.
- `src/lib/projects.ts` — contenido de los cinco casos de estudio.
- `public/images` — imágenes de proyecto extraídas de las fichas técnicas.

## Pendientes conocidos

- Bogotana Records no tiene ficha técnica disponible; se excluyó del
  portafolio hasta contar con esa información.
- El correo de contacto (`hola@belvenir.co`) es un placeholder — hay que
  reemplazarlo por el real en `src/components/Footer.tsx` y
  `src/app/proyectar/page.tsx`.
