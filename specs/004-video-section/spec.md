# Feature Specification: Sección "Video" con reproductor del video del proyecto

**Feature Branch**: `spec3/secction-videos`

**Created**: 2026-12-07

**Status**: Draft

**Input**: User description: "Cuarta especificación del sitio 'Huerta comunitaria de setas orellanas
(Pleurotus ostreatus)': nueva sección 'Video' que muestra un video del proyecto alojado en Google
Drive, con una experiencia de reproducción similar a la de un video de YouTube dentro de la página;
opción 'Video' en la navbar después de 'ODS'; título, introducción, reproductor 16:9, resumen en
texto y enlace de respaldo a Drive; estados de carga y de error; el video se define con un único
dato editable (el enlace de uso compartido de Drive); sin reproducción automática; responsive,
accesible, en español y sin frenar la carga inicial del sitio; sin cambios de contenido en las demás
páginas."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Ver el video del proyecto dentro del sitio (Priority: P1)

Un visitante (docente evaluador, integrante de la comunidad o público general) entra a la sección
"Video" y encuentra, como elemento principal de la página, un reproductor con proporción 16:9 que
muestra el video del proyecto. Sin salir del sitio, puede reproducirlo, pausarlo, moverse por la
barra de progreso, ajustar el volumen y verlo en pantalla completa, de forma parecida a como vería
un video incrustado de YouTube. El video no empieza solo: arranca únicamente cuando el visitante lo
decide.

**Why this priority**: es el propósito de la sección; sin el reproductor funcionando dentro de la
página la sección no aporta valor.

**Independent Test**: abrir la sección Video, comprobar que el reproductor ocupa el lugar principal
con proporción 16:9, que no se reproduce solo, y que se puede reproducir, pausar, buscar en la
barra de progreso, ajustar el volumen y entrar y salir de pantalla completa sin abandonar el sitio.

**Acceptance Scenarios**:

1. **Given** el visitante abre la sección Video con un enlace de video válido configurado, **When**
   la página termina de cargar, **Then** ve el reproductor como elemento principal, con proporción
   16:9, y el video está detenido (no se reproduce automáticamente).
2. **Given** el reproductor visible, **When** el visitante activa la reproducción, **Then** el
   video se reproduce dentro de la página, sin abrir otra pestaña ni salir del sitio.
3. **Given** el video en reproducción, **When** el visitante pausa, mueve la barra de progreso o
   ajusta el volumen, **Then** el video responde a cada acción dentro de la página.
4. **Given** el video en el reproductor, **When** el visitante activa la pantalla completa,
   **Then** el video ocupa toda la pantalla y, al salir de ella, el visitante vuelve a la misma
   posición de la sección Video.
5. **Given** el visitante usa solo teclado, **When** recorre la página con Tab, **Then** puede
   llegar al reproductor con foco visible y operar sus controles de reproducción.
6. **Given** el visitante usa un lector de pantalla, **When** llega al reproductor, **Then** este
   se anuncia con un título descriptivo en español que identifica el video del proyecto.

---

### User Story 2 - Acceder a la sección Video desde la barra de navegación (Priority: P1)

El visitante encuentra la opción "Video" en la barra de navegación, justo después de "ODS", en
cualquier página del sitio. La opción se ve y se comporta igual que las demás: queda resaltada
cuando el visitante está en la sección Video, aparece en el menú desplegable del celular y se puede
alcanzar y activar con el teclado. La barra sigue viéndose ordenada con una opción más.

**Why this priority**: sin la entrada en la navbar la sección no es descubrible; es la puerta de
acceso al video.

**Independent Test**: desde cualquier página, en escritorio y en celular, activar "Video" con
mouse, toque y teclado y comprobar que lleva a la sección y queda resaltada como activa, sin que la
barra se rompa.

**Acceptance Scenarios**:

1. **Given** cualquier página del sitio en escritorio, **When** el visitante mira la navbar,
   **Then** ve las opciones en este orden: Inicio, Problemáticas, Actividades, ODS, Video.
2. **Given** el visitante activa "Video", **When** carga la sección, **Then** la opción "Video"
   aparece resaltada como activa y se anuncia como página actual para tecnologías de asistencia.
3. **Given** el visitante está en un celular, **When** abre el menú desplegable, **Then** ve la
   opción "Video" después de "ODS"; al activarla navega a la sección y el menú se cierra.
4. **Given** el visitante usa teclado, **When** recorre la navbar con Tab, **Then** llega a "Video"
   con foco visible y la activa con Enter.
5. **Given** el visitante entra directamente a la dirección de la sección Video (o recarga la
   página), **When** carga, **Then** se muestra la sección Video sin error.
6. **Given** cualquier ancho de pantalla, desde celular hasta escritorio, **When** se ve la navbar
   con las cinco opciones, **Then** las opciones no se superponen, no se cortan ni generan
   desplazamiento horizontal de la página.

---

### User Story 3 - Entender de qué trata el video sin necesidad de reproducirlo (Priority: P2)

Antes del reproductor, el visitante lee un título y una breve introducción que explican de qué
trata el video. Después del reproductor, encuentra un resumen en texto del contenido del video,
pensado para quien no puede o no quiere reproducirlo (conexión limitada, entorno sin sonido,
discapacidad auditiva o visual). También encuentra un enlace discreto "¿No se reproduce? Ábrelo en
Google Drive" que abre el video en una pestaña nueva como respaldo.

**Why this priority**: da contexto al video y garantiza que su mensaje llegue aunque el reproductor
no se pueda usar; es la alternativa accesible exigida.

**Independent Test**: abrir la sección y comprobar que el título, la introducción y el resumen se
muestran en español, y que el enlace de respaldo abre el video en Google Drive en una pestaña nueva.

**Acceptance Scenarios**:

1. **Given** el visitante abre la sección Video, **When** lee la parte superior, **Then** encuentra
   un título y una introducción breve (no más de 2 párrafos cortos) sobre el contenido del video.
2. **Given** la sección Video, **When** el visitante baja más allá del reproductor, **Then**
   encuentra un resumen en texto que describe el contenido principal del video.
3. **Given** el enlace "¿No se reproduce? Ábrelo en Google Drive", **When** el visitante lo
   activa, **Then** el video se abre en Google Drive en una pestaña nueva y la página del sitio
   permanece abierta.
4. **Given** un lector de pantalla, **When** llega al enlace de respaldo, **Then** se anuncia que
   abre en una pestaña nueva.
5. **Given** el enlace de respaldo, **When** el visitante observa la página, **Then** el enlace se
   ve discreto (menor jerarquía visual que el reproductor y el título) pero legible y con foco
   visible.

---

### User Story 4 - Ver un estado claro mientras carga o si el video falla (Priority: P2)

Mientras el reproductor carga, el visitante ve un espacio reservado del mismo tamaño que el
reproductor, con un indicador de carga, de modo que la página no salta cuando el video aparece. Si
el enlace del video no está configurado o no es válido, el visitante ve un mensaje amable en el
lugar del reproductor, el resto de la página se conserva intacto y, cuando es posible, se mantiene
el enlace de respaldo a Google Drive.

**Why this priority**: evita una página rota o con saltos visuales y protege la experiencia cuando
el video aún no está listo o el enlace se configuró mal.

**Independent Test**: cargar la sección con un enlace válido y observar el espacio reservado con el
indicador; luego dejar el enlace vacío y con un valor que no es de Google Drive y comprobar que se
muestra el mensaje amable en lugar del reproductor, sin errores visibles y sin romper el diseño.

**Acceptance Scenarios**:

1. **Given** el visitante entra a la sección Video, **When** el reproductor aún no ha cargado,
   **Then** se muestra un espacio reservado con proporción 16:9 y un indicador de carga, anunciado
   como "cargando" a las tecnologías de asistencia.
2. **Given** el espacio reservado visible, **When** el reproductor termina de cargar, **Then** lo
   reemplaza en el mismo lugar sin que el contenido de la página se desplace.
3. **Given** el enlace del video está vacío o no configurado, **When** el visitante abre la
   sección, **Then** ve, en lugar del reproductor, un mensaje amable en español que indica que el
   video no está disponible por ahora, y no se muestra el enlace de respaldo (no hay a dónde
   enlazar).
4. **Given** el enlace del video no corresponde a un enlace de uso compartido de Google Drive
   reconocible, **When** el visitante abre la sección, **Then** ve el mismo mensaje amable en lugar
   del reproductor y no aparece ningún error técnico en pantalla.
5. **Given** cualquiera de los estados de error, **When** el visitante mira la página, **Then** el
   título, la introducción y el resumen en texto siguen visibles, y el bloque del mensaje conserva
   la proporción y el ancho del reproductor para que el diseño no se rompa.

---

### User Story 5 - Cambiar el video editando un solo dato (Priority: P3)

Una persona del equipo del proyecto (estudiante o docente con conocimientos básicos) necesita
reemplazar el video por una versión nueva. Lo hace reemplazando un único dato: el enlace de uso
compartido de Google Drive, ubicado junto al resto del contenido editable del sitio. No necesita
tocar la lógica de ningún componente. Del mismo modo, el título, la introducción, el resumen y el
título descriptivo para lectores de pantalla se editan como contenido, no dentro de los componentes.

**Why this priority**: asegura la sostenibilidad de la sección a largo plazo, pero no afecta lo que
ve el visitante el día del lanzamiento.

**Independent Test**: reemplazar el enlace de Drive por otro enlace válido de Drive y comprobar que
la sección muestra el nuevo video y que el enlace de respaldo apunta al nuevo video, sin haber
modificado ningún otro archivo.

**Acceptance Scenarios**:

1. **Given** el enlace de Drive configurado, **When** se reemplaza por el enlace de uso compartido
   de otro video de Drive, **Then** el reproductor y el enlace de respaldo pasan a mostrar el nuevo
   video sin ningún otro cambio.
2. **Given** los formatos habituales de enlace de uso compartido de Google Drive (por ejemplo, el
   que se copia con "Compartir" → "Copiar enlace"), **When** se pega cualquiera de ellos tal cual,
   **Then** el sitio lo reconoce sin que la persona tenga que transformarlo a mano.
3. **Given** que se edita el título, la introducción o el resumen, **When** se recarga el sitio,
   **Then** el texto nuevo se muestra sin modificar ningún componente.

---

### Edge Cases

- **Enlace vacío o ausente**: se muestra el mensaje amable en lugar del reproductor y se oculta el
  enlace de respaldo.
- **Enlace que no es de Google Drive o mal formado** (por ejemplo, una URL de otro sitio, texto
  suelto o un enlace de carpeta de Drive en lugar de un archivo): se trata como inválido y se
  muestra el mensaje amable; el enlace de respaldo solo se muestra si el valor configurado es un
  enlace de Drive utilizable.
- **Enlace de Drive con formato válido pero sin permisos públicos, eliminado o aún en
  procesamiento**: el sitio no puede detectarlo de antemano; el reproductor mostrará el aviso propio
  del servicio dentro del espacio 16:9 sin romper la página, y el enlace de respaldo sigue
  disponible para que el visitante lo intente en Drive.
- **El reproductor tarda mucho en cargar o nunca termina** (conexión lenta o servicio externo
  bloqueado): el espacio reservado se mantiene sin saltos; el resumen en texto y el enlace de
  respaldo siguen accesibles en todo momento, sin depender de que el reproductor cargue.
- **Pantallas muy angostas** (desde 320 px de ancho): el reproductor ocupa el ancho disponible,
  conserva la proporción 16:9 y no genera desplazamiento horizontal.
- **Pantallas muy anchas**: el reproductor no supera un ancho máximo cómodo y queda centrado.
- **El visitante sale de la sección mientras el video se reproduce**: la reproducción se detiene al
  abandonar la sección (no sigue sonando en otras páginas).
- **El visitante nunca entra a la sección Video**: ningún recurso del reproductor se descarga.

## Requirements *(mandatory)*

### Functional Requirements

**Navegación**

- **FR-001**: La barra de navegación MUST incluir la opción "Video" inmediatamente después de "ODS",
  con el mismo aspecto y comportamiento que las demás opciones (resaltado de página activa,
  anuncio de página actual, presencia en el menú desplegable del celular y operación con teclado).
- **FR-002**: La opción "Video" y su ruta MUST agregarse en la misma configuración central de la que
  se derivan las demás opciones del menú y rutas del sitio, sin declararlas por separado.
- **FR-003**: La navbar MUST mostrarse sin superposiciones, cortes ni desplazamiento horizontal con
  las cinco opciones en todos los anchos de pantalla desde 320 px.
- **FR-004**: La sección Video MUST poder abrirse directamente por su dirección y al recargar la
  página.

**Contenido de la sección**

- **FR-005**: La sección MUST mostrar, en este orden: título, introducción breve, reproductor (o su
  estado de carga o error), enlace de respaldo y resumen en texto del video.
- **FR-006**: El título, la introducción, el resumen, el título descriptivo del reproductor, los
  mensajes de carga y error y el texto del enlace de respaldo MUST definirse como contenido editable
  separado de los componentes.
- **FR-007**: El resumen en texto MUST describir el contenido principal del video de forma que
  sirva como alternativa completa para quien no lo reproduzca.
- **FR-008**: Todo el texto visible y los textos para tecnologías de asistencia MUST estar en
  español.

**Reproductor**

- **FR-009**: El reproductor MUST mostrarse con proporción 16:9 como elemento visual principal de la
  sección.
- **FR-010**: El visitante MUST poder reproducir, pausar, moverse por la barra de progreso, ajustar
  el volumen y activar y salir de la pantalla completa dentro de la página, sin abrir otra pestaña.
- **FR-011**: El video MUST NOT reproducirse automáticamente al entrar a la sección.
- **FR-012**: El reproductor MUST tener un título descriptivo en español que identifique el video
  para lectores de pantalla.
- **FR-013**: El reproductor MUST ser alcanzable con teclado con foco visible, y sus controles MUST
  ser operables con teclado.
- **FR-014**: La reproducción MUST detenerse cuando el visitante abandona la sección Video.

**Fuente del video**

- **FR-015**: El video MUST definirse con un único dato editable: el enlace de uso compartido de
  Google Drive del archivo de video.
- **FR-016**: El sitio MUST reconocer los formatos habituales del enlace de uso compartido de un
  archivo de Google Drive y obtener de él, sin intervención manual, tanto la versión para reproducir
  dentro de la página como la dirección del enlace de respaldo.
- **FR-017**: Cambiar el video MUST requerir únicamente reemplazar ese enlace, sin modificar la
  lógica de ningún componente.

**Estados**

- **FR-018**: Mientras el reproductor carga, la sección MUST mostrar un espacio reservado con las
  mismas dimensiones y proporción del reproductor y un indicador de carga anunciado a las
  tecnologías de asistencia.
- **FR-019**: El paso del espacio reservado al reproductor MUST ocurrir sin desplazar el resto del
  contenido de la página.
- **FR-020**: Si el enlace está vacío, ausente o no es un enlace de archivo de Google Drive
  reconocible, la sección MUST mostrar un mensaje amable en español en lugar del reproductor,
  ocupando el mismo espacio, sin mostrar errores técnicos ni romper el diseño.
- **FR-021**: El enlace de respaldo MUST mostrarse siempre que exista un enlace de Drive utilizable
  (incluido el caso en que el reproductor no logra cargar) y MUST ocultarse cuando no lo hay.

**Enlace de respaldo**

- **FR-022**: El enlace "¿No se reproduce? Ábrelo en Google Drive" MUST abrir el video en Google
  Drive en una pestaña nueva, de forma segura (sin dar a la nueva pestaña control sobre el sitio), e
  indicar a las tecnologías de asistencia que abre una pestaña nueva.
- **FR-023**: El enlace de respaldo MUST tener una jerarquía visual discreta respecto al reproductor
  y al título, manteniendo contraste legible y foco visible.

**Diseño y rendimiento**

- **FR-024**: En celular, el reproductor MUST ocupar todo el ancho disponible del contenido; en
  escritorio MUST tener un ancho máximo cómodo y quedar centrado.
- **FR-025**: La sección MUST usar la identidad visual actual del sitio (verdes, tierras, crema y
  ocre) y sus estilos existentes de título y sección.
- **FR-026**: Los recursos del reproductor MUST cargarse solo al entrar a la sección Video y MUST
  NOT descargarse ni retrasar la carga inicial de las demás páginas.
- **FR-027**: El contenido de las páginas Inicio, Problemáticas, Actividades y ODS MUST permanecer
  sin cambios.

### Key Entities

- **Video del proyecto**: el contenido que se muestra en la sección. Atributos: enlace de uso
  compartido de Google Drive (único dato que identifica el video), título descriptivo para lectores
  de pantalla.
- **Contenido de la sección Video**: textos editables de la sección. Atributos: título,
  introducción, resumen en texto del video, texto del enlace de respaldo, mensaje de carga, mensaje
  de video no disponible.
- **Opción de navegación "Video"**: elemento de la configuración central de navegación. Atributos:
  etiqueta visible "Video", dirección de la sección, posición después de "ODS".

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Desde cualquier página, un visitante llega a la sección Video con una sola acción
  sobre la navbar (un clic, toque o Enter; dos en celular contando la apertura del menú).
- **SC-002**: Un visitante puede iniciar la reproducción del video en no más de 2 acciones después
  de llegar a la sección, sin salir del sitio.
- **SC-003**: En pruebas con mouse, toque y solo teclado, el 100 % de las acciones de reproducir,
  pausar, buscar en la barra de progreso, ajustar volumen y pantalla completa funcionan dentro de la
  página.
- **SC-004**: Al cargar la sección, el contenido no se desplaza al aparecer el reproductor
  (desplazamiento visual del bloque del video igual a cero).
- **SC-005**: Con el enlace vacío o con 3 valores inválidos distintos (URL de otro sitio, texto
  suelto, enlace de carpeta de Drive), la sección muestra el mensaje amable el 100 % de las veces y
  no aparece ningún error en pantalla.
- **SC-006**: Reemplazar el video requiere editar exactamente 1 dato y 0 componentes.
- **SC-007**: Al abrir cualquier página distinta de Video, no se descarga ningún recurso del
  reproductor y el tiempo de carga inicial no aumenta de forma perceptible respecto a la versión
  anterior del sitio.
- **SC-008**: La navbar y la sección Video se muestran sin desplazamiento horizontal en anchos de
  320 px, 768 px, 1024 px y 1440 px.
- **SC-009**: Una persona que lee solo el resumen en texto puede explicar de qué trata el video
  (propósito y momentos principales) sin haberlo visto.
- **SC-010**: Los pares de color de texto y fondo de la sección (incluido el enlace de respaldo y
  el mensaje de error) cumplen el contraste mínimo WCAG 2.1 AA.

## Assumptions

- El video ya está subido a Google Drive por el equipo del proyecto y se comparte con la opción
  "Cualquier persona con el enlace puede ver"; configurar esos permisos es responsabilidad del
  equipo y queda fuera del sitio.
- La reproducción dentro de la página usa el reproductor integrado que ofrece Google Drive para
  archivos compartidos; los controles (reproducir, pausar, barra de progreso, volumen, pantalla
  completa) y su operación con teclado son los que provee ese reproductor. El sitio no construye
  controles propios.
- El sitio solo puede validar el formato del enlace; no puede comprobar de antemano si el archivo
  existe, si sus permisos son públicos o si Drive terminó de procesarlo. En esos casos se confía en
  el aviso propio del reproductor de Drive y en el enlace de respaldo.
- Se considera "enlace válido" un enlace de un archivo individual de Google Drive del que se pueda
  identificar el archivo; los enlaces de carpetas u otros servicios se tratan como inválidos.
- Si al momento de implementar aún no se dispone del enlace definitivo, se deja un valor de ejemplo
  claramente marcado, y la sección mostrará el mensaje de video no disponible hasta que se reemplace.
- Los textos definitivos (título, introducción y resumen) los aporta el equipo del proyecto; mientras
  tanto se redactan textos provisionales coherentes con el proyecto, editables como contenido.
- La sección es una página independiente con su propia dirección, como Inicio, Problemáticas,
  Actividades y ODS.
- Se reutilizan los componentes de navegación, sección y título ya existentes del sitio.
- El uso de un servicio externo (Google Drive) para reproducir el video es compatible con la
  naturaleza estática del sitio: no requiere servidor propio, solo un recurso externo embebido que
  se justificará en el plan.
- Fuera de alcance: subir videos desde el sitio, listas de reproducción, comentarios, subtítulos
  propios, estadísticas de visualización, descarga del video y cualquier cambio en el contenido de
  las demás páginas.
