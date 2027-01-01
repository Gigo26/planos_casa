import React from 'react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { LayerVisibility } from '../../types/architecture';
import { toThree } from '../../utils/coords';

interface Roof3DProps {
  layers: LayerVisibility;
}

interface SlabRect {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

/**
 * Losa de techo con DOS vacíos reales:
 * 1. Caja de Escalera: X = 4.90..5.85, Y = 1.65..5.65
 * 2. Patio Pequeño:    X = 0.15..2.30, Y = 9.28..12.23
 */
const ROOF_SLABS: SlabRect[] = [
  // Franja frontal completa antes de escalera: X=0..6, Y=0..1.65
  { id: 'slab-front-strip', x1: 0.0, y1: 0.0, x2: 6.0, y2: 1.65 },
  // Izquierda junto a escalera: X=0..4.90, Y=1.65..5.65
  { id: 'slab-stair-left', x1: 0.0, y1: 1.65, x2: 4.9, y2: 5.65 },
  // Borde medianero derecho junto a escalera: X=5.85..6.0, Y=1.65..5.65
  { id: 'slab-stair-right', x1: 5.85, y1: 1.65, x2: 6.0, y2: 5.65 },
  // Franja media completa (detrás de escalera + zona social): X=0..6, Y=5.65..9.28
  { id: 'slab-mid', x1: 0.0, y1: 5.65, x2: 6.0, y2: 9.28 },
  // Franja derecha posterior (Baño Común + Cuarto Grande + Baño Privado): X=2.30..6.0, Y=9.28..15.0
  { id: 'slab-rear-right', x1: 2.3, y1: 9.28, x2: 6.0, y2: 15.0 },
  // Borde izquierdo sobre muro medianero junto al patio: X=0..0.15, Y=9.28..12.23
  { id: 'slab-patio-edge', x1: 0.0, y1: 9.28, x2: 0.15, y2: 12.23 },
  // Cuarto Pequeño (fondo izquierda): X=0..2.30, Y=12.23..15.0
  { id: 'slab-rear-left', x1: 0.0, y1: 12.23, x2: 2.3, y2: 15.0 },
];

export const Roof3D: React.FC<Roof3DProps> = ({ layers }) => {
  const zBottom = SITE_CONFIG.clearHeight;
  const t = SITE_CONFIG.slabThickness;
  const zCenter = zBottom + t / 2;

  return (
    <group name="roof-and-second-floor-ref">
      {layers.roof && (
        <group name="first-floor-roof">
          {ROOF_SLABS.map((s) => (
            <mesh
              key={s.id}
              position={toThree((s.x1 + s.x2) / 2, (s.y1 + s.y2) / 2, zCenter)}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[s.x2 - s.x1, t, s.y2 - s.y1]} />
              <meshStandardMaterial color="#e5e7eb" roughness={0.82} />
            </mesh>
          ))}
        </group>
      )}

      {layers.secondFloorRef && (
        <group>
          <mesh position={toThree(5.375, 6.15, SITE_CONFIG.floorToFloor + 0.02)}>
            <boxGeometry args={[0.95, 0.04, 1.0]} />
            <meshStandardMaterial color="#38bdf8" transparent opacity={0.35} />
          </mesh>
          <mesh position={toThree(3.0, 7.5, SITE_CONFIG.floorToFloor + 0.02)}>
            <boxGeometry args={[6.0, 0.02, 15.0]} />
            <meshBasicMaterial color="#0ea5e9" wireframe transparent opacity={0.22} />
          </mesh>
        </group>
      )}
    </group>
  );
};
