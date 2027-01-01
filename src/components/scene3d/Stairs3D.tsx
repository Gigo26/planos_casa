import React from 'react';
import { STAIR_SPEC } from '../../data/stairs';
import { SelectionTarget } from '../../types/architecture';
import { toThree } from '../../utils/coords';

interface Stairs3DProps {
  selection: SelectionTarget;
  onSelect: (target: SelectionTarget) => void;
}

export const Stairs3D: React.FC<Stairs3DProps> = ({ selection, onSelect }) => {
  if (STAIR_SPEC.treadCount <= 0) return null;

  const isSelected = selection?.kind === 'stair' && selection.id === STAIR_SPEC.id;
  const cx = STAIR_SPEC.x + STAIR_SPEC.width / 2;

  const stepColor = isSelected ? '#38bdf8' : '#d6d3d1';
  const treadColor = isSelected ? '#7dd3fc' : '#a8a29e';

  // Angle of stair incline for handrail
  const run = STAIR_SPEC.yStepsEnd - STAIR_SPEC.yLandingEnd; // 3.75 m
  const rise = STAIR_SPEC.totalRise; // 2.80 m
  const slopeLen = Math.hypot(run, rise);
  const slopeAngle = Math.atan2(rise, run);

  return (
    <group
      name="independent-stair"
      onClick={(e) => {
        e.stopPropagation();
        onSelect({ kind: 'stair', id: STAIR_SPEC.id });
      }}
    >
      {/* Descanso inicial (solo si existe) */}
      {STAIR_SPEC.yLandingEnd - STAIR_SPEC.yStart > 0.02 && (
        <mesh position={toThree(cx, (STAIR_SPEC.yStart + STAIR_SPEC.yLandingEnd) / 2, 0.03)} receiveShadow>
          <boxGeometry args={[STAIR_SPEC.width - 0.02, 0.06, STAIR_SPEC.yLandingEnd - STAIR_SPEC.yStart]} />
          <meshStandardMaterial color={stepColor} roughness={0.75} />
        </mesh>
      )}

      {/* 15 peldaños individuales (subiendo de Y=1.05 hasta Y=4.80, llegando a Z=2.80 m) */}
      {Array.from({ length: STAIR_SPEC.treadCount }).map((_, i) => {
        const y0 = STAIR_SPEC.yLandingEnd + i * STAIR_SPEC.treadDepth;
        const stepTop = (i + 1) * STAIR_SPEC.riserHeight;
        // Mantener espacio libre debajo de los peldaños altos (nicho refrigeradora Y=4.05..4.80)
        const slabThick = 0.22;
        const stepBottom = Math.max(0, stepTop - slabThick - STAIR_SPEC.riserHeight);
        const h = stepTop - stepBottom;

        return (
          <group key={i}>
            {/* Cuerpo del peldaño */}
            <mesh position={toThree(cx, y0 + STAIR_SPEC.treadDepth / 2, stepBottom + h / 2)} castShadow receiveShadow>
              <boxGeometry args={[STAIR_SPEC.width - 0.02, h, STAIR_SPEC.treadDepth]} />
              <meshStandardMaterial color={stepColor} roughness={0.8} />
            </mesh>
            {/* Paso / huella superior */}
            <mesh position={toThree(cx, y0 + STAIR_SPEC.treadDepth / 2, stepTop + 0.01)} receiveShadow>
              <boxGeometry args={[STAIR_SPEC.width - 0.02, 0.02, STAIR_SPEC.treadDepth + 0.015]} />
              <meshStandardMaterial color={treadColor} roughness={0.55} />
            </mesh>
          </group>
        );
      })}

      {/* Pasamano superior metálico moderno (lado abierto X = 4.94) */}
      <mesh
        position={toThree(STAIR_SPEC.x + 0.04, STAIR_SPEC.yLandingEnd + run / 2, rise / 2 + 0.92)}
        rotation={[slopeAngle, 0, 0]}
        castShadow
      >
        <boxGeometry args={[0.045, 0.045, slopeLen]} />
        <meshStandardMaterial color="#1e293b" metalness={0.75} roughness={0.28} />
      </mesh>
      {/* Barrote intermedio paralelo del pasamano */}
      <mesh
        position={toThree(STAIR_SPEC.x + 0.04, STAIR_SPEC.yLandingEnd + run / 2, rise / 2 + 0.52)}
        rotation={[slopeAngle, 0, 0]}
        castShadow
      >
        <boxGeometry args={[0.022, 0.022, slopeLen]} />
        <meshStandardMaterial color="#334155" metalness={0.75} roughness={0.3} />
      </mesh>

      {/* Postes verticales del pasamano */}
      {[0, 0.2, 0.4, 0.6, 0.8, 1].map((t, idx) => {
        const py = STAIR_SPEC.yLandingEnd + t * run;
        const pz = t * rise;
        return (
          <mesh key={idx} position={toThree(STAIR_SPEC.x + 0.04, py, pz + 0.46)} castShadow>
            <cylinderGeometry args={[0.016, 0.016, 0.92, 10]} />
            <meshStandardMaterial color="#1e293b" metalness={0.75} roughness={0.3} />
          </mesh>
        );
      })}
    </group>
  );
};
