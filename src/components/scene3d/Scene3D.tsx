import React from 'react';
import { Canvas } from '@react-three/fiber';
import { Grid } from '@react-three/drei';
import { LayerVisibility, SelectionTarget } from '../../types/architecture';
import { Floors3D } from './Floors3D';
import { Walls3D } from './Walls3D';
import { Openings3D } from './Openings3D';
import { Roof3D } from './Roof3D';
import { Stairs3D } from './Stairs3D';
import { NissanNavara3D } from './NissanNavara3D';
import { Furniture3D } from './Furniture3D';
import { CameraController, CameraRequest } from './CameraController';

interface Scene3DProps {
  layers: LayerVisibility;
  selection: SelectionTarget;
  onSelect: (target: SelectionTarget) => void;
  cameraRequest: CameraRequest;
}

export const Scene3D: React.FC<Scene3DProps> = ({
  layers,
  selection,
  onSelect,
  cameraRequest,
}) => {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [12.5, 11.5, 6.5], fov: 42, near: 0.1, far: 120 }}
      onPointerMissed={() => onSelect(null)}
      style={{ width: '100%', height: '100%', background: '#0f172a' }}
    >
      <color attach="background" args={['#111827']} />
      <fog attach="fog" args={['#111827', 30, 68]} />

      {/* Iluminación arquitectónica natural */}
      <hemisphereLight args={['#e0f2fe', '#334155', 0.85]} />
      <directionalLight
        position={[12, 18, 10]}
        intensity={1.35}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={16}
        shadow-camera-bottom={-16}
        shadow-camera-near={1}
        shadow-camera-far={50}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[-10, 10, -14]} intensity={0.45} color="#cbd5e1" />

      {/* Grilla métrica de referencia */}
      <Grid
        position={[3, -0.02, -7.5]}
        args={[26, 32]}
        cellSize={1}
        cellThickness={0.4}
        cellColor="#334155"
        sectionSize={5}
        sectionThickness={0.9}
        sectionColor="#475569"
        fadeDistance={36}
      />

      <CameraController request={cameraRequest} />

      <Floors3D selection={selection} onSelect={onSelect} />
      <Walls3D layers={layers} selection={selection} onSelect={onSelect} />
      <Openings3D layers={layers} selection={selection} onSelect={onSelect} />
      <Roof3D layers={layers} />
      <Stairs3D selection={selection} onSelect={onSelect} />
      <NissanNavara3D visible={layers.vehicle} selection={selection} onSelect={onSelect} />
      <Furniture3D visible={layers.furniture} selection={selection} onSelect={onSelect} />
    </Canvas>
  );
};
