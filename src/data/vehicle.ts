import { VehicleSpec } from '../types/architecture';

/**
 * Nissan Navara 2015 Doble Cabina (NP300 / D23):
 * Largo real: 5.26 m | Ancho sin espejos: 1.85 m | Alto: 1.82 m
 * Estacionada en Cochera (X: 0.15..3.00, Y: 0.15..5.70)
 * Posición X centro = 1.325 -> lado izq = 0.40 m (0.25 m al muro 0.15), lado der = 2.25 m (0.75 m libres al muro 3.00 para piloto)
 * Posición Y centro = 2.93 -> frente en Y=0.30 (0.15 m al portón), atrás en Y=5.56 (0.14 m al muro 5.70)
 */
export const VEHICLE_SPEC: VehicleSpec = {
  id: 'nissan-navara-2015',
  label: 'Nissan Navara 2015 Doble Cabina',
  model: 'Nissan Navara 2015 4×4 Doble Cabina',
  x: 1.33,
  y: 2.93,
  width: 1.85,
  length: 5.26,
  height: 1.82,
  roomId: 'cochera',
};
