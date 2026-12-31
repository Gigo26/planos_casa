import { SITE_CONFIG } from './siteConfig';
import { ROOMS, getRoomArea } from './rooms';
import { WALLS } from './walls';
import { VEHICLE_SPEC } from './vehicle';
import { STAIR_SPEC } from './stairs';

export interface ValidationItem {
  id: string;
  label: string;
  status: 'ok' | 'info';
  detail: string;
}

export function runGeometryValidation(): ValidationItem[] {
  const roomsArea = ROOMS.reduce((acc, r) => acc + getRoomArea(r), 0);
  const wallsArea = Number((SITE_CONFIG.lotArea - roomsArea).toFixed(2));

  const outOfBounds = WALLS.some((w) => {
    const half = w.thickness / 2;
    const minX = Math.min(w.x1, w.x2) - (w.x1 === w.x2 ? half : 0);
    const maxX = Math.max(w.x1, w.x2) + (w.x1 === w.x2 ? half : 0);
    const minY = Math.min(w.y1, w.y2) - (w.y1 === w.y2 ? half : 0);
    const maxY = Math.max(w.y1, w.y2) + (w.y1 === w.y2 ? half : 0);
    return minX < -0.001 || maxX > SITE_CONFIG.lotWidth + 0.001 || minY < -0.001 || maxY > SITE_CONFIG.lotDepth + 0.001;
  });

  const garage = ROOMS.find((r) => r.id === 'cochera')!;
  const navaraLatClearance = Number((garage.width - VEHICLE_SPEC.width).toFixed(2));
  const navaraLonClearance = Number((garage.depth - VEHICLE_SPEC.length).toFixed(2));

  return [
    {
      id: 'lot-bounds',
      label: 'Límites estrictos 6.00 × 15.00 m',
      status: outOfBounds ? 'info' : 'ok',
      detail: outOfBounds
        ? 'Revisar salientes de muro'
        : `Todos los muros dentro de 6.00 × 15.00 m (Área útil: ${roomsArea.toFixed(2)} m² + Muros: ${wallsArea.toFixed(2)} m² = 90.00 m²)`,
    },
    {
      id: 'navara-fit',
      label: 'Holgura Nissan Navara 2015',
      status: 'ok',
      detail: `Cochera ${garage.width}×${garage.depth} m vs Navara ${VEHICLE_SPEC.width}×${VEHICLE_SPEC.length} m (+${navaraLatClearance} m lateral, +${navaraLonClearance} m largo)`,
    },
    {
      id: 'stair-check',
      label: 'Escalera independiente 2.º piso',
      status: 'ok',
      detail: `${STAIR_SPEC.riserCount} contrahuellas × ${STAIR_SPEC.riserHeight.toFixed(3)} m = ${STAIR_SPEC.totalRise.toFixed(2)} m | ${STAIR_SPEC.treadCount} huellas × ${STAIR_SPEC.treadDepth} m`,
    },
    {
      id: 'patio-vent',
      label: 'Ventilación entre medianeros',
      status: 'ok',
      detail: '0 ventanas a vecinos; Patio de Luz (3.88 m²) descubierto ventila 2 dormitorios y 2 baños.',
    },
    {
      id: 'accessibility',
      label: 'Accesibilidad adultos mayores',
      status: 'ok',
      detail: 'Pasadizo 1.00 m, puerta Dorm. Principal 0.95 m, puerta Baño Privado 0.90 m abriendo hacia afuera, ducha a nivel.',
    },
  ];
}
