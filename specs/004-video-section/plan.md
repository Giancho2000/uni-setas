# Implementation Plan: Sección "Video" con reproductor del video del proyecto

**Branch**: `spec3/secction-videos` (feature dir `004-video-section`) | **Date**: 2026-12-07 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/004-video-section/spec.md`

## Summary

Se agrega la sección "Video" (`/video`) como quinta entrada de la configuración central de rutas,
cargada de forma diferida (mismo patrón que `LazySdgPage`). La página muestra título e
introducción, un reproductor 16:9 que incrusta el visor oficial de Google Drive (`/preview`) a
partir del enlace de uso compartido guardado en `src/data/videos.ts`, un enlace de respaldo
"¿No se reproduce? Ábrelo en Google Drive" (`/view`, pestaña nueva) y un resumen en texto. Una
utilidad pura (`src/utils/drive.ts`) valida el enlace y es la única que construye URLs de Drive;
si el enlace está vacío o no es válido se muestra `VideoUnavailable` sin iframe. Mientras el iframe
carga se ve un skeleton del mismo tamaño (animación desactivada con `prefers-reduced-motion`). Sin
dependencias nuevas y sin cambios de contenido en las demás páginas.

## Technical Context

**Language/Version**: TypeScript ~5.7 (`strict: true`), React 18.3

**Primary Dependencies**: Vite 6, React Router 6.30, lucide-react (ya instalada). **Sin
dependencias nuevas.**

**Storage**: N/A (contenido en `src/data/videos.ts` y `src/data/ui.ts`)

**Testing**: Vitest 3 + Testing Library + user-event + jsdom; ESLint (jsx-a11y), Prettier,
`tsc -b --noEmit`; verificación manual del reproductor real (jsdom no carga iframes de terceros).

**Target Platform**: navegadores modernos en celular, tableta y escritorio (Chrome, Safari iOS,
Firefox, Edge); hosting estático (Vercel, Netlify, GitHub Pages).

**Project Type**: SPA estática (frontend único).

**Performance Goals**: el chunk de la sección Video no forma parte del bundle inicial; ninguna
petición a `drive.google.com` fuera de `/video`; CLS = 0 en el bloque del reproductor (caja 16:9
reservada antes de cargar).

**Constraints**: sin backend; colores, radios y sombras solo vía tokens; WCAG 2.1 AA; sin
autoplay; el iframe solo recibe URLs construidas por `getDrivePreviewUrl`; si el hosting añade CSP
debe permitir `frame-src https://drive.google.com`.

**Scale/Scope**: 1 página nueva, 1 video (estructura preparada para varios), 3 componentes nuevos
(`VideoPlayer`, `VideoUnavailable`, `VideoFallbackLink`), 1 utilidad, 1 tipo, 1 archivo de datos.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principio | Cómo se cumple | Estado |
|-----------|----------------|--------|
| I. Solo frontend | Sin servidor ni API propia. El reproductor es un recurso externo embebido (iframe de Drive), permitido por "Restricciones técnicas" si se justifica: ver R1 y Complexity Tracking. | ✅ (justificado) |
| II. Contenido separado | Título, introducción, resumen y `driveUrl` en `src/data/videos.ts` tipado con `Video`; textos de interfaz (enlace de respaldo, mensaje de no disponible, "Cargando video…", "(abre en una pestaña nueva)") en `src/data/ui.ts` bajo `ui.video`. Cambiar el video = editar `driveUrl`. | ✅ |
| III. Configuración central | Solo se agrega un objeto a `appRoutes` en `src/config/routes.tsx`; Navbar y `App.tsx` no cambian. | ✅ |
| IV. Imágenes con placeholder | No hay imágenes nuevas. El "placeholder" equivalente del video es el skeleton 16:9 y `VideoUnavailable` con las mismas dimensiones. | ✅ (N/A) |
| V. Tokens | Contenedor, skeleton y mensaje usan `--radius-card`, `--shadow-md`, `--color-bg-alt`, etc. Se agregan a `tokens.css` solo `--video-aspect: 16 / 9` y `--video-max-width: 60rem`. | ✅ |
| VI. Accesibilidad | iframe con `title` descriptivo; skeleton con `role="status"` y texto accesible; mensaje de error en `role="status"`; enlace de respaldo con aviso de pestaña nueva; foco visible; resumen en texto como alternativa; navbar existente (aria-current, menú móvil). Controles internos del reproductor: los provee Drive (R4). | ✅ |
| VII. Código simple | Sin dependencias; utilidad pura + 3 componentes pequeños; reutiliza `SectionTitle`, `Section`, `useReducedMotion`, `useReveal` y el `Suspense` del `Layout`. | ✅ |
| VIII. Calidad verificable | Pruebas de `extractDriveFileId`, `VideoPlayer` (válido/ inválido/ loaded), `VideoFallbackLink`, Navbar (5 opciones, activa en `/video`) e integridad de `videos.ts`. | ✅ |
| IX. Idioma | Contenido es-CO; código en inglés (`VideoPlayer`, `extractDriveFileId`). | ✅ |

**Resultado del gate**: aprobado. Única desviación a justificar: recurso externo embebido
(Complexity Tracking).

**Re-check post-diseño (tras Phase 1)**: sin cambios; el diseño de `data-model.md` y
`contracts/ui-components.md` mantiene todos los principios. ✅

## Ajustes respecto a la propuesta del usuario

La propuesta se sigue íntegramente, con estos ajustes para encajar en el código existente:

1. **Archivo de rutas**: es `src/config/routes.tsx` (no `.ts`) y `AppRoute` exige `id`, `element`
   y `showInNav`. Entrada: `{ id: 'video', path: '/video', label: 'Video', element: <LazyVideoPage />, showInNav: true }`.
2. **Página**: sigue la convención de carpetas: `src/pages/Video/VideoPage.tsx` +
   `LazyVideoPage.tsx` (`React.lazy`), igual que `src/pages/Sdg/`. El `Suspense` ya existe en
   `Layout.tsx`, no se agrega otro.
3. **Textos de interfaz** en `ui.video` (`src/data/ui.ts`), no en los componentes (principio II).
4. **Test existente de la Navbar** (`Navbar.test.tsx`) afirma 4 opciones; se actualiza a 5.
5. **`driveUrl` provisional**: cadena vacía con comentario `// Pendiente: pegar el enlace de Drive`
   para que, sin enlace definitivo, se vea el mensaje de no disponible (spec, Assumptions).

## Project Structure

### Documentation (this feature)

```text
specs/004-video-section/
├── plan.md              # Este archivo
├── research.md          # Phase 0
├── data-model.md        # Phase 1
├── quickstart.md        # Phase 1
├── contracts/
│   └── ui-components.md # Phase 1: contratos de utilidades y componentes
├── checklists/
│   └── requirements.md
└── tasks.md             # Phase 2 (/speckit-tasks)
```

### Source Code (repository root)

```text
src/
├── config/
│   └── routes.tsx                     # + entrada 'video' (después de 'sdg')
├── types/
│   ├── video.ts                       # NUEVO: interface Video
│   └── index.ts                       # + export type * from './video'
├── data/
│   ├── videos.ts                      # NUEVO: videos[] + videoPageContent
│   ├── ui.ts                          # + ui.video (textos de interfaz)
│   └── __tests__/videos.test.ts       # NUEVO: integridad de datos
├── utils/
│   ├── drive.ts                       # NUEVO: extractDriveFileId, getDrivePreviewUrl, getDriveViewUrl
│   └── drive.test.ts                  # NUEVO
├── components/
│   ├── VideoPlayer/                   # NUEVO: VideoPlayer.tsx, .module.css, .test.tsx
│   ├── VideoUnavailable/              # NUEVO: VideoUnavailable.tsx, .module.css
│   ├── VideoFallbackLink/             # NUEVO: VideoFallbackLink.tsx, .module.css, .test.tsx
│   └── Navbar/Navbar.test.tsx         # actualizado: 5 opciones, activa en /video
├── pages/
│   └── Video/                         # NUEVO: VideoPage.tsx, LazyVideoPage.tsx, VideoPage.module.css, VideoPage.test.tsx
└── styles/
    └── tokens.css                     # + --video-aspect, --video-max-width
README.md                              # + "Cambiar el video" y nota CSP en "Despliegue"
```

**Structure Decision**: SPA única existente. Se siguen las convenciones actuales: un componente
por carpeta con CSS Module y prueba al lado, páginas en `src/pages/<Nombre>/` con wrapper `Lazy*`,
datos tipados en `src/data` y tipos en `src/types`.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| Recurso externo embebido (iframe de `drive.google.com`) — "Restricciones técnicas" y principio I | El video vive en Drive por decisión del proyecto (spec); el visor `/preview` de Drive ofrece reproducir, pausar, barra de progreso, volumen y pantalla completa sin servidor propio ni dependencias. | `<video>` propio: Drive no ofrece una URL de archivo estable para `<video src>` (redirecciones, cuotas, avisos de virus en archivos grandes) y alojar el MP4 en el repo infla el despliegue. Solo enlace externo: no cumple "reproducir sin salir del sitio" (FR-010). No compromete I (no hay backend) ni VI (title, alternativa en texto, enlace de respaldo). |
