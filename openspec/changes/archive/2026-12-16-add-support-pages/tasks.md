# Tasks

> Las tareas marcadas ya se implementaron y verificaron en los commits `48a245c` y `8b7b692`.

## 1. Datos, textos y rutas

- [x] 1.1 Crear `src/data/support.ts` con `bank`, `suggestedAmounts`, `campaigns` y `supportPath`, y la carga opcional del QR desde `src/assets/buy-me-a-coffee/codi.*`; verificar con `pnpm check` que `CampaignId` se tipa desde el locale
- [x] 1.2 Agregar la clave `support` (textos generales y `campaigns.posada-corgi-secta` con `intro` en párrafos) a `en.json` y `es.json`; verificar que `pnpm check` pasa con ambos locales (la paridad la exige el tipado de `es.json` contra `en.json`)
- [x] 1.3 Crear las rutas `src/pages/buy-me-a-coffee/[slug].astro` y `src/pages/es/buy-me-a-coffee/[slug].astro`; verificar que `pnpm build` genera `dist/buy-me-a-coffee/posada-corgi-secta-dic-2026/index.html` y su versión en `dist/es/`

## 2. Layout y metadatos

- [x] 2.1 Agregar `path` e `image` a `BaseLayout`, y `path` a `Navbar` y `LanguageSwitcher`; verificar que la home y la 404 generan los mismos `hreflang` y canónica que antes
- [x] 2.2 Recortar la foto del evento para Open Graph a 1.91:1 en JPEG con sus dimensiones reales; verificar en `dist/es/...` `og:image:width` 933 y `og:image:height` 488
- [x] 2.3 Marcar las páginas como `noindex` y excluir `/buy-me-a-coffee/` del sitemap en `astro.config.mjs`; verificar que `sitemap-0.xml` no las contiene, que el `<head>` tiene `noindex` y conserva `og:url`

## 3. Contenido de la página

- [x] 3.1 Construir `SupportPage` con la card del evento y el botón al álbum, las cantidades sugeridas y el aviso de privacidad; verificar en capturas de escritorio y a 375 px que no hay desbordamiento horizontal
- [x] 3.2 Mostrar el QR de CoDi sin modificar, con descarga y diálogo «Ver en grande», o el aviso si no existe; verificar que el archivo servido tiene el mismo MD5 que `src/assets/buy-me-a-coffee/codi.jpg`
- [x] 3.3 Mostrar los datos de SPEI con la CLABE en bloques de 4 y botones de copiar con confirmación anunciada; verificar en el navegador que el botón y la selección manual copian `002180701256873677` una sola vez
- [x] 3.4 Agregar el brillo del contorno de la card del álbum en hover (solo con mouse) y `:focus-within`; verificar en el navegador que el borde calculado cambia a `rgba(239, 68, 68, 0.6)` al pasar el mouse

## 4. Efecto de temporada

- [x] 4.1 Crear `Snowfall` con copos y caritas de corgi en un canvas decorativo, desactivado con `prefers-reduced-motion`; verificar en el navegador que no hay errores de JS y que con movimiento reducido no se dibuja nada
- [x] 4.2 Mantener la nieve fuera del QR con `data-snow-clear`; verificar que en 120 frames seguidos no se dibuja ningún copo sobre el código
- [x] 4.3 Retirar la acumulación de nieve sobre las cards; verificar que `dist/` ya no contiene `data-snow-catch`

## 5. Documentación

- [x] 5.1 Agregar a `CLAUDE.md` una sección con los pasos para crear la página de un evento nuevo (foto, entrada en `support.ts`, textos en ambos locales, QR, liga `/es/` para compartir y cómo decidir el efecto de temporada); verificar que los nombres de archivo y claves que menciona existen en el repo

## Workflow follow-up

- Archivar el change para que `support-pages` pase a `openspec/specs/` y se apliquen los deltas de `site-i18n` y `site-presentation`.
- Verificar con `openspec validate --specs` que las specs archivadas son válidas.
