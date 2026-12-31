import React from 'react';
import { FURNITURE } from '../../data/furniture';
import { FurnitureDef, SelectionTarget } from '../../types/architecture';
import { toThree } from '../../utils/coords';

interface Furniture3DProps {
  visible: boolean;
  selection: SelectionTarget;
  onSelect: (target: SelectionTarget) => void;
}

const FurnitureItemMesh: React.FC<{
  item: FurnitureDef;
  isSelected: boolean;
  onSelect: () => void;
}> = ({ item, isSelected, onSelect }) => {
  const { width: w, depth: d, height: h } = item;
  const hi = (base: string) => (isSelected ? '#38bdf8' : base);

  const renderShape = () => {
    switch (item.type) {
      case 'sofa':
        return (
          <group>
            {/* Base / asiento */}
            <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
              <boxGeometry args={[w, 0.36, d]} />
              <meshStandardMaterial color={hi('#475569')} roughness={0.85} />
            </mesh>
            {/* Respaldo */}
            <mesh position={[0, 0.58, d / 2 - 0.1]} castShadow>
              <boxGeometry args={[w, 0.44, 0.2]} />
              <meshStandardMaterial color={hi('#334155')} roughness={0.85} />
            </mesh>
            {/* Apoyabrazos */}
            {[-w / 2 + 0.09, w / 2 - 0.09].map((ax, i) => (
              <mesh key={i} position={[ax, 0.45, 0]} castShadow>
                <boxGeometry args={[0.18, 0.32, d]} />
                <meshStandardMaterial color={hi('#334155')} roughness={0.85} />
              </mesh>
            ))}
          </group>
        );

      case 'armchair':
        return (
          <group>
            <mesh position={[0, 0.22, 0]} castShadow>
              <boxGeometry args={[w, 0.34, d]} />
              <meshStandardMaterial color={hi('#64748b')} roughness={0.85} />
            </mesh>
            <mesh position={[0, 0.54, d / 2 - 0.09]} castShadow>
              <boxGeometry args={[w, 0.42, 0.18]} />
              <meshStandardMaterial color={hi('#475569')} roughness={0.85} />
            </mesh>
          </group>
        );

      case 'coffee-table':
        return (
          <group>
            <mesh position={[0, h - 0.03, 0]} castShadow receiveShadow>
              <boxGeometry args={[w, 0.05, d]} />
              <meshStandardMaterial color={hi('#92623c')} roughness={0.5} />
            </mesh>
            {[
              [-w / 2 + 0.06, (h - 0.05) / 2, -d / 2 + 0.06],
              [w / 2 - 0.06, (h - 0.05) / 2, -d / 2 + 0.06],
              [-w / 2 + 0.06, (h - 0.05) / 2, d / 2 - 0.06],
              [w / 2 - 0.06, (h - 0.05) / 2, d / 2 - 0.06],
            ].map(([lx, ly, lz], i) => (
              <mesh key={i} position={[lx, ly, lz]} castShadow>
                <boxGeometry args={[0.04, h - 0.05, 0.04]} />
                <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.4} />
              </mesh>
            ))}
          </group>
        );

      case 'rug':
        return (
          <mesh position={[0, h / 2, 0]} receiveShadow>
            <boxGeometry args={[w, h, d]} />
            <meshStandardMaterial color={hi('#cbd5e1')} roughness={0.95} />
          </mesh>
        );

      case 'tv-unit':
        return (
          <group>
            {/* Consola */}
            <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
              <boxGeometry args={[w, 0.46, d]} />
              <meshStandardMaterial color={hi('#8c6239')} roughness={0.55} />
            </mesh>
            {/* Pantalla TV 55" */}
            <mesh position={[0, 0.96, -0.06]} castShadow>
              <boxGeometry args={[1.24, 0.72, 0.05]} />
              <meshStandardMaterial color={hi('#0f172a')} metalness={0.3} roughness={0.2} />
            </mesh>
            {/* Soporte TV */}
            <mesh position={[0, 0.56, -0.05]}>
              <boxGeometry args={[0.24, 0.16, 0.12]} />
              <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.3} />
            </mesh>
          </group>
        );

      case 'kitchen-counter':
        return (
          <group>
            <mesh position={[0, (h - 0.04) / 2, 0]} castShadow receiveShadow>
              <boxGeometry args={[w, h - 0.04, d]} />
              <meshStandardMaterial color={hi('#f1f5f9')} roughness={0.6} />
            </mesh>
            {/* Encimera cuarzo */}
            <mesh position={[0, h - 0.02, 0]} castShadow receiveShadow>
              <boxGeometry args={[w + 0.02, 0.04, d + 0.02]} />
              <meshStandardMaterial color={hi('#64748b')} roughness={0.3} metalness={0.1} />
            </mesh>
          </group>
        );

      case 'kitchen-upper':
        return (
          <mesh position={[0, h / 2, 0]} castShadow>
            <boxGeometry args={[w, h, d]} />
            <meshStandardMaterial color={hi('#e2e8f0')} roughness={0.5} />
          </mesh>
        );

      case 'sink':
        return (
          <group>
            <mesh position={[0, 0.02, 0]}>
              <boxGeometry args={[w, 0.04, d]} />
              <meshStandardMaterial color={hi('#cbd5e1')} metalness={0.75} roughness={0.25} />
            </mesh>
            <mesh position={[0, 0.14, -d / 2 + 0.06]}>
              <cylinderGeometry args={[0.015, 0.015, 0.22, 8]} />
              <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.2} />
            </mesh>
          </group>
        );

      case 'stove':
        return (
          <group>
            <mesh position={[0, 0.02, 0]}>
              <boxGeometry args={[w, 0.04, d]} />
              <meshStandardMaterial color={hi('#1e293b')} metalness={0.4} roughness={0.3} />
            </mesh>
            {[
              [-0.14, 0.045, -0.11],
              [0.14, 0.045, -0.11],
              [-0.14, 0.045, 0.11],
              [0.14, 0.045, 0.11],
            ].map(([bx, by, bz], i) => (
              <mesh key={i} position={[bx, by, bz]}>
                <cylinderGeometry args={[0.07, 0.07, 0.015, 16]} />
                <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.3} />
              </mesh>
            ))}
          </group>
        );

      case 'hood':
        return (
          <group>
            <mesh position={[0, 0.06, 0]} castShadow>
              <boxGeometry args={[w, 0.12, d]} />
              <meshStandardMaterial color={hi('#cbd5e1')} metalness={0.75} roughness={0.25} />
            </mesh>
            <mesh position={[0, h / 2 + 0.06, -0.06]} castShadow>
              <boxGeometry args={[0.24, h, 0.24]} />
              <meshStandardMaterial color={hi('#94a3b8')} metalness={0.75} roughness={0.25} />
            </mesh>
          </group>
        );

      case 'fridge':
        return (
          <group>
            <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
              <boxGeometry args={[w, h, d]} />
              <meshStandardMaterial color={hi('#cbd5e1')} metalness={0.65} roughness={0.28} />
            </mesh>
            {/* División puertas */}
            <mesh position={[0, h * 0.65, d / 2 + 0.005]}>
              <boxGeometry args={[w - 0.04, 0.015, 0.01]} />
              <meshStandardMaterial color="#475569" />
            </mesh>
          </group>
        );

      case 'dining-table':
        return (
          <group>
            <mesh position={[0, h - 0.025, 0]} castShadow receiveShadow>
              <boxGeometry args={[w, 0.05, d]} />
              <meshStandardMaterial color={hi('#a0714a')} roughness={0.48} />
            </mesh>
            {[
              [-w / 2 + 0.07, (h - 0.05) / 2, -d / 2 + 0.07],
              [w / 2 - 0.07, (h - 0.05) / 2, -d / 2 + 0.07],
              [-w / 2 + 0.07, (h - 0.05) / 2, d / 2 - 0.07],
              [w / 2 - 0.07, (h - 0.05) / 2, d / 2 - 0.07],
            ].map(([lx, ly, lz], i) => (
              <mesh key={i} position={[lx, ly, lz]} castShadow>
                <boxGeometry args={[0.05, h - 0.05, 0.05]} />
                <meshStandardMaterial color="#4a3728" roughness={0.6} />
              </mesh>
            ))}
          </group>
        );

      case 'dining-chair':
        return (
          <group>
            <mesh position={[0, 0.44, 0]} castShadow>
              <boxGeometry args={[w, 0.04, d]} />
              <meshStandardMaterial color={hi('#64748b')} roughness={0.75} />
            </mesh>
            <mesh position={[0, 0.66, d / 2 - 0.03]} castShadow>
              <boxGeometry args={[w, 0.4, 0.05]} />
              <meshStandardMaterial color={hi('#475569')} roughness={0.75} />
            </mesh>
            {[
              [-w / 2 + 0.04, 0.22, -d / 2 + 0.04],
              [w / 2 - 0.04, 0.22, -d / 2 + 0.04],
              [-w / 2 + 0.04, 0.22, d / 2 - 0.04],
              [w / 2 - 0.04, 0.22, d / 2 - 0.04],
            ].map(([lx, ly, lz], i) => (
              <mesh key={i} position={[lx, ly, lz]}>
                <boxGeometry args={[0.03, 0.44, 0.03]} />
                <meshStandardMaterial color="#334155" />
              </mesh>
            ))}
          </group>
        );

      case 'bed-queen':
      case 'bed-single':
        return (
          <group>
            {/* Base cama */}
            <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
              <boxGeometry args={[w, 0.28, d]} />
              <meshStandardMaterial color={hi('#78553a')} roughness={0.65} />
            </mesh>
            {/* Colchón */}
            <mesh position={[0, 0.41, 0]} castShadow receiveShadow>
              <boxGeometry args={[w - 0.04, 0.22, d - 0.04]} />
              <meshStandardMaterial color={hi('#f8fafc')} roughness={0.9} />
            </mesh>
            {/* Cubrecama */}
            <mesh position={[0, 0.43, -d * 0.15]} castShadow>
              <boxGeometry args={[w - 0.02, 0.21, d * 0.65]} />
              <meshStandardMaterial
                color={hi(item.type === 'bed-queen' ? '#5b728c' : '#6b8e78')}
                roughness={0.92}
              />
            </mesh>
            {/* Cabecera */}
            <mesh position={[0, 0.56, d / 2 - 0.04]} castShadow>
              <boxGeometry args={[w + 0.04, 1.05, 0.08]} />
              <meshStandardMaterial color={hi('#5c3d2e')} roughness={0.6} />
            </mesh>
            {/* Almohadas */}
            {item.type === 'bed-queen' ? (
              <>
                <mesh position={[-w * 0.24, 0.56, d / 2 - 0.28]} castShadow>
                  <boxGeometry args={[0.56, 0.12, 0.34]} />
                  <meshStandardMaterial color="#e2e8f0" roughness={0.95} />
                </mesh>
                <mesh position={[w * 0.24, 0.56, d / 2 - 0.28]} castShadow>
                  <boxGeometry args={[0.56, 0.12, 0.34]} />
                  <meshStandardMaterial color="#e2e8f0" roughness={0.95} />
                </mesh>
              </>
            ) : (
              <mesh position={[0, 0.56, d / 2 - 0.28]} castShadow>
                <boxGeometry args={[0.62, 0.12, 0.34]} />
                <meshStandardMaterial color="#e2e8f0" roughness={0.95} />
              </mesh>
            )}
          </group>
        );

      case 'nightstand':
        return (
          <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
            <boxGeometry args={[w, h, d]} />
            <meshStandardMaterial color={hi('#8c6239')} roughness={0.6} />
          </mesh>
        );

      case 'wardrobe':
        return (
          <group>
            <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
              <boxGeometry args={[w, h, d]} />
              <meshStandardMaterial color={hi('#d6ccc2')} roughness={0.6} />
            </mesh>
            <mesh position={[0, h / 2, d / 2 + 0.005]}>
              <boxGeometry args={[0.015, h - 0.06, 0.01]} />
              <meshStandardMaterial color="#78716c" />
            </mesh>
          </group>
        );

      case 'toilet':
        return (
          <group>
            {/* Tanque */}
            <mesh position={[0, 0.56, d / 2 - 0.1]} castShadow>
              <boxGeometry args={[w, 0.44, 0.2]} />
              <meshStandardMaterial color={hi('#f8fafc')} roughness={0.2} />
            </mesh>
            {/* Taza */}
            <mesh position={[0, 0.22, -0.08]} castShadow>
              <cylinderGeometry args={[w * 0.44, w * 0.34, 0.42, 16]} />
              <meshStandardMaterial color={hi('#f8fafc')} roughness={0.2} />
            </mesh>
          </group>
        );

      case 'vanity':
        return (
          <group>
            <mesh position={[0, h - 0.14, 0]} castShadow>
              <boxGeometry args={[w, 0.24, d]} />
              <meshStandardMaterial color={hi('#f1f5f9')} roughness={0.35} />
            </mesh>
            {/* Espejo en muro */}
            <mesh position={[0, h + 0.48, d / 2 - 0.02]}>
              <boxGeometry args={[w * 0.9, 0.65, 0.03]} />
              <meshStandardMaterial color="#bae6fd" metalness={0.85} roughness={0.1} />
            </mesh>
          </group>
        );

      case 'shower-curbless':
        return (
          <group>
            {/* Piso antideslizante a nivel (sin sardinel) */}
            <mesh position={[0, 0.015, 0]} receiveShadow>
              <boxGeometry args={[w, 0.02, d]} />
              <meshStandardMaterial color={hi('#94a3b8')} roughness={0.95} />
            </mesh>
            {/* Sumidero lineal */}
            <mesh position={[w / 2 - 0.1, 0.028, 0]}>
              <boxGeometry args={[0.06, 0.005, d * 0.7]} />
              <meshStandardMaterial color="#475569" metalness={0.8} roughness={0.3} />
            </mesh>
            {/* Rociador de ducha */}
            <mesh position={[w / 2 - 0.12, h - 0.05, 0]}>
              <cylinderGeometry args={[0.08, 0.08, 0.03, 16]} />
              <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.2} />
            </mesh>
          </group>
        );

      case 'shower-enclosed':
        return (
          <group>
            {/* Base ducha */}
            <mesh position={[0, 0.03, 0]} receiveShadow>
              <boxGeometry args={[w, 0.06, d]} />
              <meshStandardMaterial color={hi('#e2e8f0')} roughness={0.5} />
            </mesh>
            {/* Mampara de vidrio templado */}
            <mesh position={[-w / 2 + 0.01, h / 2, 0]}>
              <boxGeometry args={[0.02, h - 0.08, d * 0.62]} />
              <meshPhysicalMaterial color="#bae6fd" transparent opacity={0.32} roughness={0.1} />
            </mesh>
          </group>
        );

      case 'grab-bar':
        return (
          <mesh position={[0, 0, 0]} castShadow>
            <boxGeometry args={[w, h, d]} />
            <meshStandardMaterial color={hi('#e2e8f0')} metalness={0.9} roughness={0.18} />
          </mesh>
        );

      case 'planter':
        return (
          <group>
            <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
              <boxGeometry args={[w, h, d]} />
              <meshStandardMaterial color={hi('#78716c')} roughness={0.9} />
            </mesh>
            {[-0.45, 0, 0.45].map((pz, i) => (
              <mesh key={i} position={[0, h + 0.28, pz]} castShadow>
                <dodecahedronGeometry args={[0.24, 0]} />
                <meshStandardMaterial color={hi('#15803d')} roughness={0.85} />
              </mesh>
            ))}
          </group>
        );

      default:
        return (
          <mesh position={[0, h / 2, 0]} castShadow>
            <boxGeometry args={[w, h, d]} />
            <meshStandardMaterial color={hi('#94a3b8')} />
          </mesh>
        );
    }
  };

  return (
    <group
      position={toThree(item.x, item.y, item.z)}
      rotation={[0, item.rotation, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      {renderShape()}
    </group>
  );
};

export const Furniture3D: React.FC<Furniture3DProps> = ({ visible, selection, onSelect }) => {
  if (!visible) return null;

  return (
    <group name="furniture">
      {FURNITURE.map((item) => (
        <FurnitureItemMesh
          key={item.id}
          item={item}
          isSelected={selection?.kind === 'furniture' && selection.id === item.id}
          onSelect={() => onSelect({ kind: 'furniture', id: item.id })}
        />
      ))}
    </group>
  );
};
