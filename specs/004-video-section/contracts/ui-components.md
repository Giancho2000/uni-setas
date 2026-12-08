# Contracts: utilidades y componentes de la sección "Video"

## `src/utils/drive.ts`

```ts
export function extractDriveFileId(input: string): string | null;
export function getDrivePreviewUrl(id: string): string; // https://drive.google.com/file/d/{id}/preview
export function getDriveViewUrl(id: string): string;    // https://drive.google.com/file/d/{id}/view
```

| Entrada | Resultado |
|---------|-----------|
| `https://drive.google.com/file/d/1AbCdEfGhIjK/view?usp=sharing` | `'1AbCdEfGhIjK'` |
| `https://drive.google.com/file/d/1AbCdEfGhIjK/preview` | `'1AbCdEfGhIjK'` |
| `https://drive.google.com/open?id=1AbCdEfGhIjK` | `'1AbCdEfGhIjK'` |
| `https://drive.google.com/uc?id=1AbCdEfGhIjK&export=download` | `'1AbCdEfGhIjK'` |
| `1AbCdEfGhIjK` (ID suelto) | `'1AbCdEfGhIjK'` |
| `  https://drive.google.com/file/d/1AbCdEfGhIjK/view  ` (espacios) | `'1AbCdEfGhIjK'` |
| `''`, `'   '` | `null` |
| `https://evil.com/file/d/1AbCdEfGhIjK/view` | `null` |
| `https://drive.google.com.evil.com/file/d/1AbCdEfGhIjK/view` | `null` |
| `javascript:alert(1)` | `null` |
| `https://drive.google.com/drive/folders/1AbCdEfGhIjK` | `null` |
| `https://drive.google.com/file/d/abc/view` (ID < 10) | `null` |
| `https://drive.google.com/file/d/1AbC%22onload%3D/view` (caracteres inválidos) | `null` |

Reglas:
- Pura, sin efectos; nunca lanza (errores de `new URL` → `null`).
- `get*Url` solo deben recibir IDs devueltos por `extractDriveFileId`; son la única forma de
  construir URLs de Drive en el código.

## `VideoPlayer`

```ts
interface VideoPlayerProps {
  video: Video;
}
```

- `fileId === null` → renderiza `<VideoUnavailable />`; **ningún** `iframe` ni enlace de respaldo.
- `fileId` válido → renderiza:
  - contenedor (`div`) con `aspect-ratio: var(--video-aspect)`, `width: 100%`,
    `border-radius: var(--radius-card)`, `box-shadow: var(--shadow-md)`, fondo
    `var(--color-bg-alt)`, foco visible con `:focus-within`;
  - mientras `loaded === false`: skeleton `role="status"` con texto oculto `ui.video.loading`,
    pulso solo sin reduced motion;
  - `<iframe src={getDrivePreviewUrl(fileId)} title={ui.video.playerTitle(video.title)}
    loading="lazy" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen
    onLoad={() => setLoaded(true)} />` sin `sandbox`;
  - debajo, `<VideoFallbackLink fileId={fileId} />`.

## `VideoUnavailable`

```ts
// sin props: textos desde ui.video
```

- Bloque con la misma caja 16:9 y ancho que el reproductor, `role="status"`, ícono decorativo
  (`aria-hidden`), `ui.video.unavailableTitle` y `ui.video.unavailableText`.
- Nunca muestra detalles técnicos ni el valor de `driveUrl`.

## `VideoFallbackLink`

```ts
interface VideoFallbackLinkProps {
  fileId: string; // ya validado
}
```

- `<a href={getDriveViewUrl(fileId)} target="_blank" rel="noopener noreferrer">`
  con texto `ui.video.fallbackLink` y `<span className="sr-only">{ui.video.newTab}</span>` (clase global existente en `global.css`)
  + ícono `ExternalLink` decorativo.
- Estilo discreto: `--fs-sm`, color `--color-text-muted` (earth, 5.16 sobre cream), subrayado,
  foco visible con `--color-focus`.

## `VideoPage`

- `header` con `SectionTitle as="h1"` (`videoPageContent`).
- Por cada `video` de `videos`: `section` con `h2` (título), introducción, `VideoPlayer` y el
  bloque "Resumen del video" (`h3`) con `summary`.
- Ancho máximo `var(--video-max-width)` (60 rem ≈ 960 px), centrado; 100 % del ancho en celular.
- Usa `useReveal` para la entrada suave (sin animación con reduced motion).
