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
 * Losa de techo del 1.º piso (Z = 2.55 .. 2.80 m) dividida exactamente en rectángulos
 * dejando DOS VACÍOS REALES a cielo abierto / nivel superior:
 * 1. Caja de Escalera Independiente: X = 4.90..5.85, Y = 0.15..4.80
 * 2. Patio de Luz y Ventilación:     X = 3.95..5.85, Y = 10.64..12.68
 */
const ROOF_SLABS: SlabRect[] = [
  // Franja izquierda completa: X = 0.00..3.95, Y = 0.00..15.00
  { id: 'slab-left', x1: 0.0, y1: 0.0, x2: 3.95, y2: 15.0 },
  // Hall frontal derecho completo (antes de la escalera): X = 3.95..6.00, Y = 0.00..2.25
  { id: 'slab-front-right', x1: 3.95, y1: 0.0, x2: 6.0, y2: 2.25 },
  // Franja centro-derecha junto a la escalera: X = 3.95..4.90, Y = 2.25..5.85
  { id: 'slab-mid-stair-side', x1: 3.95, y1: 2.25, x2: 4.9, y2: 5.85 },
  // Borde derecho junto a escalera (sobre muro medianero X=5.85..6.00)
  { id: 'slab-stair-edge', x1: 5.85, y1: 2.25, x2: 6.0, y2: 5.85 },
  // Franja derecha media (cubre cocina, comedor y baño común): X = 3.95..6.00, Y = 5.85..10.64
  { id: 'slab-mid-right', x1: 3.95, y1: 5.85, x2: 6.0, y2: 10.64 },
  // Borde derecho junto al patio de luz (sobre muro medianero X=5.85..6.00)
  { id: 'slab-patio-edge', x1: 5.85, y1: 10.64, x2: 6.0, y2: 12.68 },
  // Franja derecha posterior (cubre baño privado accesible): X = 3.95..6.00, Y = 12.68..15.00
  { id: 'slab-rear-right', x1: 3.95, y1: 12.68, x2: 6.0, y2: 15.0 },
];

export const Roof3D: React.FC<Roof3DProps> = ({ layers }) => {
  const zBottom = SITE_CONFIG.clearHeight; // 2.55
  const t = SITE_CONFIG.slabThickness; // 0.25
  const zCenter = zBottom + t / 2;

  return (
    <group name="roof-and-second-floor-ref">
      {layers.roof && (
        <group name="first-floor-roof">
          {ROOF_SLABS.map((s) => {
            const w = s.x2 - s.x1;
            const d = s.y2 - s.y1;
            return (
              <mesh
                key={s.id}
                position={toThree((s.x1 + s.x2) / 2, (s.y1 + s.y2) / 2, zCenter)}
                castShadow
                receiveShadow
              >
                <boxGeometry args={[w, t, d]} />
                <meshStandardMaterial color="#e5e7eb" roughness={0.82} />
              </mesh>
            );
          })}

          {/* Alero / cornisa moderna en fachada */}
          <mesh position={toThree(3.0, -0.18, zBottom + t - 0.06)} castShadow>
            <boxGeometry args={[6.1, 0.14, 0.36]} />
            <meshStandardMaterial color="#334155" roughness={0.6} />
          </mesh>

          {/* Parapeto perimetral ligero alrededor del Patio de Luz (borde superior) */}
          <mesh position={toThree(4.9, 10.64, zBottom + t + 0.08)}>
            <boxGeometry args={[1.9, 0.16, 0.12]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.8} />
          </mesh>
          <mesh position={toThree(4.9, 12.68, zBottom + t + 0.08)}>
            <boxGeometry args={[1.9, 0.16, 0.12]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.8} />
          </mesh>
          <mesh position={toThree(3.95, 11.66, zBottom + t + 0.08)}>
            <boxGeometry args={[0.12, 0.16, 2.04]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.8} />
          </mesh>
        </group>
      )}

      {/* Referencia visual de futuro 2.º piso (llegada escalera y proyección de nivel +2.80 m) */}
      {layers.secondFloorRef && (
        <group name="second-floor-reference">
          {/* Plataforma de llegada al 2.º piso detrás de la escalera */}
          <mesh position={toThree(5.375, 6.45, SITE_CONFIG.floorToFloor + 0.02)}>
            <boxGeometry args={[0.95, 0.04, 1.2]} />
            <meshStandardMaterial color="#38bdf8" transparent opacity={0.35} />
          </mesh>
          {/* Contorno perimetral translúcido de referencia del futuro 2.º piso */}
          <mesh position={toThree(3.0, 7.5, SITE_CONFIG.floorToFloor + 0.02)}>
            <boxGeometry args={[6.0, 0.02, 15.0]} />
            <meshBasicMaterial color="#0ea5e9" wireframe transparent opacity={0.22} />
          </mesh>
        </group>
      )}
    </group>
  );
};
