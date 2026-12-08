# Data Model: Sección "Video"

## Video (`src/types/video.ts`)

```ts
/** A project video hosted on Google Drive. Declared only in `src/data/videos.ts`. */
export interface Video {
  /** Unique kebab-case id, used for keys and heading anchors, e.g. `video-proyecto`. */
  id: string;
  /** Video title (es-CO). Also used to build the iframe's accessible title. */
  title: string;
  /** Short introduction shown above the player (es-CO, ≤ 2 short paragraphs). */
  intro: string;
  /** Text summary of the video content, the alternative for people who don't play it. */
  summary: string;
  /** Google Drive share link, pasted as-is ("Compartir → Copiar enlace"). Empty = not configured. */
  driveUrl: string;
}
```

| Campo | Obligatorio | Validación |
|-------|-------------|------------|
| `id` | Sí | kebab-case, único en `videos` |
| `title` | Sí | no vacío |
| `intro` | Sí | no vacío |
| `summary` | Sí | no vacío (puede contener la marca "Pendiente: …") |
| `driveUrl` | Sí (puede ser `''`) | sin validación en compilación; se valida en ejecución con `extractDriveFileId` (ver [contracts](./contracts/ui-components.md)) |

## Datos (`src/data/videos.ts`)

- `videos: Video[]` — por ahora un solo elemento. La página recorre el arreglo.
- `videoPageContent: { title: string; subtitle: string }` — encabezado `h1` de la página
  (por ejemplo, título "Video" y subtítulo breve). Si hay un solo video, el título del video se
  muestra como `h2` dentro de su bloque.

## Textos de interfaz (`src/data/ui.ts` → `ui.video`)

| Clave | Texto (es-CO) |
|-------|---------------|
| `loading` | "Cargando video…" |
| `unavailableTitle` | "El video no está disponible por ahora" |
| `unavailableText` | "Estamos preparando el video del proyecto. Mientras tanto, puedes leer el resumen más abajo." |
| `fallbackLink` | "¿No se reproduce? Ábrelo en Google Drive" |
| `newTab` | "(abre en una pestaña nueva)" |
| `playerTitle` | `(title: string) => \`Video del proyecto: ${title}\`` |
| `summaryTitle` | "Resumen del video" |

## Estado derivado del reproductor

`fileId = extractDriveFileId(video.driveUrl)`

```text
           fileId === null
 driveUrl ────────────────────▶ UNAVAILABLE  (VideoUnavailable, sin iframe, sin enlace de respaldo)
    │
    │ fileId válido
    ▼
 LOADING  (caja 16:9 + skeleton role="status" + iframe montado; enlace de respaldo visible)
    │ iframe onLoad
    ▼
 READY    (skeleton oculto; iframe visible; enlace de respaldo visible)
```

- Si `onLoad` nunca ocurre, la vista permanece en LOADING sin saltos; el enlace de respaldo y el
  resumen siguen disponibles.
- Al abandonar la ruta, la página se desmonta y la reproducción se detiene.

## Ruta (`src/config/routes.tsx`)

```ts
{ id: 'video', path: '/video', label: 'Video', element: <LazyVideoPage />, showInNav: true }
```

Ubicada inmediatamente después de la entrada `sdg`.
