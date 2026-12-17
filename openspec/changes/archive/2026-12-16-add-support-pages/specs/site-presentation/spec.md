# Spec Delta

## MODIFIED Requirements

### Requirement: Metadatos SEO y para compartir
Cada versión de idioma SHALL incluir título, meta descripción en su idioma y metadatos Open Graph y Twitter Card para mostrar una vista previa al compartir el enlace. Las páginas indexables SHALL incluir además su URL canónica; las páginas `noindex` MUST NOT incluirla. Cuando una página usa su propia imagen al compartir en lugar de la imagen general del sitio, MUST declarar sus dimensiones reales.

#### Scenario: Compartir el enlace
- **WHEN** se inspecciona el `<head>` de `/es`
- **THEN** contiene título y descripción en español, `og:locale` `es_MX`, y la canónica `https://gracevedo.dev/es/`

#### Scenario: Imagen al compartir
- **WHEN** se comparte el enlace de cualquier versión de idioma de la página principal
- **THEN** la vista previa muestra una imagen de 1200 × 630 en ese idioma (`og:image` y `twitter:image` con `summary_large_image`), con texto alternativo

#### Scenario: Imagen propia de una página
- **WHEN** se comparte la liga de una página de aportaciones
- **THEN** la vista previa muestra la foto del evento recortada en proporción de aproximadamente 1.91:1, de hasta 1200 px de ancho, con `og:image:width` y `og:image:height` iguales a sus dimensiones reales y texto alternativo

#### Scenario: Página noindex al compartir
- **WHEN** se inspecciona el `<head>` de una página de aportaciones
- **THEN** contiene `og:url` con su URL absoluta y no contiene enlace canónico

### Requirement: Sitemap y robots
El sitio SHALL publicar un sitemap con las versiones en inglés y español enlazadas como alternativas, y un `robots.txt` que lo referencie. Las páginas 404 y las páginas de aportaciones MUST quedar fuera del sitemap.

#### Scenario: Sitemap
- **WHEN** un buscador lee `https://gracevedo.dev/sitemap-index.xml`
- **THEN** encuentra `/` y `/es/`, cada una con su alternativa en el otro idioma, y ninguna página 404 ni página de aportaciones
