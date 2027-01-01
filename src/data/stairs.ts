import { StairSpec } from '../types/architecture';
import { SITE_CONFIG } from './siteConfig';

/**
 * Escalera recta suave en la zona libre derecha (X = 4.90 .. 5.85 m, ancho 0.95 m).
 * Espacio exacto de 1.50 m desde la puerta principal (Y = 0.15 m -> arranque en Y = 1.65 m).
 * Llega exactamente hasta el muro de los 5.50 m internos (Y = 5.65 m): desarrollo de 4.00 m.
 * 16 contrahuellas × 0.175 m = 2.80 m | 15 huellas × 0.267 m = 4.00 m (pendiente suave ~33°).
 */
export const STAIR_SPEC: StairSpec = {
  id: 'escalera-independiente',
  label: 'Escalera Suave al 2.º Piso (1.50 m de puerta → muro 5.50 m)',
  x: 4.9,
  yStart: 1.65,
  yLandingEnd: 1.65, // Exactamente 1.50 m desde cara interior de fachada (Y = 0.15 m)
  yStepsEnd: 5.65, // Llega exacto al muro de los 5.50 m internos (desarrollo = 4.00 m)
  width: 0.95,
  riserCount: 16,
  treadCount: 15,
  riserHeight: SITE_CONFIG.floorToFloor / 16, // 0.175 m
  treadDepth: 4.0 / 15, // 0.2667 m (huella cómoda y pendiente suave)
  totalRise: SITE_CONFIG.floorToFloor, // 2.80 m
};
