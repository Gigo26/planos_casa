import React from 'react';
import { VEHICLE_SPEC } from '../../data/vehicle';
import { SelectionTarget } from '../../types/architecture';
import { toThree } from '../../utils/coords';

interface NissanNavara3DProps {
  visible: boolean;
  selection: SelectionTarget;
  onSelect: (target: SelectionTarget) => void;
}

/**
 * Representación 3D proporcionada de una Nissan Navara 2015 Doble Cabina (5.26 × 1.85 × 1.82 m).
 * Orientada mirando hacia la calle (frente en -Y / +threeZ).
 */
export const NissanNavara3D: React.FC<NissanNavara3DProps> = ({ visible, selection, onSelect }) => {
  if (!visible) return null;

  const isSelected = selection?.kind === 'vehicle' && selection.id === VEHICLE_SPEC.id;
  const bodyColor = isSelected ? '#38bdf8' : '#3b4859'; // Gris grafito metálico
  const darkTrim = '#1e293b';
  const glassColor = '#0f172a';
  const chromeColor = '#cbd5e1';

  // En coordenadas locales del grupo centrado en (x, y, 0):
  // +threeZ apunta hacia la calle (Y=0, frente de la camioneta)
  // -threeZ apunta hacia el fondo de la cochera (Y=5.70, tolva posterior)
  const wheelZFront = 1.62;
  const wheelZRear = -1.52;
  const wheelX = 0.84;
  const wheelRadius = 0.38;

  return (
    <group
      name="nissan-navara-2015"
      position={toThree(VEHICLE_SPEC.x, VEHICLE_SPEC.y, 0)}
      onClick={(e) => {
        e.stopPropagation();
        onSelect({ kind: 'vehicle', id: VEHICLE_SPEC.id });
      }}
    >
      {/* Chasis inferior */}
      <mesh position={[0, 0.34, 0]} castShadow>
        <boxGeometry args={[1.64, 0.18, 4.95]} />
        <meshStandardMaterial color="#111827" roughness={0.85} />
      </mesh>

      {/* Carrocería baja delantera + cabina + tolva */}
      <mesh position={[0, 0.72, 0.05]} castShadow receiveShadow>
        <boxGeometry args={[1.82, 0.62, 5.1]} />
        <meshStandardMaterial color={bodyColor} metalness={0.55} roughness={0.32} />
      </mesh>

      {/* Capó delantero (frente en +Z) */}
      <mesh position={[0, 1.07, 1.65]} castShadow>
        <boxGeometry args={[1.72, 0.18, 1.55]} />
        <meshStandardMaterial color={bodyColor} metalness={0.55} roughness={0.32} />
      </mesh>

      {/* Cabina Doble (Double Cab) */}
      <mesh position={[0, 1.44, 0.05]} castShadow receiveShadow>
        <boxGeometry args={[1.68, 0.68, 1.98]} />
        <meshStandardMaterial color={bodyColor} metalness={0.55} roughness={0.32} />
      </mesh>

      {/* Techo de cabina */}
      <mesh position={[0, 1.79, 0.02]} castShadow>
        <boxGeometry args={[1.56, 0.06, 1.78]} />
        <meshStandardMaterial color={bodyColor} metalness={0.55} roughness={0.32} />
      </mesh>

      {/* Parabrisas delantero */}
      <mesh position={[0, 1.42, 1.04]} rotation={[-0.36, 0, 0]}>
        <boxGeometry args={[1.54, 0.58, 0.05]} />
        <meshPhysicalMaterial color={glassColor} roughness={0.08} metalness={0.2} transparent opacity={0.82} />
      </mesh>

      {/* Luneta trasera cabina */}
      <mesh position={[0, 1.43, -0.95]}>
        <boxGeometry args={[1.5, 0.48, 0.05]} />
        <meshPhysicalMaterial color={glassColor} roughness={0.1} metalness={0.2} transparent opacity={0.82} />
      </mesh>

      {/* Ventanas laterales cabina doble (2 filas por lado) */}
      {[-0.85, 0.85].map((sx, idx) => (
        <group key={idx}>
          <mesh position={[sx, 1.44, 0.42]}>
            <boxGeometry args={[0.03, 0.44, 0.78]} />
            <meshPhysicalMaterial color={glassColor} roughness={0.1} metalness={0.2} transparent opacity={0.82} />
          </mesh>
          <mesh position={[sx, 1.44, -0.45]}>
            <boxGeometry args={[0.03, 0.44, 0.74]} />
            <meshPhysicalMaterial color={glassColor} roughness={0.1} metalness={0.2} transparent opacity={0.82} />
          </mesh>
          {/* Espejos laterales */}
          <mesh position={[sx * 1.14, 1.24, 0.78]} castShadow>
            <boxGeometry args={[0.16, 0.14, 0.12]} />
            <meshStandardMaterial color={darkTrim} roughness={0.4} />
          </mesh>
          {/* Estribos laterales */}
          <mesh position={[sx * 1.03, 0.34, 0.05]} castShadow>
            <boxGeometry args={[0.12, 0.06, 2.05]} />
            <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.4} />
          </mesh>
        </group>
      ))}

      {/* Tolva posterior (pickup bed hueco con bordes y portón trasero) */}
      <mesh position={[0, 0.92, -1.78]} receiveShadow>
        <boxGeometry args={[1.54, 0.08, 1.56]} />
        <meshStandardMaterial color="#1f2937" roughness={0.9} />
      </mesh>
      {/* Costados de tolva */}
      {[-0.84, 0.84].map((sx, idx) => (
        <mesh key={idx} position={[sx, 1.08, -1.78]} castShadow>
          <boxGeometry args={[0.14, 0.36, 1.62]} />
          <meshStandardMaterial color={bodyColor} metalness={0.55} roughness={0.32} />
        </mesh>
      ))}
      {/* Portón posterior de tolva */}
      <mesh position={[0, 1.04, -2.56]} castShadow>
        <boxGeometry args={[1.82, 0.44, 0.1]} />
        <meshStandardMaterial color={bodyColor} metalness={0.55} roughness={0.32} />
      </mesh>

      {/* Parrilla frontal cromada estilo Navara + Parachoques */}
      <mesh position={[0, 0.84, 2.61]}>
        <boxGeometry args={[1.1, 0.34, 0.06]} />
        <meshStandardMaterial color={chromeColor} metalness={0.85} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.5, 2.62]} castShadow>
        <boxGeometry args={[1.84, 0.24, 0.12]} />
        <meshStandardMaterial color={darkTrim} roughness={0.6} />
      </mesh>
      {/* Parachoques trasero */}
      <mesh position={[0, 0.5, -2.62]} castShadow>
        <boxGeometry args={[1.84, 0.2, 0.12]} />
        <meshStandardMaterial color={chromeColor} metalness={0.8} roughness={0.25} />
      </mesh>

      {/* Faros delanteros */}
      {[-0.68, 0.68].map((lx, idx) => (
        <mesh key={idx} position={[lx, 0.88, 2.61]}>
          <boxGeometry args={[0.32, 0.18, 0.05]} />
          <meshStandardMaterial color="#f8fafc" emissive="#fef08a" emissiveIntensity={0.4} roughness={0.2} />
        </mesh>
      ))}

      {/* Luces traseras */}
      {[-0.78, 0.78].map((lx, idx) => (
        <mesh key={idx} position={[lx, 0.94, -2.62]}>
          <boxGeometry args={[0.16, 0.3, 0.05]} />
          <meshStandardMaterial color="#dc2626" emissive="#ef4444" emissiveIntensity={0.35} roughness={0.3} />
        </mesh>
      ))}

      {/* 4 Ruedas con aros de aleación */}
      {[
        [-wheelX, wheelRadius, wheelZFront],
        [wheelX, wheelRadius, wheelZFront],
        [-wheelX, wheelRadius, wheelZRear],
        [wheelX, wheelRadius, wheelZRear],
      ].map(([wx, wy, wz], idx) => (
        <group key={idx} position={[wx, wy, wz]} rotation={[0, 0, Math.PI / 2]}>
          <mesh castShadow>
            <cylinderGeometry args={[wheelRadius, wheelRadius, 0.24, 20]} />
            <meshStandardMaterial color="#111827" roughness={0.9} />
          </mesh>
          <mesh>
            <cylinderGeometry args={[wheelRadius * 0.58, wheelRadius * 0.58, 0.255, 16]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.8} roughness={0.25} />
          </mesh>
        </group>
      ))}
    </group>
  );
};
