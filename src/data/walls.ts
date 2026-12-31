import { WallDef } from '../types/architecture';
import { SITE_CONFIG } from './siteConfig';

const H = SITE_CONFIG.clearHeight;
const TE = SITE_CONFIG.exteriorWallThickness; // 0.15 m
const TI = SITE_CONFIG.interiorWallThickness; // 0.12 m

/**
 * Muros definidos por su línea de eje (centerline) con espesores reales.
 * Todos los muros perimetrales quedan estrictamente dentro de [0..6.00] × [0..15.00].
 *
 * Referencias clave de ejes:
 * - X perimetral izq: 0.075 (ocupa 0.00..0.15)
 * - X perimetral der: 5.925 (ocupa 5.85..6.00)
 * - Y fachada: 0.075 (ocupa 0.00..0.15)
 * - Y fondo: 14.925 (ocupa 14.85..15.00)
 * - X cochera/galería: 3.075 (ocupa 3.00..3.15, t=0.15)
 * - Y fondo cochera: 5.775 (ocupa 5.70..5.85, t=0.15)
 * - X galería/escalera: 4.84 (ocupa 4.78..4.90, t=0.12)
 * - Y división social/privada: 9.06 (ocupa 9.00..9.12, t=0.12)
 * - X pasadizo/dorm2: 1.21 (ocupa 1.15..1.27, t=0.12)
 * - X dorms/franja der: 3.89 (ocupa 3.83..3.95, t=0.12)
 * - Y baño común/patio: 10.58 (ocupa 10.52..10.64, t=0.12)
 * - Y dorm2/dorm principal: 11.71 (ocupa 11.65..11.77, t=0.12)
 * - Y patio/baño privado: 12.74 (ocupa 12.68..12.80, t=0.12)
 */
export const WALLS: WallDef[] = [
  // === PERÍMETRO (MEDIANEROS + FACHADA) ===
  {
    id: 'w-facade',
    label: 'Muro Fachada Principal (Y=0.00)',
    group: 'facade',
    x1: 0.0,
    y1: 0.075,
    x2: 6.0,
    y2: 0.075,
    thickness: TE,
    height: SITE_CONFIG.floorToFloor + SITE_CONFIG.parapetHeight,
    color: '#ece8e1',
  },
  {
    id: 'w-left',
    label: 'Muro Medianero Izquierdo (X=0.00)',
    group: 'perimeter',
    x1: 0.075,
    y1: 0.15,
    x2: 0.075,
    y2: 14.85,
    thickness: TE,
    height: H,
    color: '#f3f1ed',
  },
  {
    id: 'w-right',
    label: 'Muro Medianero Derecho (X=6.00)',
    group: 'perimeter',
    x1: 5.925,
    y1: 0.15,
    x2: 5.925,
    y2: 14.85,
    thickness: TE,
    height: H,
    color: '#f3f1ed',
  },
  {
    id: 'w-rear',
    label: 'Muro Medianero Posterior (Y=15.00)',
    group: 'perimeter',
    x1: 0.0,
    y1: 14.925,
    x2: 6.0,
    y2: 14.925,
    thickness: TE,
    height: H,
    color: '#f3f1ed',
  },

  // === COCHERA ===
  {
    id: 'w-garage-side',
    label: 'Muro Divisorio Cochera / Galería',
    group: 'garage',
    x1: 3.075,
    y1: 0.15,
    x2: 3.075,
    y2: 5.85,
    thickness: TE,
    height: H,
    color: '#f5f3ef',
  },
  {
    id: 'w-garage-back',
    label: 'Muro Posterior Cochera / Sala (con ventana alta)',
    group: 'garage',
    x1: 0.15,
    y1: 5.775,
    x2: 3.0,
    y2: 5.775,
    thickness: TE,
    height: H,
    color: '#f5f3ef',
  },

  // === ESCALERA ABIERTA (SOLO PASAMANO) + CERRAMIENTO DE BAÑO BAJO TRAMO ALTO (AL RAS DE COCHERA Y=5.85) ===
  {
    id: 'w-understair-side',
    label: 'Tabique Lateral Baño bajo Escalera',
    group: 'stair',
    x1: 4.84,
    y1: 4.23,
    x2: 4.84,
    y2: 5.85,
    thickness: TI,
    height: 2.15,
    color: '#f5f3ef',
  },
  {
    id: 'w-understair-front',
    label: 'Tabique Frontal Baño bajo Escalera',
    group: 'stair',
    x1: 4.84,
    y1: 4.17,
    x2: 5.85,
    y2: 4.17,
    thickness: TI,
    height: 1.55,
    color: '#f5f3ef',
  },
  {
    id: 'w-understair-back',
    label: 'Tabique Posterior Baño bajo Escalera / Cocina',
    group: 'stair',
    x1: 4.84,
    y1: 5.79,
    x2: 5.85,
    y2: 5.79,
    thickness: TI,
    height: H,
    color: '#f5f3ef',
  },
  {
    id: 'w-hall-social',
    label: 'Tabique de Ingreso a Sala / Comedor / Cocina',
    group: 'interior',
    x1: 3.15,
    y1: 5.79,
    x2: 4.84,
    y2: 5.79,
    thickness: TI,
    height: H,
    color: '#f5f3ef',
  },

  // === ZONA PRIVADA (DIVISIÓN SOCIAL-PRIVADA Y AMBIENTES) ===
  {
    id: 'w-social-private',
    label: 'Muro Divisorio Zona Social / Privada',
    group: 'interior',
    x1: 1.15,
    y1: 9.06,
    x2: 5.85,
    y2: 9.06,
    thickness: TI,
    height: H,
    color: '#f5f3ef',
  },
  {
    id: 'w-hall-dorm2',
    label: 'Tabique Pasadizo / Dormitorio 2',
    group: 'interior',
    x1: 1.21,
    y1: 9.12,
    x2: 1.21,
    y2: 11.77,
    thickness: TI,
    height: H,
    color: '#f5f3ef',
  },
  {
    id: 'w-dorms-service',
    label: 'Tabique Dormitorios / Servicios y Patio de Luz',
    group: 'interior',
    x1: 3.89,
    y1: 9.12,
    x2: 3.89,
    y2: 14.85,
    thickness: TI,
    height: H,
    color: '#f5f3ef',
  },
  {
    id: 'w-bath-patio',
    label: 'Tabique Baño Común / Patio de Luz',
    group: 'interior',
    x1: 3.95,
    y1: 10.58,
    x2: 5.85,
    y2: 10.58,
    thickness: TI,
    height: H,
    color: '#f5f3ef',
  },
  {
    id: 'w-dorm2-master',
    label: 'Tabique Dormitorio 2 / Dormitorio Principal',
    group: 'interior',
    x1: 0.15,
    y1: 11.71,
    x2: 3.83,
    y2: 11.71,
    thickness: TI,
    height: H,
    color: '#f5f3ef',
  },
  {
    id: 'w-patio-masterbath',
    label: 'Tabique Patio de Luz / Baño Privado Accesible',
    group: 'interior',
    x1: 3.95,
    y1: 12.74,
    x2: 5.85,
    y2: 12.74,
    thickness: TI,
    height: H,
    color: '#f5f3ef',
  },
];
