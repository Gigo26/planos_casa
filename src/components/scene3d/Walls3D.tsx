import React from 'react';
import { WALLS } from '../../data/walls';
import { DOORS, WINDOWS } from '../../data/openings';
import { SITE_CONFIG } from '../../data/siteConfig';
import { LayerVisibility, SelectionTarget } from '../../types/architecture';
import { computeWallSolidBlocks, getWallAngleAndLength, toThree } from '../../utils/coords';

interface Walls3DProps {
  layers: LayerVisibility;
  selection: SelectionTarget;
  onSelect: (target: SelectionTarget) => void;
}

export const Walls3D: React.FC<Walls3DProps> = ({ layers, selection, onSelect }) => {
  if (layers.wallMode === 'hidden') return null;

  const isTransparent = layers.wallMode === 'transparent';
  const maxHeight =
    layers.wallMode === 'cutaway'
      ? SITE_CONFIG.cutawayWallHeight
      : SITE_CONFIG.floorToFloor + SITE_CONFIG.parapetHeight + 1;

  return (
    <group name="walls">
      {WALLS.map((wall) => {
        if (!layers.wallGroups[wall.group]) return null;
        if (layers.hiddenWallIds.includes(wall.id)) return null;

        const { angle } = getWallAngleAndLength(wall);
        const blocks = computeWallSolidBlocks(wall, DOORS, WINDOWS, maxHeight);
        const isSelected = selection?.kind === 'wall' && selection.id === wall.id;
        const baseColor = isSelected ? '#7dd3fc' : wall.color ?? '#f1efe9';

        // In Three.js (x, z, -y), rotating around Three Y by +angle aligns local +X with (cos(angle), 0, -sin(angle))
        return (
          <group
            key={wall.id}
            position={toThree(wall.x1, wall.y1, 0)}
            rotation={[0, angle, 0]}
            onClick={(e) => {
              e.stopPropagation();
              onSelect({ kind: 'wall', id: wall.id });
            }}
          >
            {blocks.map((b, idx) => {
              const segLen = b.s1 - b.s0;
              const segH = b.z1 - b.z0;
              if (segLen <= 0.004 || segH <= 0.004) return null;
              return (
                <mesh
                  key={`${wall.id}-${idx}`}
                  position={[(b.s0 + b.s1) / 2, (b.z0 + b.z1) / 2, 0]}
                  castShadow={!isTransparent}
                  receiveShadow
                >
                  <boxGeometry args={[segLen, segH, wall.thickness]} />
                  <meshStandardMaterial
                    color={baseColor}
                    roughness={0.85}
                    transparent={isTransparent}
                    opacity={isTransparent ? 0.28 : 1}
                    depthWrite={!isTransparent}
                  />
                </mesh>
              );
            })}
          </group>
        );
      })}
    </group>
  );
};
