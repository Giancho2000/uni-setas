import type { Video } from '../types';

/** Heading of the Video page (h1). */
export const videoPageContent = {
  title: 'Video',
  subtitle: 'Conoce el proyecto en video.',
};

/**
 * Project videos. To change the video, replace only `driveUrl`; no component needs to change.
 * A blank line inside `intro` or `summary` starts a new paragraph.
 */
export const videos: Video[] = [
  {
    id: 'video-proyecto',
    title: 'Grupo Setas Orellanas',
    intro: 'Este video es una recopilacion de la aplicacion del proyecto solidario de huertas comunitarias de frutas, verduras o plantas medicinales.',
    //summary:
    //'Pendiente: describir el contenido del video (propósito y momentos principales) para quien no pueda reproducirlo.',
    // Pendiente: pegar aquí el enlace de Google Drive ("Compartir" → "Copiar enlace").
    // El archivo debe estar compartido como "Cualquier persona con el enlace".
    driveUrl: 'https://drive.google.com/file/d/1fVJeKa7uRj-hoHTsDqfgNrjFJM0wiK6s/view?usp=drive_link',
  },
];
