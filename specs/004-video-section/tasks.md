---

description: "Task list for the Video section (Google Drive player)"
---

# Tasks: Sección "Video" con reproductor del video del proyecto

**Input**: Design documents from `/specs/004-video-section/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/ui-components.md, quickstart.md

**Tests**: INCLUDED. Required by constitution principle VIII and requested explicitly in the plan
input (`extractDriveFileId`, `VideoPlayer` valid/invalid, fallback link, Navbar). Write each
story's tests first and confirm they fail before implementing.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: US1 = Reproductor dentro de la página (P1), US2 = Opción "Video" en la navbar (P1),
  US3 = Título, introducción, resumen y enlace de respaldo (P2), US4 = Estados de carga y error
  (P2), US5 = Cambiar el video con un solo dato (P3)

## Global conventions (apply to every task)

- Single frontend project at repository root (`src/`). Tests colocated as `*.test.ts(x)`; data
  tests in `src/data/__tests__/`. Page tests render inside `MemoryRouter`.
- Code, identifiers, comments and commits in English; every user-visible string (including
  `title`, `aria-*` and hidden text) in Spanish (es-CO).
- Components consume only CSS variables from `src/styles/tokens.css`: no literal colors, spacing,
  radii, shadows or durations in `*.module.css` or inline styles (constitution V).
- No editorial content inside components: video texts in `src/data/videos.ts`, interface strings in
  `src/data/ui.ts` under `ui.video` (constitution II).
- **Drive URLs are built only with `getDrivePreviewUrl` / `getDriveViewUrl` from
  `src/utils/drive.ts`**, always from an id returned by `extractDriveFileId`. Never put
  `video.driveUrl` directly in an `src` or `href` (research R3).
- No new dependencies. Icons from `lucide-react` (already installed): `ExternalLink`, `VideoOff`.
- Do not change any visible text in Inicio, Problemáticas, Actividades or ODS (FR-027).
- Breakpoints: tablet `min-width: 40rem`, desktop `min-width: 64rem` (documented in tokens.css).
- Every task ends with `npm run lint && npm run typecheck` passing for the touched files.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Confirm a green baseline.

- [X] T001 Run `npm run lint && npm run format:check && npm run typecheck && npm test` on the current branch and record that the baseline is green before any change (no file changes)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Type, tokens, interface strings, data, Drive utility and the lazy page shell.
**No user story can start until this phase is complete.**

### Tests (write first, must fail)

- [X] T002 [P] Create `src/utils/drive.test.ts` covering every row of the table in `specs/004-video-section/contracts/ui-components.md`: the 5 valid formats (`/file/d/ID/view?usp=sharing`, `/file/d/ID/preview`, `open?id=ID`, `uc?id=ID&export=download`, bare ID) and the padded-with-spaces URL return the id; `''`, `'   '`, another domain, `drive.google.com.evil.com`, `javascript:alert(1)`, a `/drive/folders/ID` link, an id shorter than 10 chars and an id with characters outside `[A-Za-z0-9_-]` return `null`; the function never throws. Also assert `getDrivePreviewUrl('1AbCdEfGhIjK') === 'https://drive.google.com/file/d/1AbCdEfGhIjK/preview'` and `getDriveViewUrl('1AbCdEfGhIjK') === 'https://drive.google.com/file/d/1AbCdEfGhIjK/view'`
- [X] T003 [P] Create `src/data/__tests__/videos.test.ts`: `videos` has at least 1 item; ids are unique kebab-case (`/^[a-z0-9]+(-[a-z0-9]+)*$/`); `title`, `intro` and `summary` are non-empty after trim; `driveUrl` is a string (may be `''`); `videoPageContent.title` and `videoPageContent.subtitle` are non-empty

### Implementation

- [X] T004 [P] Create `src/types/video.ts` with `export interface Video { id: string; title: string; intro: string; summary: string; driveUrl: string }` and the JSDoc from `data-model.md` ("Empty = not configured" on `driveUrl`); add `export type * from './video';` to `src/types/index.ts`
- [X] T005 [P] Add to `src/styles/tokens.css`, in a new block `/* ---- 004 Video section ---- */`: `--video-aspect: 16 / 9;` and `--video-max-width: 60rem; /* ≈ 960px reading width */`
- [X] T006 [P] Add `video` to `ui` in `src/data/ui.ts` with exactly: `loading: 'Cargando video…'`, `unavailableTitle: 'El video no está disponible por ahora'`, `unavailableText: 'Estamos preparando el video del proyecto. Mientras tanto, puedes leer el resumen más abajo.'`, `fallbackLink: '¿No se reproduce? Ábrelo en Google Drive'`, `newTab: '(abre en una pestaña nueva)'`, `playerTitle: (title: string) => \`Video del proyecto: ${title}\``, `summaryTitle: 'Resumen del video'`
- [X] T007 Create `src/data/videos.ts` (depends on T004): export `videoPageContent = { title: 'Video', subtitle: '<one neutral sentence inviting to watch the project video>' }` and `videos: Video[]` with one item `{ id: 'video-proyecto', title: 'Pendiente: título del video', intro: 'Pendiente: escribir una breve introducción sobre de qué trata el video.', summary: 'Pendiente: describir el contenido del video (propósito y momentos principales) para quien no pueda reproducirlo.', driveUrl: '' }`; put a comment above `driveUrl`: `// Pendiente: pegar aquí el enlace de Google Drive ("Compartir" → "Copiar enlace"). El archivo debe estar compartido como "Cualquier persona con el enlace".` Do not invent video content (research R10). T003 must pass
- [X] T008 Implement `src/utils/drive.ts` per `contracts/ui-components.md` and research R2/R3: `extractDriveFileId(input: string): string | null` trims the input; if it matches `/^[A-Za-z0-9_-]{10,}$/` it is a bare id; otherwise parse with `new URL()` inside `try/catch` (catch → `null`), require `protocol` `https:` or `http:` and `hostname === 'drive.google.com'` exactly, take the id from the path segment after `/file/d/` or from `searchParams.get('id')`, and return it only if it matches `/^[A-Za-z0-9_-]{10,}$/`. `getDrivePreviewUrl(id)` → `` `https://drive.google.com/file/d/${encodeURIComponent(id)}/preview` ``; `getDriveViewUrl(id)` → same with `/view`. Add a JSDoc stating these are the only allowed builders of Drive URLs. T002 must pass
- [X] T009 Create the page shell `src/pages/Video/VideoPage.tsx` + `src/pages/Video/VideoPage.module.css` (depends on T006, T007): `export function VideoPage()` renders `<div className={styles.page}>` with a `<header className={\`container ${styles.header}\`}>` holding `<SectionTitle as="h1" title={videoPageContent.title} subtitle={videoPageContent.subtitle} />`, followed by `videos.map(video => <section key={video.id} aria-labelledby={\`${video.id}-title\`} className={styles.video}>…</section>)` with an `h2` (`id={\`${video.id}-title\`}`) showing `video.title`. CSS: `.video { max-width: var(--video-max-width); margin-inline: auto; padding-inline: var(--gutter); }` (100 % width on mobile, centered on desktop, FR-024) and vertical spacing with `--space-*` tokens, mirroring `src/pages/Sdg/SdgPage.module.css`
- [X] T010 Create `src/pages/Video/LazyVideoPage.tsx` (depends on T009) copying the pattern of `src/pages/Sdg/LazySdgPage.tsx`: `export const LazyVideoPage = lazy(() => import('./VideoPage').then((module) => ({ default: module.VideoPage })));` with the comment "Video page loaded on demand so the player does not add weight to the initial bundle."

**Checkpoint**: `npm test` green for T002/T003; `VideoPage` renders title and the video `h2`.

---

## Phase 3: User Story 1 - Ver el video dentro del sitio (Priority: P1) 🎯 MVP

**Goal**: A 16:9 player embedding the Drive `/preview` viewer, no autoplay, accessible title,
reachable with the keyboard.

**Independent Test**: with a valid `driveUrl`, open the page and check the iframe (`/preview` URL,
`title`, `allow`, `allowFullScreen`, no `sandbox`); manually play, pause, seek, change volume and go
fullscreen without leaving the site.

### Tests for User Story 1 (write first, must fail)

- [X] T011 [P] [US1] Create `src/components/VideoPlayer/VideoPlayer.test.tsx` with a fixture `Video` whose `driveUrl` is `'https://drive.google.com/file/d/1AbCdEfGhIjK/view?usp=sharing'`: exactly one `iframe` is rendered with `src === 'https://drive.google.com/file/d/1AbCdEfGhIjK/preview'`, `title === 'Video del proyecto: <fixture title>'`, `loading="lazy"`, `allow="autoplay; fullscreen; picture-in-picture"`, the `allowfullscreen` attribute present and **no** `sandbox` attribute; the `src` contains no `autoplay` parameter (FR-011); the iframe is inside an element with the player container class

### Implementation for User Story 1

- [X] T012 [US1] Create `src/components/VideoPlayer/VideoPlayer.tsx` + `VideoPlayer.module.css`: `interface VideoPlayerProps { video: Video }`; `const fileId = extractDriveFileId(video.driveUrl)`; if `fileId === null` return `null` for now (replaced in US4); otherwise render `<div className={styles.frame}>` containing `<iframe className={styles.iframe} src={getDrivePreviewUrl(fileId)} title={ui.video.playerTitle(video.title)} loading="lazy" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />`. CSS: `.frame { position: relative; width: 100%; aspect-ratio: var(--video-aspect); border-radius: var(--radius-card); overflow: hidden; box-shadow: var(--shadow-md); background: var(--color-bg-alt); }`, `.frame:focus-within { outline: var(--focus-ring-width) solid var(--color-focus); outline-offset: var(--focus-ring-offset); }`, `.iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }`. T011 must pass
- [X] T013 [US1] In `src/pages/Video/VideoPage.tsx`, render `<VideoPlayer video={video} />` inside each video `section`, right after the `h2`
- [X] T014 [US1] Create `src/pages/Video/VideoPage.test.tsx` (render `VideoPage` in `MemoryRouter`, mocking `../../data/videos` with `vi.mock` to provide a valid `driveUrl`): one `h1` with `videoPageContent.title`, one `h2` per video, and one iframe whose title is `Video del proyecto: …`

**Checkpoint**: US1 independently functional (render `VideoPage` directly or via `/video` once US2 lands).

---

## Phase 4: User Story 2 - Opción "Video" en la navbar (Priority: P1)

**Goal**: "Video" after "ODS" in the central route config; active state, mobile menu and keyboard
work as for the other options; `/video` loads on demand.

**Independent Test**: from any page, desktop and mobile, activate "Video" with mouse, touch and
keyboard; it navigates to `/video`, is marked active, and the navbar does not break at 320–1440 px.

### Tests for User Story 2 (write first, must fail)

- [X] T015 [P] [US2] Update `src/components/Navbar/Navbar.test.tsx`: change the expected labels to `['Inicio', 'Problemáticas', 'Actividades', 'ODS', 'Video']`; add a test that `renderNavbar('/video')` gives the "Video" link `aria-current="page"` and "ODS" none; add a test that opening the mobile menu shows "Video" after "ODS" and activating it closes the menu (follow the existing mobile-menu test)
- [X] T016 [P] [US2] Update `src/config/routes.test.ts`: there is a route with `id: 'video'`, `path: '/video'`, `label: 'Video'`, `showInNav: true`, placed immediately after the `sdg` route

### Implementation for User Story 2

- [X] T017 [US2] In `src/config/routes.tsx`, import `LazyVideoPage` from `../pages/Video/LazyVideoPage` and append `{ id: 'video', path: '/video', label: 'Video', element: <LazyVideoPage />, showInNav: true }` right after the `sdg` entry. Do not touch `Navbar.tsx` nor `App.tsx` (constitution III). T015 and T016 must pass
- [ ] T018 [US2] Manually check the navbar at 320, 640, 720, 768, 1024 and 1440 px (`npm run dev`): no overlap, clipping or horizontal scroll (FR-003, SC-008). Only if the links wrap badly between 640 and ~720 px, adjust `gap`/padding in `src/components/Navbar/Navbar.module.css` using spacing tokens only (research R7); otherwise no file changes
- [X] T019 [US2] Verify direct entry and reload: `npm run build && npm run preview`, open `/video` directly and reload it; it renders without error (FR-004). No file changes expected (`vercel.json`, `public/_redirects` and `scripts/copy-404.mjs` already rewrite every path)

**Checkpoint**: US1 + US2 = MVP. The video is reachable from the navbar and plays in-page.

---

## Phase 5: User Story 3 - Título, introducción, resumen y enlace de respaldo (Priority: P2)

**Goal**: Context before the player, text summary after it, and a discreet "¿No se reproduce?
Ábrelo en Google Drive" link opening `/view` in a new tab.

**Independent Test**: open the page; intro above and summary below the player are visible in
Spanish; the fallback link points to `…/file/d/{ID}/view`, opens in a new tab and announces it.

### Tests for User Story 3 (write first, must fail)

- [X] T020 [P] [US3] Create `src/components/VideoFallbackLink/VideoFallbackLink.test.tsx`: with `fileId="1AbCdEfGhIjK"` renders one link whose accessible name contains `¿No se reproduce? Ábrelo en Google Drive` and `(abre en una pestaña nueva)`, `href === 'https://drive.google.com/file/d/1AbCdEfGhIjK/view'`, `target="_blank"`, and `rel` containing both `noopener` and `noreferrer`
- [X] T021 [P] [US3] Extend `src/pages/Video/VideoPage.test.tsx`: the intro text appears before the iframe and the "Resumen del video" `h3` plus the summary text appear after it (use `compareDocumentPosition`); with a valid `driveUrl` the fallback link is present right after the player (FR-005 order: title, intro, player, fallback link, summary)

### Implementation for User Story 3

- [X] T022 [P] [US3] Create `src/components/VideoFallbackLink/VideoFallbackLink.tsx` + `VideoFallbackLink.module.css`: `interface VideoFallbackLinkProps { fileId: string }` (already validated); render `<p className={styles.wrapper}><a className={styles.link} href={getDriveViewUrl(fileId)} target="_blank" rel="noopener noreferrer">{ui.video.fallbackLink} <ExternalLink aria-hidden="true" className={styles.icon} /><span className="sr-only"> {ui.video.newTab}</span></a></p>`. CSS: discreet (`font-size: var(--fs-sm)`, `color: var(--color-text-muted)`, underline, `text-align: center` from tablet up), icon `width/height: 1em`, `:focus-visible` outline with `--focus-ring-width` / `--color-focus` / `--focus-ring-offset`, hover color `--color-link`. T020 must pass
- [X] T023 [US3] In `src/components/VideoPlayer/VideoPlayer.tsx`, when `fileId` is valid render `<VideoFallbackLink fileId={fileId} />` right after the `.frame` div (wrap both in a fragment or a wrapper `div`); keep returning `null` when invalid (FR-021)
- [X] T024 [US3] In `src/pages/Video/VideoPage.tsx`, render per video: `h2` title → `<p className={styles.intro}>{video.intro}</p>` → `<VideoPlayer />` → `<div className={styles.summary}><h3>{ui.video.summaryTitle}</h3><p>{video.summary}</p></div>`; split `intro`/`summary` on blank lines (`\n\n`) into separate `<p>` elements so the data can hold up to 2 short paragraphs. Style `.intro` and `.summary` in `VideoPage.module.css` with `max-width: var(--measure)`, `--fs-md`/`--lh-body`, `--space-*` margins; `.summary` on a soft surface (`--color-mint` or `--color-surface`, `--radius-card`, `--space-6` padding). Apply `useReveal` to the section container with the existing `reveal`/`isRevealed` global classes (no animation under reduced motion). T021 must pass

**Checkpoint**: US3 works on top of US1; the summary is readable without playing the video.

---

## Phase 6: User Story 4 - Estados de carga y error (Priority: P2)

**Goal**: Same-size 16:9 skeleton while loading (no layout shift), friendly message instead of the
player when the link is empty or invalid, no technical errors.

**Independent Test**: with a valid link, the skeleton is visible until the iframe `load` event;
with `''`, a YouTube URL or a Drive folder link, the message is shown, no iframe and no fallback
link, and title/intro/summary remain.

### Tests for User Story 4 (write first, must fail)

- [X] T025 [P] [US4] Extend `src/components/VideoPlayer/VideoPlayer.test.tsx`: (a) valid link → an element with `role="status"` and accessible text `Cargando video…` is present before load; after `fireEvent.load(iframe)` it is gone and the iframe is still there; (b) for each of `''`, `'https://youtube.com/watch?v=x'`, `'https://drive.google.com/drive/folders/1AbCdEfGhIjK'`, `'javascript:alert(1)'`: no `iframe` in the DOM, no link to drive.google.com, a `role="status"` element containing `El video no está disponible por ahora`, and the raw `driveUrl` text never appears in the output
- [X] T026 [P] [US4] Create `src/components/VideoUnavailable/VideoUnavailable.test.tsx`: renders `role="status"` with `ui.video.unavailableTitle` and `ui.video.unavailableText`; the icon is `aria-hidden`
- [X] T027 [P] [US4] Extend `src/pages/Video/VideoPage.test.tsx` with a `vi.mock` of `../../data/videos` where `driveUrl: ''`: the `h1`, the video `h2`, the intro and the summary are still rendered, together with the unavailable message, and there is no iframe (FR-020, US4 scenario 5)

### Implementation for User Story 4

- [X] T028 [P] [US4] Create `src/components/VideoUnavailable/VideoUnavailable.tsx` + `VideoUnavailable.module.css` (no props): `<div role="status" className={styles.box}><VideoOff aria-hidden="true" className={styles.icon} /><p className={styles.title}>{ui.video.unavailableTitle}</p><p className={styles.text}>{ui.video.unavailableText}</p></div>`. CSS: same box as the player — `width: 100%; aspect-ratio: var(--video-aspect); border-radius: var(--radius-card); background: var(--color-bg-alt);` border `var(--border-width) dashed var(--color-border-strong)`, centered flex column, `--space-*` padding/gap, title in `--font-heading` / `--color-heading`, text `--color-text`; on very narrow screens allow the box to grow (`min-height` with `aspect-ratio`, no clipped text). T026 must pass
- [X] T029 [US4] In `src/components/VideoPlayer/VideoPlayer.tsx`: replace the invalid-id `return null` with `return <VideoUnavailable />`; add `const [loaded, setLoaded] = useState(false)` and `onLoad={() => setLoaded(true)}` on the iframe; while `!loaded`, render inside `.frame` (above the iframe) `<div role="status" className={styles.skeleton} data-animated={!reducedMotion}><span className="sr-only">{ui.video.loading}</span></div>` using `const reducedMotion = useReducedMotion()`. Reset `loaded` to `false` when `fileId` changes (`key={fileId}` on the frame or an effect). CSS in `VideoPlayer.module.css`: `.skeleton { position: absolute; inset: 0; z-index: 1; background: var(--color-bg-alt); display: grid; place-items: center; }` with a spinner/pulse built from tokens (`--color-accent-decor`, `--radius-pill`), the animation applied only to `[data-animated='true']` and also disabled inside `@media (prefers-reduced-motion: reduce)`; add a `@keyframes` local to the module. T025 and T027 must pass

**Checkpoint**: All error/loading paths covered; no layout shift (box reserved from first render).

---

## Phase 7: User Story 5 - Cambiar el video con un solo dato (Priority: P3)

**Goal**: Replacing `driveUrl` is the only change needed to switch videos; documented for the team.

**Independent Test**: replace `driveUrl` with another valid Drive link; player and fallback link
switch with no other file changes.

### Tests for User Story 5 (write first, must fail)

- [X] T030 [P] [US5] Extend `src/components/VideoPlayer/VideoPlayer.test.tsx`: `rerender` the player with a second fixture whose `driveUrl` uses another format (`https://drive.google.com/open?id=9ZyXwVuTsRqP`); the iframe `src` becomes `…/file/d/9ZyXwVuTsRqP/preview`, the fallback link `href` becomes `…/file/d/9ZyXwVuTsRqP/view`, and the loading skeleton shows again until the new `load` event

### Implementation for User Story 5

- [X] T031 [US5] Add a section `## Cambiar el video` to `README.md` (after "Editar el contenido"): steps "Subir el video a Drive → Compartir → 'Cualquier persona con el enlace' (Lector) → Copiar enlace → pegarlo en `driveUrl` de `src/data/videos.ts`"; list the accepted link formats from `contracts/ui-components.md`; explain that an empty or invalid link shows "El video no está disponible por ahora"; where to edit title, intro and summary (`src/data/videos.ts`, blank line = new paragraph); and that no component needs to change
- [X] T032 [US5] In `README.md` → "## Despliegue", add: "Si el hosting o un proxy añade la cabecera `Content-Security-Policy`, debe incluir `frame-src https://drive.google.com` (y en `child-src` si existe) para que el reproductor funcione. Vercel, Netlify y GitHub Pages no la añaden por defecto." (research R8). Also add `specs/004-video-section/` to "## Documentación del proyecto"

**Checkpoint**: All user stories complete.

---

## Phase 8: Polish & Cross-Cutting Concerns

- [X] T033 Run `npm run format && npm run lint && npm run typecheck && npm test`; fix any issue in the touched files
- [X] T034 Bundle check (FR-026, SC-007): `npm run build` shows a separate chunk for `VideoPage`; with `npm run preview`, open `/`, `/problematicas`, `/actividades` and `/ods` and confirm in DevTools → Network that there are no requests to `drive.google.com` nor to the Video chunk
- [X] T035 Grep the new files (`src/components/Video*`, `src/pages/Video/`) for literal colors/sizes (`#`, `rgb(`, `px` outside media queries) and for hard-coded Spanish strings; all must come from tokens / `src/data` (constitution II, V)
- [X] T036 Contrast check (SC-010): verify fallback link (`--color-text-muted` on page background), unavailable title/text on `--color-bg-alt`, and summary text on its surface reach WCAG AA (≥ 4.5:1); note values in `specs/004-video-section/quickstart.md`
- [ ] T037 Manual validation with a real shared Drive video: temporarily set a real `driveUrl` locally and run all scenarios 1–12 of `specs/004-video-section/quickstart.md` plus the "Entornos del reproductor real" (incognito, Chrome desktop, Safari iOS, two Google accounts); append a results table (date, browser, OK/fail) at the end of `specs/004-video-section/quickstart.md`. Keep `driveUrl` as provided by the team (or `''`) in the committed data
- [X] T038 Confirm no visible-text changes outside the feature: `git diff main -- src/data/slides.ts src/data/project.ts src/data/activities.ts src/data/problems.ts src/data/sdg.ts` is empty (FR-027)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: no dependencies.
- **Foundational (Phase 2)**: depends on Setup; blocks all stories. Inside: T004 → T007 → T009 → T010; T006 → T009; T002 → T008; T003 → T007.
- **US1 (Phase 3)**: depends on Foundational.
- **US2 (Phase 4)**: depends on Foundational (T010). Independent from US1 (the route works with the page shell), but the MVP needs both.
- **US3 (Phase 5)**: depends on US1 (T012) because it extends `VideoPlayer.tsx`.
- **US4 (Phase 6)**: depends on US1 (T012); run after US3 to avoid conflicting edits in `VideoPlayer.tsx`.
- **US5 (Phase 7)**: T030 depends on US3 + US4 (asserts fallback link and skeleton); T031/T032 only on Foundational.
- **Polish (Phase 8)**: after all stories.

### Shared-file sequencing

- `src/components/VideoPlayer/VideoPlayer.tsx`: T012 → T023 → T029 (never in parallel).
- `src/components/VideoPlayer/VideoPlayer.test.tsx`: T011 → T025 → T030.
- `src/pages/Video/VideoPage.tsx`: T009 → T013 → T024.
- `src/pages/Video/VideoPage.test.tsx`: T014 → T021 → T027.
- `README.md`: T031 → T032.

### Parallel Opportunities

- Phase 2: T002, T003, T004, T005, T006 in parallel.
- After Foundational: US1 (T011–T014) and US2 (T015–T019) in parallel (different files).
- US3: T020, T021, T022 in parallel; US4: T025, T026, T027, T028 in parallel.
- T031/T032 (docs) can be done any time after Phase 2.

---

## Parallel Example: Foundational

```text
Task: "T002 Create src/utils/drive.test.ts"
Task: "T003 Create src/data/__tests__/videos.test.ts"
Task: "T004 Create src/types/video.ts"
Task: "T005 Add video tokens to src/styles/tokens.css"
Task: "T006 Add ui.video strings to src/data/ui.ts"
```

## Parallel Example: User Story 4

```text
Task: "T025 Extend VideoPlayer.test.tsx with loading/invalid cases"
Task: "T026 Create VideoUnavailable.test.tsx"
Task: "T027 Extend VideoPage.test.tsx with empty driveUrl"
Task: "T028 Create VideoUnavailable component"
```

---

## Implementation Strategy

### MVP First (US1 + US2)

1. Phase 1 + Phase 2.
2. US1 (player) and US2 (navbar) → the video plays in-page from the "Video" option.
3. **Stop and validate** with a real Drive link (quickstart scenarios 1–3, 5, 6).

### Incremental Delivery

1. MVP (US1 + US2).
2. US3: context, summary and fallback link.
3. US4: skeleton and friendly error state.
4. US5: README for editors + CSP note.
5. Polish: bundle, contrast, manual cross-browser checks.

### Notes

- [P] = different files, no dependency on incomplete tasks.
- Write the tests of each story first and see them fail.
- jsdom does not load the Drive iframe; real playback is verified manually (T037).
- Commit after each phase with an English message.
