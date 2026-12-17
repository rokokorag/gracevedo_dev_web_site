# Proposal

> Change retroactivo: la implementación ya está en `main` (commits `48a245c` y `8b7b692`). Este change deja por escrito el comportamiento y las reglas para que los próximos eventos las respeten.

## Why

Rodrigo fotografía los eventos de la comunidad Corgi Secta y comparte los álbumes gratis. Quiere recibir aportaciones voluntarias sin plataformas externas ni intermediarios, por CoDi o SPEI, con una página por evento que se comparte por WhatsApp. Las páginas se hicieron rápido y sin spec, y varias de sus reglas no se deducen del código (no inventar un QR, que nada tape el QR, que no salgan en buscadores). Además, las specs actuales del sitio contradicen algunas decisiones a propósito de estas páginas.

## What Changes

- Nueva página de aportaciones por evento en `/buy-me-a-coffee/<slug>` (inglés) y `/es/buy-me-a-coffee/<slug>` (español). Muestra la foto del evento con enlace al álbum, cantidades sugeridas sin restringir el monto, el QR de CoDi y los datos de SPEI con botones para copiar.
- Las fotos siguen siendo gratis: la página no procesa, simula ni confirma pagos y no recopila datos del visitante.
- El QR de CoDi se muestra sin modificar y solo si existe el archivo real. Si falta, la página muestra un aviso en lugar de un código.
- La CLABE se muestra en bloques de 4 dígitos y siempre se copia sin espacios.
- Las páginas son `noindex` y quedan fuera del sitemap: solo se llega a ellas con la liga.
- Cada evento puede mostrar un efecto decorativo de temporada (el primero usa nieve con copos de corgi). El efecto nunca tapa el QR y se desactiva con movimiento reducido.
- Se ajustan las specs del sitio: canónica y `hreflang` solo en páginas indexables, imagen Open Graph por página y exclusión de estas páginas del sitemap.

## Capabilities

### New Capabilities
- `support-pages`: páginas de aportaciones voluntarias por evento (rutas, contenido, CoDi, SPEI, privacidad, visibilidad en buscadores y efecto de temporada).

### Modified Capabilities
- `site-i18n`: los enlaces `hreflang` solo se exigen en páginas indexables. Las páginas `noindex` (404 y páginas de aportaciones) no los llevan.
- `site-presentation`: la canónica solo va en páginas indexables, la imagen al compartir puede ser propia de la página (como la foto del evento) y el sitemap excluye las páginas de aportaciones además de las 404.

## Impact

- Rutas nuevas: `src/pages/buy-me-a-coffee/[slug].astro` y `src/pages/es/buy-me-a-coffee/[slug].astro`.
- Componentes nuevos: `components/pages/SupportPage.astro` y `components/ui/Snowfall.astro`.
- Datos: `src/data/support.ts` (datos bancarios, cantidades sugeridas y eventos). Imágenes en `src/assets/buy-me-a-coffee/`.
- Textos: clave `support` en `src/i18n/locales/en.json` y `es.json`, con un bloque por evento en `support.campaigns`.
- Componentes modificados: `BaseLayout` (ruta de la página e imagen Open Graph propia), `Navbar` y `LanguageSwitcher` (ruta de la página para el selector).
- Configuración: el filtro del sitemap en `astro.config.mjs`.
- Sin dependencias nuevas, sin backend y sin servicios externos de pago.
