import React, { useState } from 'react';
import { ROOMS } from '../../data/rooms';
import { SITE_CONFIG } from '../../data/siteConfig';
import { SelectionTarget } from '../../types/architecture';
import { toThree } from '../../utils/coords';

interface Floors3DProps {
  selection: SelectionTarget;
  onSelect: (target: SelectionTarget) => void;
}

export const Floors3D: React.FC<Floors3DProps> = ({ selection, onSelect }) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <group name="floors-and-site">
      {/* Entorno urbano base */}
      <mesh position={[3, -0.09, -7.5]} receiveShadow>
        <boxGeometry args={[28, 0.12, 34]} />
        <meshStandardMaterial color="#2a2f38" roughness={0.95} />
      </mesh>

      {/* Vereda frontal (calle en Y < 0) */}
      <mesh position={toThree(3.0, -0.85, -0.03)} receiveShadow>
        <boxGeometry args={[10, 0.06, 1.7]} />
        <meshStandardMaterial color="#94a3b8" roughness={0.9} />
      </mesh>

      {/* Calzada / Pista */}
      <mesh position={toThree(3.0, -3.5, -0.06)} receiveShadow>
        <boxGeometry args={[14, 0.04, 3.6]} />
        <meshStandardMaterial color="#334155" roughness={0.92} />
      </mesh>

      {/* Losa de cimentación del terreno exacto 6.00 × 15.00 m */}
      <mesh position={toThree(SITE_CONFIG.lotWidth / 2, SITE_CONFIG.lotDepth / 2, -0.04)} receiveShadow>
        <boxGeometry args={[SITE_CONFIG.lotWidth, 0.08, SITE_CONFIG.lotDepth]} />
        <meshStandardMaterial color="#64748b" roughness={0.9} />
      </mesh>

      {/* Pisos diferenciados por ambiente */}
      {ROOMS.map((room, roomIdx) => {
        const isSelected = selection?.kind === 'room' && selection.id === room.id;
        const isHovered = hoveredId === room.id;
        const cx = room.x + room.width / 2;
        const cy = room.y + room.depth / 2;
        const roughness =
          room.floorMaterial === 'porcelain'
            ? 0.35
            : room.floorMaterial === 'wood'
            ? 0.6
            : room.floorMaterial === 'ceramic'
            ? 0.45
            : 0.88;

        return (
          <group key={room.id}>
            <mesh
              position={toThree(cx, cy, 0.01 + roomIdx * 0.001)}
              receiveShadow
              onClick={(e) => {
                e.stopPropagation();
                onSelect({ kind: 'room', id: room.id });
              }}
              onPointerOver={(e) => {
                e.stopPropagation();
                setHoveredId(room.id);
                document.body.style.cursor = 'pointer';
              }}
              onPointerOut={() => {
                setHoveredId(null);
                document.body.style.cursor = 'auto';
              }}
            >
              <boxGeometry args={[room.width, 0.02, room.depth]} />
              <meshStandardMaterial
                color={isSelected ? '#38bdf8' : isHovered ? '#bae6fd' : room.floorColor}
                roughness={roughness}
                metalness={0.05}
              />
            </mesh>

            {/* Borde de selección sutil */}
            {isSelected && (
              <mesh position={toThree(cx, cy, 0.026)} rotation={[-Math.PI / 2, 0, 0]}>
                <ringGeometry args={[Math.min(room.width, room.depth) * 0.38, Math.min(room.width, room.depth) * 0.43, 32]} />
                <meshBasicMaterial color="#0284c7" transparent opacity={0.85} />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
};
