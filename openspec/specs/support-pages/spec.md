# support-pages Specification

## Purpose

Define las páginas de aportaciones voluntarias por evento: cómo se llega a ellas, qué muestran para apoyar por CoDi o SPEI y las garantías de privacidad, veracidad y visibilidad que deben cumplir.

## Requirements

### Requirement: Página por evento
El sitio SHALL servir una página de aportaciones por cada evento configurado en `/buy-me-a-coffee/<slug>` (inglés) y `/es/buy-me-a-coffee/<slug>` (español). El `slug` MUST ser estable para que la liga compartida no cambie.

#### Scenario: Liga en español
- **WHEN** un visitante abre `/es/buy-me-a-coffee/posada-corgi-secta-dic-2026/`
- **THEN** ve la página de aportaciones de la Posada Corgi Secta en español

#### Scenario: Evento inexistente
- **WHEN** un visitante abre `/es/buy-me-a-coffee/<slug>` con un slug que no corresponde a ningún evento
- **THEN** recibe la página 404 en español

### Requirement: Fotos gratis y aportación voluntaria
La página SHALL dejar claro que las fotos son gratis aunque el visitante no aporte y que cualquier aportación es voluntaria. El enlace al álbum MUST mostrarse de forma destacada y sin condiciones.

#### Scenario: Acceso al álbum sin aportar
- **WHEN** el visitante abre la página
- **THEN** ve la foto del evento con un botón que abre el álbum en una pestaña nueva, sin pasos previos de pago

### Requirement: Monto libre con sugerencias
La página SHALL mostrar cantidades sugeridas en MXN sin restringir el monto. Las sugerencias MUST ser informativas, no botones de compra.

#### Scenario: Cantidades sugeridas
- **WHEN** el visitante revisa las cantidades
- **THEN** ve los montos sugeridos de `suggestedAmounts` (hoy $75, $100 y $125 MXN) y un texto que indica que puede aportar la cantidad que quiera

### Requirement: Sin procesar ni confirmar pagos
La página MUST NOT procesar, simular ni confirmar pagos, ni recopilar datos personales o bancarios del visitante, ni usar plataformas de pago externas. SHALL indicar que la aportación va directo del banco del visitante al de Rodrigo.

#### Scenario: Aviso de privacidad
- **WHEN** el visitante llega al final de la página
- **THEN** lee que la página no procesa ni confirma pagos y no guarda sus datos

### Requirement: Pago con CoDi
La página SHALL mostrar el QR de CoDi real generado por el banco, sin modificar la imagen, con opción para descargarlo y para verlo en grande. MUST incluir instrucciones breves y avisar que se necesita CoDi activado.

#### Scenario: Descargar el QR
- **WHEN** el visitante toca «Descargar QR»
- **THEN** descarga un archivo idéntico, byte por byte, a la imagen original del banco

#### Scenario: Ver en grande
- **WHEN** el visitante toca «Ver en grande»
- **THEN** ve el QR en un diálogo que cabe en la pantalla y se cierra con un botón, con Escape o tocando fuera

### Requirement: Nunca un QR ficticio
Si no existe la imagen real del QR de CoDi, la página MUST NOT mostrar un código de relleno o generado. SHALL mostrar un aviso que remite a SPEI.

#### Scenario: QR pendiente
- **WHEN** el proyecto no tiene la imagen del QR de CoDi
- **THEN** la sección de CoDi muestra un aviso de que el código estará disponible pronto, y los datos de SPEI siguen visibles

### Requirement: Pago con SPEI
La página SHALL mostrar banco, beneficiario, CLABE y concepto sugerido. La CLABE MUST mostrarse en bloques de 4 dígitos. El concepto sugerido es propio de cada evento.

#### Scenario: Datos de transferencia
- **WHEN** el visitante revisa la sección de SPEI
- **THEN** ve el banco, el beneficiario, la CLABE como `0021 8070 1256 8736 77` y el concepto del evento

### Requirement: Copiar la CLABE sin espacios
Con JavaScript, la página SHALL ofrecer botones para copiar la CLABE y el concepto, con confirmación visible y anunciada a lectores de pantalla. La CLABE MUST copiarse sin espacios, con el botón o seleccionándola a mano.

#### Scenario: Copiar con el botón
- **WHEN** el visitante toca «Copiar» junto a la CLABE
- **THEN** el portapapeles contiene exactamente los 18 dígitos sin espacios y el botón muestra «Copiado»

#### Scenario: Copia manual
- **WHEN** el visitante selecciona la CLABE a mano y la copia
- **THEN** obtiene los 18 dígitos una sola vez, sin espacios

#### Scenario: Sin JavaScript
- **WHEN** el visitante tiene JavaScript desactivado
- **THEN** no ve botones de copiar inútiles y la CLABE sigue visible y seleccionable

### Requirement: Solo accesible por liga
Las páginas de aportaciones MUST marcarse como `noindex`, quedar fuera del sitemap y no enlazarse desde la página principal. Sus metadatos para compartir SHALL seguir completos.

#### Scenario: Buscadores
- **WHEN** un buscador lee el sitemap o el `<head>` de una página de aportaciones
- **THEN** la página no aparece en el sitemap y su `<head>` contiene `<meta name="robots" content="noindex">`

#### Scenario: Compartir por WhatsApp
- **WHEN** se comparte la liga en WhatsApp o redes sociales
- **THEN** la vista previa muestra el título, la descripción del evento y una imagen de la foto del evento con texto alternativo

### Requirement: Texto propio por evento
Cada evento SHALL tener su propia introducción, nombre, descripción, texto alternativo de la foto y nota del álbum, en inglés y en español. El build MUST fallar si a un idioma le falta un texto del evento.

#### Scenario: Evento nuevo sin traducción
- **WHEN** se agrega un evento con textos solo en inglés
- **THEN** la verificación de tipos falla e indica la clave faltante en español

### Requirement: Efecto de temporada opcional
Cada evento decide si muestra un efecto decorativo de temporada, como nieve. Si lo muestra, el efecto MUST ser solo decorativo, ignorado por lectores de pantalla y sin bloquear clics, y MUST desactivarse con `prefers-reduced-motion`.

#### Scenario: Movimiento reducido
- **WHEN** el visitante tiene activada la preferencia de reducir movimiento
- **THEN** la página no muestra el efecto y todo el contenido sigue visible

#### Scenario: Interacción
- **WHEN** el efecto está activo y el visitante toca un botón o un enlace
- **THEN** la interacción funciona igual que sin el efecto

### Requirement: El efecto nunca tapa el QR
Ningún efecto decorativo MUST dibujarse sobre el QR de CoDi, para que siempre se pueda escanear.

#### Scenario: Escaneo con el efecto activo
- **WHEN** alguien escanea el QR desde la pantalla mientras cae nieve
- **THEN** ningún copo se dibuja encima del código
