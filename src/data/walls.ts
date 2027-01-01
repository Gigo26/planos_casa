import { WallDef } from '../types/architecture';
import { SITE_CONFIG } from './siteConfig';

const H = SITE_CONFIG.clearHeight;
const TE = SITE_CONFIG.exteriorWallThickness; // 0.15 m
const TI = SITE_CONFIG.interiorWallThickness; // 0.12 m

/**
 * Muros perimetrales (6.00 × 15.00 m) + Bloque posterior rectangular:
 * - Cuarto Pequeño (fondo izq): X=0.15..2.75, Y=12.35..14.85
 * - Patio Pequeño (izq-centro): X=0.15..2.75, Y=9.28..12.23
 * - Baño Común Completo (der-medio): X=2.87..5.85, Y=9.28..10.58
 * - Cuarto Grande (fondo der): X=2.87..5.85, Y=10.70..14.85
 */
export const WALLS: WallDef[] = [
  // === PERÍMETRO (6.00 × 15.00 m) ===
  {
    id: 'w-facade',
    label: 'Muro Frontal / Fachada (Y=0.00)',
    group: 'facade',
    x1: 0.0,
    y1: 0.075,
    x2: 6.0,
    y2: 0.075,
    thickness: TE,
    height: H,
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

  // === MURO TRANSVERSAL DETRÁS DE COCHERA (Y=6.225 -> 6.00 m INTERNOS) CON PUERTA DIRECTA AL COMEDOR ===
  {
    id: 'w-garage-back',
    label: 'Muro Divisorio Cochera / Sala-Comedor-Cocina (6.00 m internos)',
    group: 'garage',
    x1: 0.15,
    y1: 6.225,
    x2: 5.85,
    y2: 6.225,
    thickness: TE,
    height: H,
    color: '#f5f3ef',
  },

  // === BLOQUE POSTERIOR: CUARTOS + PATIO PEQUEÑO + BAÑO COMÚN ===
  {
    id: 'w-rear-center',
    label: 'Muro Central Posterior (Patio/Cuarto Peq. ↔ Baño/Cuarto Grande)',
    group: 'interior',
    x1: 2.36,
    y1: 9.22,
    x2: 2.36,
    y2: 14.85,
    thickness: TI,
    height: H,
    color: '#f5f3ef',
  },
  {
    id: 'w-small-patio',
    label: 'Tabique Cuarto Pequeño / Patio Pequeño',
    group: 'interior',
    x1: 0.15,
    y1: 12.29,
    x2: 2.3,
    y2: 12.29,
    thickness: TI,
    height: H,
    color: '#f5f3ef',
  },
  {
    id: 'w-sala-patio',
    label: 'Tabique Sala / Patio Pequeño (con Puerta y Ventana)',
    group: 'interior',
    x1: 0.15,
    y1: 9.22,
    x2: 2.36,
    y2: 9.22,
    thickness: TI,
    height: H,
    color: '#f5f3ef',
  },
  {
    id: 'w-bath-front',
    label: 'Tabique Frontal Baño Común (Y=9.22)',
    group: 'interior',
    x1: 2.36,
    y1: 9.22,
    x2: 5.85,
    y2: 9.22,
    thickness: TI,
    height: H,
    color: '#f5f3ef',
  },
  {
    id: 'w-bath-master',
    label: 'Tabique Baño Común / Cuarto Grande y Baño Privado',
    group: 'interior',
    x1: 2.42,
    y1: 10.64,
    x2: 5.85,
    y2: 10.64,
    thickness: TI,
    height: H,
    color: '#f5f3ef',
  },
  {
    id: 'w-privbath-side',
    label: 'Tabique Lateral Baño Privado (Cuarto Grande)',
    group: 'interior',
    x1: 3.79,
    y1: 10.64,
    x2: 3.79,
    y2: 12.11,
    thickness: TI,
    height: H,
    color: '#f5f3ef',
  },
  {
    id: 'w-privbath-top',
    label: 'Tabique Superior Baño Privado (Cuarto Grande)',
    group: 'interior',
    x1: 3.79,
    y1: 12.11,
    x2: 5.85,
    y2: 12.11,
    thickness: TI,
    height: H,
    color: '#f5f3ef',
  },
];
