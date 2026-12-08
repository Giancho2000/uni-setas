# Quickstart: validar la sección "Video"

## Prerrequisitos

- Node y dependencias instaladas (`npm install`).
- Un video subido a Google Drive compartido como **"Cualquier persona con el enlace" → Lector**.
  Copiar el enlace con **Compartir → Copiar enlace**.

## Configurar el video

1. Abrir `src/data/videos.ts`.
2. Pegar el enlace tal cual en `driveUrl` (ver formatos aceptados en
   [contracts/ui-components.md](./contracts/ui-components.md)).
3. Reemplazar los textos marcados con "Pendiente:" (título, introducción, resumen).

No hay que tocar ningún componente (SC-006).

## Verificación automática

```bash
npm run lint
npm run format:check
npm run typecheck
npm test
```

Esperado: todo en verde, incluidas las pruebas de `src/utils/drive.test.ts`,
`VideoPlayer.test.tsx`, `VideoFallbackLink.test.tsx`, `VideoPage.test.tsx`,
`data/__tests__/videos.test.ts` y `Navbar.test.tsx` (5 opciones, "Video" activa en `/video`).

## Verificación del bundle (FR-026, SC-007)

```bash
npm run build
```

Esperado: aparece un chunk separado para `VideoPage`. Con `npm run preview`, abrir `/` y revisar
la pestaña Red de DevTools: **ninguna** petición a `drive.google.com` ni al chunk de Video. Navegar
a `/video`: se descarga el chunk y luego el iframe de Drive.

## Verificación manual (`npm run preview`)

| # | Escenario | Esperado |
|---|-----------|----------|
| 1 | Navbar en 320, 768, 1024 y 1440 px | Orden Inicio, Problemáticas, Actividades, ODS, Video; sin cortes ni scroll horizontal |
| 2 | Activar "Video" con mouse, toque (menú móvil) y Enter | Llega a `/video`; opción resaltada; menú móvil se cierra |
| 3 | Recargar `/video` | La página carga sin error |
| 4 | Entrar a `/video` con red "Slow 3G" | Caja 16:9 con skeleton; al cargar no se desplaza el contenido |
| 5 | Reproducir, pausar, barra de progreso, volumen, pantalla completa | Todo funciona dentro de la página; el video no arranca solo |
| 6 | Solo teclado | Tab llega al reproductor (foco visible) y luego al enlace de respaldo |
| 7 | Lector de pantalla (NVDA/VoiceOver) | Anuncia "Video del proyecto: …" en el iframe y "(abre en una pestaña nueva)" en el enlace |
| 8 | Enlace de respaldo | Abre `…/file/d/{ID}/view` en pestaña nueva; el sitio sigue abierto |
| 9 | Reproducir y navegar a Inicio | El sonido se detiene |
| 10 | `driveUrl = ''` | Mensaje "El video no está disponible por ahora"; sin enlace de respaldo; título y resumen visibles |
| 11 | `driveUrl = 'https://youtube.com/watch?v=x'` y enlace de carpeta de Drive | Mismo mensaje amable; sin errores en pantalla ni en consola |
| 12 | `prefers-reduced-motion: reduce` (DevTools → Rendering) | Skeleton sin animación; sin animación de entrada |

### Entornos del reproductor real

Repetir los escenarios 4, 5 y 8 en:

- **Ventana de incógnito** (sin sesión de Google): el video se reproduce.
- **Chrome escritorio** y **Safari en iPhone** (pantalla completa nativa en iOS).
- **Navegador con dos cuentas de Google abiertas**: el video se reproduce sin pedir elegir cuenta.
  Si Drive muestra "Necesitas acceso", revisar los permisos del archivo; el enlace de respaldo
  permite abrirlo en Drive.

Registrar resultados (fecha, navegador, OK/falla) al final de este archivo o en el PR.

## Despliegue

Si el hosting añade una cabecera `Content-Security-Policy`, debe incluir
`frame-src https://drive.google.com`. Vercel, Netlify y GitHub Pages no la añaden por defecto
(documentado en el README).

## Resultados: contraste (T036, 2026-12-08)

| Texto / fondo | Tokens | Ratio | AA (≥ 4.5) |
|---------------|--------|-------|------------|
| Enlace de respaldo / fondo de página | `--color-text-muted` (earth) / `--color-bg` (cream) | 5.16 | ✅ |
| Enlace de respaldo en hover | `--color-link` (forest) / cream | 6.78 | ✅ |
| Título "no disponible" | `--color-heading` (forest) / `--color-bg-alt` | 6.03 | ✅ |
| Texto "no disponible" | `--color-text` (ink) / `--color-bg-alt` | 11.22 | ✅ |
| Resumen | ink / `--color-mint` | 12.60 | ✅ |
| Título del resumen | forest / `--color-mint` | 6.77 | ✅ |

## Resultados: bundle (T034, 2026-12-08)

`npm run build` genera `VideoPage-*.js` (4.17 kB, 1.94 kB gzip) separado del chunk inicial; solo ese
chunk contiene referencias a `drive.google.com`.
