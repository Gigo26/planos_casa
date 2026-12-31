import React from 'react';
import { WALLS } from '../../data/walls';
import { DOORS, WINDOWS } from '../../data/openings';
import { SITE_CONFIG } from '../../data/siteConfig';
import { LayerVisibility, SelectionTarget } from '../../types/architecture';
import { getWallAngleAndLength, toThree } from '../../utils/coords';

interface Openings3DProps {
  layers: LayerVisibility;
  selection: SelectionTarget;
  onSelect: (target: SelectionTarget) => void;
}

export const Openings3D: React.FC<Openings3DProps> = ({ layers, selection, onSelect }) => {
  if (layers.wallMode === 'hidden') return null;

  const isCutaway = layers.wallMode === 'cutaway';
  const maxHeight = isCutaway ? SITE_CONFIG.cutawayWallHeight : 4.0;
  const wallMap = new Map(WALLS.map((w) => [w.id, w]));

  return (
    <group name="openings">
      {/* PUERTAS */}
      {DOORS.map((door) => {
        const wall = wallMap.get(door.wallId);
        if (!wall || !layers.wallGroups[wall.group] || layers.hiddenWallIds.includes(wall.id)) return null;

        const { angle } = getWallAngleAndLength(wall);
        const h = Math.min(door.height, maxHeight);
        const isSelected = selection?.kind === 'door' && selection.id === door.id;

        if (door.kind === 'garage') {
          const innerW = door.width - 0.1;
          const leafW = innerW / 2 - 0.01;
          const leftHingeX = door.offset - innerW / 2;
          const rightHingeX = door.offset + innerW / 2;
          const leafColor = isSelected ? '#38bdf8' : '#2c3440';
          const trimColor = '#1e293b';

          return (
            <group
              key={door.id}
              position={toThree(wall.x1, wall.y1, 0)}
              rotation={[0, angle, 0]}
              onClick={(e) => {
                e.stopPropagation();
                onSelect({ kind: 'door', id: door.id });
              }}
            >
              {/* Marco portón */}
              <mesh position={[door.offset - door.width / 2 + 0.025, h / 2, 0]} castShadow>
                <boxGeometry args={[0.05, h, wall.thickness + 0.03]} />
                <meshStandardMaterial color={trimColor} roughness={0.5} metalness={0.4} />
              </mesh>
              <mesh position={[door.offset + door.width / 2 - 0.025, h / 2, 0]} castShadow>
                <boxGeometry args={[0.05, h, wall.thickness + 0.03]} />
                <meshStandardMaterial color={trimColor} roughness={0.5} metalness={0.4} />
              </mesh>
              {!isCutaway && (
                <mesh position={[door.offset, h - 0.025, 0]} castShadow>
                  <boxGeometry args={[door.width, 0.05, wall.thickness + 0.03]} />
                  <meshStandardMaterial color={trimColor} roughness={0.5} metalness={0.4} />
                </mesh>
              )}

              {/* Hoja Izquierda (sólida opaca, bisagra externa para abrir hacia afuera) */}
              <group position={[leftHingeX, 0, 0.02]}>
                <mesh position={[leafW / 2, h / 2, 0]} castShadow receiveShadow>
                  <boxGeometry args={[leafW, h - 0.04, 0.055]} />
                  <meshStandardMaterial color={leafColor} roughness={0.48} metalness={0.35} />
                </mesh>
                {/* Ranuras horizontales decorativas */}
                {[0.25, 0.5, 0.75].map((f, idx) => (
                  <mesh key={idx} position={[leafW / 2, h * f, 0.03]}>
                    <boxGeometry args={[leafW - 0.06, 0.015, 0.01]} />
                    <meshStandardMaterial color="#111827" roughness={0.7} />
                  </mesh>
                ))}
                {/* Jalador vertical central izq */}
                {h > 1.0 && (
                  <mesh position={[leafW - 0.08, 1.05, 0.05]}>
                    <boxGeometry args={[0.025, 0.28, 0.04]} />
                    <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.2} />
                  </mesh>
                )}
              </group>

              {/* Hoja Derecha (sólida opaca, bisagra externa para abrir hacia afuera) */}
              <group position={[rightHingeX, 0, 0.02]}>
                <mesh position={[-leafW / 2, h / 2, 0]} castShadow receiveShadow>
                  <boxGeometry args={[leafW, h - 0.04, 0.055]} />
                  <meshStandardMaterial color={leafColor} roughness={0.48} metalness={0.35} />
                </mesh>
                {[0.25, 0.5, 0.75].map((f, idx) => (
                  <mesh key={idx} position={[-leafW / 2, h * f, 0.03]}>
                    <boxGeometry args={[leafW - 0.06, 0.015, 0.01]} />
                    <meshStandardMaterial color="#111827" roughness={0.7} />
                  </mesh>
                ))}
                {/* Jalador vertical central der */}
                {h > 1.0 && (
                  <mesh position={[-leafW + 0.08, 1.05, 0.05]}>
                    <boxGeometry args={[0.025, 0.28, 0.04]} />
                    <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.2} />
                  </mesh>
                )}
              </group>
            </group>
          );
        }

        const leafColor = isSelected
          ? '#38bdf8'
          : door.kind === 'entry'
          ? '#22262c'
          : door.kind === 'accessible'
          ? '#8b6343'
          : '#9c7858';

        // Render leaf slightly ajar (25 deg) so opening direction is intuitive in 3D
        const hingeX = door.offset + (door.hingeSide * (door.width - 0.08)) / 2;
        const leafWidth = door.width - 0.08;
        const openAngle = -door.hingeSide * door.swingSign * (Math.PI / 6);

        return (
          <group
            key={door.id}
            position={toThree(wall.x1, wall.y1, 0)}
            rotation={[0, angle, 0]}
            onClick={(e) => {
              e.stopPropagation();
              onSelect({ kind: 'door', id: door.id });
            }}
          >
            {/* Jambas del marco */}
            <mesh position={[door.offset - door.width / 2 + 0.025, h / 2, 0]} castShadow>
              <boxGeometry args={[0.05, h, wall.thickness + 0.02]} />
              <meshStandardMaterial color="#4a3728" roughness={0.6} />
            </mesh>
            <mesh position={[door.offset + door.width / 2 - 0.025, h / 2, 0]} castShadow>
              <boxGeometry args={[0.05, h, wall.thickness + 0.02]} />
              <meshStandardMaterial color="#4a3728" roughness={0.6} />
            </mesh>
            {!isCutaway && (
              <mesh position={[door.offset, h - 0.025, 0]} castShadow>
                <boxGeometry args={[door.width, 0.05, wall.thickness + 0.02]} />
                <meshStandardMaterial color="#4a3728" roughness={0.6} />
              </mesh>
            )}

            {/* Hoja de puerta */}
            <group position={[hingeX, 0, 0]} rotation={[0, openAngle, 0]}>
              <mesh position={[(-door.hingeSide * leafWidth) / 2, h / 2, 0]} castShadow>
                <boxGeometry args={[leafWidth, h - 0.04, 0.042]} />
                <meshStandardMaterial color={leafColor} roughness={0.5} />
              </mesh>
              {/* Manija */}
              {h > 1.0 && (
                <mesh position={[-door.hingeSide * (leafWidth - 0.1), 1.0, 0.04]}>
                  <boxGeometry args={[0.11, 0.025, 0.06]} />
                  <meshStandardMaterial color="#cbd5e1" metalness={0.8} roughness={0.25} />
                </mesh>
              )}
            </group>
          </group>
        );
      })}

      {/* VENTANAS */}
      {WINDOWS.map((win) => {
        const wall = wallMap.get(win.wallId);
        if (!wall || !layers.wallGroups[wall.group] || layers.hiddenWallIds.includes(wall.id)) return null;
        if (win.sillHeight >= maxHeight) return null;

        const { angle } = getWallAngleAndLength(wall);
        const topZ = Math.min(win.sillHeight + win.height, maxHeight);
        const visH = topZ - win.sillHeight;
        if (visH <= 0.04) return null;

        const midZ = win.sillHeight + visH / 2;
        const isSelected = selection?.kind === 'window' && selection.id === win.id;
        const frameColor = isSelected ? '#38bdf8' : '#334155';

        return (
          <group
            key={win.id}
            position={toThree(wall.x1, wall.y1, 0)}
            rotation={[0, angle, 0]}
            onClick={(e) => {
              e.stopPropagation();
              onSelect({ kind: 'window', id: win.id });
            }}
          >
            {/* Alféizar */}
            <mesh position={[win.offset, win.sillHeight + 0.015, 0]} castShadow>
              <boxGeometry args={[win.width, 0.03, wall.thickness + 0.04]} />
              <meshStandardMaterial color={frameColor} metalness={0.4} roughness={0.4} />
            </mesh>
            {/* Cabezal */}
            <mesh position={[win.offset, topZ - 0.015, 0]} castShadow>
              <boxGeometry args={[win.width, 0.03, wall.thickness + 0.02]} />
              <meshStandardMaterial color={frameColor} metalness={0.4} roughness={0.4} />
            </mesh>
            {/* Jambas */}
            <mesh position={[win.offset - win.width / 2 + 0.02, midZ, 0]}>
              <boxGeometry args={[0.04, visH, wall.thickness + 0.02]} />
              <meshStandardMaterial color={frameColor} metalness={0.4} roughness={0.4} />
            </mesh>
            <mesh position={[win.offset + win.width / 2 - 0.02, midZ, 0]}>
              <boxGeometry args={[0.04, visH, wall.thickness + 0.02]} />
              <meshStandardMaterial color={frameColor} metalness={0.4} roughness={0.4} />
            </mesh>
            {/* Parteluz central (omitir en ventanas delgadas) */}
            {win.width > 0.6 && (
              <mesh position={[win.offset, midZ, 0]}>
                <boxGeometry args={[0.025, visH, 0.04]} />
                <meshStandardMaterial color={frameColor} metalness={0.4} roughness={0.4} />
              </mesh>
            )}
            {/* Vidrio (esmerilado/borroso si frosted=true) */}
            <mesh position={[win.offset, midZ, 0]}>
              <boxGeometry args={[win.width - 0.06, visH - 0.04, 0.018]} />
              {win.frosted ? (
                <meshPhysicalMaterial
                  color={isSelected ? '#38bdf8' : '#e2e8f0'}
                  transparent
                  opacity={0.82}
                  roughness={0.78}
                  metalness={0.05}
                />
              ) : (
                <meshPhysicalMaterial
                  color={isSelected ? '#38bdf8' : '#bae6fd'}
                  transparent
                  opacity={0.35}
                  roughness={0.1}
                  metalness={0.1}
                />
              )}
            </mesh>
          </group>
        );
      })}
    </group>
  );
};
