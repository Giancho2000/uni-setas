# Research: Sección "Video"

Todas las incógnitas del Technical Context quedan resueltas. No quedan NEEDS CLARIFICATION.

## R1. Cómo reproducir un video de Google Drive dentro de la página

- **Decision**: incrustar el visor oficial de Drive con un `<iframe>` apuntando a
  `https://drive.google.com/file/d/{ID}/preview`.
- **Rationale**: es la única URL de Drive pensada para incrustarse; trae controles de reproducir,
  pausar, barra de progreso, volumen y pantalla completa (FR-010) sin código ni dependencias.
  No autoreproduce (FR-011). Al desmontar la página (cambio de ruta) el iframe se destruye y la
  reproducción se detiene (FR-014) sin lógica extra.
- **Alternatives considered**:
  - `<video src="https://drive.google.com/uc?export=download&id=…">`: no es estable (redirecciones,
    límites de cuota, pantalla de "no se pudo analizar en busca de virus" en archivos > ~100 MB),
    no soporta bien el rango de bytes para la barra de progreso y Google puede bloquearlo.
  - Subir el MP4 a `public/`: infla el repo y el despliegue; contradice "un único dato editable".
  - Reproductor de terceros (Plyr, video.js): dependencia nueva prohibida y no resuelve el origen.

## R2. Formatos de enlace aceptados y validación

- **Decision**: `extractDriveFileId(input)` recorta espacios y acepta:
  1. `https://drive.google.com/file/d/{ID}/view?usp=sharing` (y `/view`, `/edit`, sin sufijo)
  2. `https://drive.google.com/file/d/{ID}/preview`
  3. `https://drive.google.com/open?id={ID}`
  4. `https://drive.google.com/uc?id={ID}` (con o sin `export=…`)
  5. un ID suelto.

  Para URLs: se parsea con `new URL()` (sin regex sobre la URL completa); el protocolo debe ser
  `https:` (también `http:`, que se normaliza al construir); el `hostname` debe ser exactamente
  `drive.google.com`. El ID se toma del segmento siguiente a `/file/d/` o del parámetro `id`. En
  todos los casos el ID debe cumplir `/^[A-Za-z0-9_-]{10,}$/`; si no, `null`.
- **Rationale**: cubre lo que se obtiene con "Compartir → Copiar enlace" y variantes comunes; el
  parseo con `URL` evita confundir hosts como `drive.google.com.evil.com` o
  `evil.com/?x=drive.google.com`. La lista blanca de caracteres del ID impide inyectar rutas,
  parámetros o esquemas en la URL que se construye.
- **Rechazados (devuelven `null`)**: cadena vacía o solo espacios, otro dominio (incluidos
  subdominios parecidos y `docs.google.com`), `javascript:` y cualquier otro esquema, enlaces de
  carpeta (`/drive/folders/{ID}`: no coinciden con `/file/d/`), ID con menos de 10 caracteres o con
  caracteres fuera de la lista.
- **Limitación aceptada**: `open?id=` puede apuntar a una carpeta; no es detectable sin consultar
  a Drive. En ese caso Drive mostrará su propio aviso dentro del iframe y el enlace de respaldo
  sigue disponible (spec, Edge Cases).
- **Alternatives considered**: aceptar también `/file/u/{n}/d/{ID}` (enlaces con cuenta
  seleccionada). Se deja fuera para mantener la función simple; puede añadirse con un caso más si
  el equipo lo necesita.

## R3. Construcción segura de URLs

- **Decision**: `getDrivePreviewUrl(id)` y `getDriveViewUrl(id)` son la única forma de construir
  URLs de Drive; reciben solo IDs ya validados y aplican `encodeURIComponent` como defensa extra.
  Los componentes nunca usan `video.driveUrl` directamente en `src` ni en `href`.
- **Rationale**: elimina la posibilidad de que un valor mal pegado en los datos termine como
  `javascript:` en un `href` o como URL arbitraria en un iframe.

## R4. Atributos del iframe y accesibilidad de los controles

- **Decision**: `title` = texto descriptivo derivado del título del video (por ejemplo,
  "Video del proyecto: {title}"), `loading="lazy"`, `allow="autoplay; fullscreen; picture-in-picture"`,
  `allowFullScreen`, **sin `sandbox`**, `referrerPolicy` por defecto.
- **Rationale**: el visor de Drive necesita scripts, cookies de su propio origen y ventanas
  emergentes (botón "abrir en ventana nueva"); `sandbox` con esos permisos no aporta aislamiento
  real y rompe la reproducción en algunos navegadores. El iframe ya está aislado por origen. La URL
  `/preview` no lleva parámetros de autoplay, así que `allow="autoplay"` solo habilita que el clic
  del visitante dentro del iframe inicie el video (se mantiene por pedido del usuario; FR-011 se
  cumple porque nada inicia la reproducción sin interacción).
- **Controles por teclado**: los controles internos (espacio/flechas, botón de pantalla completa)
  los implementa Drive; el sitio garantiza que el iframe es alcanzable con Tab, con foco visible
  en el contenedor (`:focus-within`), y ofrece el resumen en texto y el enlace de respaldo como
  alternativas (spec, Assumptions).

## R5. Estado de carga sin saltos

- **Decision**: contenedor con `aspect-ratio: var(--video-aspect)` y `width: 100%` que existe
  desde el primer render; dentro, el skeleton (`role="status"`, texto visualmente oculto
  "Cargando video…") se superpone al iframe hasta `onLoad`. El iframe ocupa el 100 % del
  contenedor con `position: absolute`. La animación de pulso del skeleton solo se aplica si
  `useReducedMotion()` es `false` (además de la media query en CSS).
- **Rationale**: la caja reservada garantiza CLS = 0 (SC-004) aunque el iframe tarde o nunca
  cargue. Si nunca dispara `onLoad` (servicio bloqueado), el skeleton permanece y el enlace de
  respaldo y el resumen siguen visibles (FR-021).
- **Nota sobre `loading="lazy"`**: el reproductor está en la primera pantalla, por lo que el
  navegador lo carga de inmediato; `lazy` solo ayuda si en el futuro hay varios videos en la
  página. `onLoad` se dispara igual en ambos casos.

## R6. Carga diferida de la sección

- **Decision**: `LazyVideoPage = lazy(() => import('./VideoPage').then(m => ({ default: m.VideoPage })))`,
  igual que `LazySdgPage`; el `Suspense` del `Layout` muestra el fallback existente.
- **Rationale**: el código de la página y sus componentes queda en un chunk aparte; el iframe solo
  existe cuando se renderiza la página, así que no hay peticiones a Drive en otras rutas (FR-026,
  SC-007).

## R7. Navbar con cinco opciones

- **Decision**: no se cambia la Navbar. En ≥ 40 rem ya usa `flex-wrap: wrap` con
  `justify-content: flex-end`; con "Video" (5 caracteres) el total sigue cabiendo en una línea
  desde ~720 px. Verificación manual en 640, 768, 1024 y 1440 px (SC-008); si apareciera un
  salto de línea feo entre 640 y 720 px, el ajuste se hace solo con tokens de espaciado en
  `Navbar.module.css`.

## R8. CSP y despliegue

- **Decision**: no se añade CSP. Documentar en el README que, si un hosting o proxy añade
  `Content-Security-Policy`, debe incluir `frame-src https://drive.google.com` (y, si existe
  `child-src`, lo mismo). Vercel (`vercel.json` actual), Netlify (`public/_redirects`) y GitHub
  Pages no envían CSP por defecto.

## R9. Varias sesiones de Google en el navegador

- **Decision**: no requiere código. El visor `/preview` de archivos compartidos con "Cualquier
  persona con el enlace" funciona sin sesión y con varias cuentas abiertas; si Drive pide elegir
  cuenta o muestra "Necesitas acceso", es un problema de permisos del archivo, y el enlace de
  respaldo `/view` permite resolverlo en Drive. Se incluye en la verificación manual
  (quickstart).

## R10. Textos provisionales

- **Decision**: título e introducción provisionales neutros, y resumen con la marca visible
  "Pendiente: describir el contenido del video", en `src/data/videos.ts`. No se inventa contenido
  del video. Una prueba de datos falla solo por estructura (campos no vacíos), no por la marca, para
  no bloquear el despliegue mientras llega el texto definitivo.
