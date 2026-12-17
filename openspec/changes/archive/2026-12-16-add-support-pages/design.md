# Design

> Documenta decisiones ya implementadas (commits `48a245c` y `8b7b692`).

## Context

El sitio es estático (Astro, Tailwind, sin framework de cliente) y bilingüe, con el texto en `src/i18n/locales/{en,es}.json` y los datos en `src/data/*.ts`. Antes de este change, `BaseLayout` generaba la canónica, los `hreflang` y la imagen Open Graph solo para la página principal, y el selector de idioma siempre llevaba al inicio. La motivación está en `proposal.md` y el comportamiento esperado en `specs/support-pages`, `specs/site-i18n` y `specs/site-presentation`.

## Goals / Non-Goals

**Goals:**
- Que agregar un evento sea solo agregar datos y textos, sin tocar componentes.
- Que los datos bancarios vivan en un solo lugar.
- Que nada en la página pueda confundirse con un QR o un dato bancario falso.

**Non-Goals:**
- Verificar, registrar o agradecer pagos de forma automática.
- Un índice o listado de eventos dentro del sitio.
- Modo claro: el sitio es solo oscuro.

## Decisions

### 1. Una ruta dinámica por idioma, con los eventos como datos
`src/pages/buy-me-a-coffee/[slug].astro` y `src/pages/es/buy-me-a-coffee/[slug].astro` generan una página por cada entrada de `campaigns` en `src/data/support.ts` con `getStaticPaths`. Ambas montan `components/pages/SupportPage.astro` con `lang` y el evento, igual que las demás rutas delgadas del proyecto.
- *Alternativa descartada:* una página `.astro` por evento. Duplicaría el layout en cada evento.

### 2. Datos y textos separados, unidos por `id`
`support.ts` guarda lo que no depende del idioma: datos bancarios (`bank`), cantidades sugeridas y, por evento, `id`, `slug`, fecha `"YYYY-MM"`, URL del álbum, foto y concepto de SPEI. Los textos viven en `support.campaigns.<id>` de cada locale. `CampaignId` se tipa con las claves del locale en inglés, así que un evento sin textos o con textos solo en un idioma falla en `astro check`.
- La introducción es una lista de párrafos por evento (`intro`), porque cada evento saluda a su comunidad. No hay una introducción genérica.
- El concepto de SPEI es dato y no texto: es lo que el visitante escribe en su banco y es igual en ambos idiomas.

### 3. La página es bilingüe aunque el público es mexicano
`site-i18n` exige que cada página exista en ambos idiomas. La liga que se comparte es la de `/es/`. La versión en inglés existe por consistencia y cuesta poco mantenerla.
- *Alternativa descartada:* una página solo en español en `/buy-me-a-coffee/<slug>`. Rompía la convención de que la ruta sin prefijo es la versión en inglés.

### 4. El QR se carga si existe y se sirve tal cual
`support.ts` busca `src/assets/buy-me-a-coffee/codi.{png,jpg,jpeg,webp}` con `import.meta.glob`. Si no hay archivo, `bank.codiQr` es `undefined` y la página muestra un aviso. La imagen se usa con su `src` original, sin `<Image>`, para que Astro no la recomprima y la descarga sea idéntica al archivo del banco.
- *Alternativa descartada:* generar el QR en el build a partir de datos. Inventaría un código que podría no coincidir con el del banco.

### 5. `BaseLayout` recibe `path` e `image`
`path` (la ruta sin prefijo de idioma) alimenta la canónica, los `hreflang`, `og:url` y, a través de `Navbar`, el selector de idioma. `image` permite una imagen Open Graph propia con sus dimensiones reales. Con `noindex`, el layout omite la canónica y los `hreflang`, igual que ya hacía con la 404.

### 6. Imagen al compartir recortada desde la foto del evento
`getImage` recorta la foto a una proporción de 1.91:1 en JPEG, con un ancho de `min(1200, ancho de la foto)`, porque Astro no amplía imágenes. La foto de la posada mide 933 px de ancho, así que la imagen queda en 933 × 488.

### 7. Fuera de buscadores
La página pasa `noindex` a `BaseLayout` y el filtro del sitemap en `astro.config.mjs` excluye `/buy-me-a-coffee/`. Ningún componente del sitio enlaza a estas páginas.

### 8. CLABE en bloques visuales, copiada sin espacios
Los bloques de 4 dígitos son `<span>` con margen, no espacios, así que una selección manual copia solo dígitos. El texto para lectores de pantalla (la CLABE completa) está fuera del `<span>` seleccionable: dentro, la copia manual duplicaba los dígitos. Los botones de copiar usan `navigator.clipboard` con respaldo en `execCommand`, y solo se muestran con JS (`html.js`).

### 9. Nieve en un `<canvas>` fijo
`components/ui/Snowfall.astro` dibuja la nieve en un canvas `fixed`, `aria-hidden` y con `pointer-events: none`, con unos 4 % de copos con carita de corgi dibujada en el propio canvas (sin imágenes externas). No arranca con `prefers-reduced-motion`. Cada frame borra el canvas sobre los elementos marcados con `data-snow-clear` (el QR), así que la nieve pasa por detrás del código.
- *Probado y retirado:* la nieve se acumulaba sobre las cards. No se veía bien y se quitó en `8b7b692`.

### 10. Brillo de la card del álbum
CSS con alcance del componente: transición de `border-color` y `box-shadow` al rojo de acento. El hover solo aplica con `@media (hover: hover)`, para que no se quede encendido en pantallas táctiles, y también hay `:focus-within` para el teclado. Con movimiento reducido no hay transición.

## Risks / Trade-offs

- [La nieve hoy se incluye en todas las páginas de eventos, aunque la spec dice que cada evento decide] → El primer evento que no la quiera debe agregar un campo en `support.ts` (por ejemplo `effect: "snow" | null`) y usarlo en `SupportPage`. Mientras solo exista la posada, no hace falta.
- [El concepto del QR de CoDi lo fija el banco al generar el código y puede no coincidir con el concepto sugerido de SPEI] → No afecta el pago. Si se quiere que coincidan, se regenera el QR en la app del banco o se ajusta `concept`.
- [La imagen Open Graph queda por debajo de 1200 px si la foto es chica] → WhatsApp y las redes la muestran bien. Para 1200 px, usar una foto de al menos 1200 px de ancho.
- [`clearRect` borra un rectángulo y el QR tiene esquinas redondeadas] → La diferencia en las esquinas no se nota.
- [El portapapeles necesita un contexto seguro] → En producción el sitio es HTTPS y en desarrollo `localhost` cuenta como seguro. El respaldo con `execCommand` cubre navegadores viejos.

## Migration Plan

No hay migración: son páginas nuevas. Para revertir, basta con quitar el evento de `campaigns` o revertir los commits. Ninguna otra página depende de estas.
