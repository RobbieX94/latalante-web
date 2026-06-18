# L'ATALANTE — Sitio de marca

Sitio de lanzamiento de **L'Atalante**, sombrerería de autor hecha a mano en España.
Producto héroe: la gorra de visera azul, en edición limitada y numerada.

🔗 **En producción:** https://latalante-web.vercel.app

## Stack

- **Vite + React 19 + TypeScript**
- **react-router-dom** — enrutado por páginas
- **framer-motion** + **lenis** — reveals y scroll suave (con fallback `prefers-reduced-motion`)
- **CSS Modules** + tokens de diseño (sin framework de utilidades)

## Estructura

```
src/
  styles/        tokens.css · global.css        (sistema de diseño)
  data/          site.ts                         (todo el contenido e imágenes)
  hooks/         useLenis.ts
  components/
    layout/      Nav · Footer · Layout · ScrollManager
    ui/          CTA · Marquee · Reveal · WaitlistForm
    sections/    Hero · Manifesto · ThePiece · Craft · Lookbook · WaitlistSection
  pages/         Home · Historia · ListaDeEspera · NotFound
public/images/   fotografía de marca + logo
```

`PRODUCT.md` y `DESIGN.md` documentan el registro de marca y el sistema visual
(generados con la skill **impeccable**; diseño guiado por **ui-ux** y **emil-design-eng**).

## Identidad

- **Color:** drench negro `#0A0A0C` + dos señales — oro `#E8A707` y azul eléctrico `#2D5BFF` ("El Destello").
- **Tipografía:** Bodoni Moda (display, didone — fiel al logo) + Archivo (texto).
- **Concepto:** *El Destello Azul* — «Nacido para la noche».

## Desarrollo

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # genera dist/
npm run preview   # sirve la build
```

## Despliegue

Conectado a Vercel (framework Vite autodetectado). `vercel.json` gestiona los
rewrites de SPA y el cacheo de imágenes.

```bash
vercel --prod     # despliegue a producción
```

> La captura de email de la lista de espera persiste en `localStorage` (demo).
> Sustituir por un endpoint real (Vercel Function / formulario) cuando esté la API.
