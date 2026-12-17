# Spec Delta

## MODIFIED Requirements

### Requirement: Selector de idioma
Cada página SHALL incluir un selector de idioma visible que lleva a la misma página en el otro idioma y que indica el idioma actual.

#### Scenario: Cambio de inglés a español
- **WHEN** el visitante está en `/` y elige ES en el selector
- **THEN** navega a `/es`

#### Scenario: Cambio de español a inglés
- **WHEN** el visitante está en `/es` y elige EN en el selector
- **THEN** navega a `/`

#### Scenario: Cambio en una página de aportaciones
- **WHEN** el visitante está en `/es/buy-me-a-coffee/<slug>/` y elige EN en el selector
- **THEN** navega a `/buy-me-a-coffee/<slug>/`, no a la página principal

### Requirement: Metadatos de idioma
Cada página SHALL declarar su idioma en el atributo `lang` del elemento `<html>`. Cada página indexable SHALL incluir enlaces `hreflang` alternos a ambas versiones de esa misma página, más un `x-default` que apunta a la versión en inglés. Las páginas marcadas como `noindex` (las 404 y las páginas de aportaciones) MUST NOT incluir enlaces `hreflang`.

#### Scenario: Atributo lang
- **WHEN** se inspecciona el HTML de `/es`
- **THEN** el elemento `<html>` tiene `lang="es"`

#### Scenario: Enlaces alternos
- **WHEN** se inspecciona el `<head>` de cualquier versión de una página indexable
- **THEN** contiene enlaces `rel="alternate"` con `hreflang="en"`, `hreflang="es"` y `hreflang="x-default"` que apuntan a las URLs absolutas correspondientes

#### Scenario: Página noindex
- **WHEN** se inspecciona el `<head>` de `/es/buy-me-a-coffee/<slug>/` o de una página 404
- **THEN** el elemento `<html>` declara su idioma y no hay enlaces `hreflang`
