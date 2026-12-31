import { StairSpec } from '../types/architecture';
import { SITE_CONFIG } from './siteConfig';

export const STAIR_SPEC: StairSpec = {
  id: 'escalera-independiente',
  label: 'Escalera al 2.º Piso (Alineada con Cochera + Baño debajo)',
  x: 4.9,
  yStart: 2.25,
  yLandingEnd: 2.25, // Hall frontal libre de 2.10 m tras puerta P1
  yStepsEnd: 5.85, // 15 huellas × 0.24 m = 3.60 m -> termina exacto al ras del muro posterior de cochera (5.85 m)
  width: 0.95,
  riserCount: 16,
  treadCount: 15,
  riserHeight: SITE_CONFIG.floorToFloor / 16, // 0.175 m
  treadDepth: 0.24,
  totalRise: SITE_CONFIG.floorToFloor, // 2.80 m
};
