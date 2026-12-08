import { lazy } from 'react';

/** Video page loaded on demand so the player does not add weight to the initial bundle. */
export const LazyVideoPage = lazy(() =>
  import('./VideoPage').then((module) => ({ default: module.VideoPage })),
);
