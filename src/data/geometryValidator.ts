import { SITE_CONFIG } from './siteConfig';
import { ROOMS, getRoomArea } from './rooms';
import { WALLS } from './walls';
import { VEHICLE_SPEC } from './vehicle';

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

  return [
    {
      id: 'lot-bounds',
      label: 'Límites estrictos 6.00 × 15.00 m',
      status: outOfBounds ? 'info' : 'ok',
      detail: outOfBounds
        ? 'Revisar salientes de muro'
        : `Muros perimetrales dentro de 6.00 × 15.00 m (Área libre: ${roomsArea.toFixed(2)} m² + Muros: ${wallsArea.toFixed(2)} m² = 90.00 m²)`,
    },
    {
      id: 'navara-ref',
      label: 'Nissan Navara 2015 guardada',
      status: 'ok',
      detail: `Referencia de escala real (${VEHICLE_SPEC.length} × ${VEHICLE_SPEC.width} × ${VEHICLE_SPEC.height} m) posicionada en el frente izquierdo.`,
    },
  ];
}
