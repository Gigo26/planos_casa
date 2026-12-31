import React, { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { CameraPreset } from '../../types/architecture';
import { toThree } from '../../utils/coords';

export interface CameraRequest {
  preset?: CameraPreset;
  focusPoint?: { x: number; y: number; z?: number };
  nonce: number;
}

interface CameraControllerProps {
  request: CameraRequest;
}

const PRESET_VIEWS: Record<CameraPreset, { pos: [number, number, number]; target: [number, number, number] }> = {
  isometric: { pos: [12.5, 11.5, 6.5], target: [3.0, 1.0, -7.5] },
  top: { pos: [3.0, 21.5, -7.49], target: [3.0, 0.0, -7.5] },
  front: { pos: [3.0, 2.4, 9.5], target: [3.0, 1.5, -2.0] },
  back: { pos: [3.0, 4.5, -24.0], target: [3.0, 1.4, -12.0] },
  left: { pos: [-13.0, 5.0, -7.5], target: [3.0, 1.4, -7.5] },
  right: { pos: [19.0, 5.0, -7.5], target: [3.0, 1.4, -7.5] },
  interior: { pos: [3.8, 1.75, -5.2], target: [2.2, 1.25, -8.8] },
};

export const CameraController: React.FC<CameraControllerProps> = ({ request }) => {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera } = useThree();
  const goalPos = useRef<THREE.Vector3 | null>(null);
  const goalTarget = useRef<THREE.Vector3 | null>(null);

  useEffect(() => {
    if (request.focusPoint) {
      const [tx, ty, tz] = toThree(request.focusPoint.x, request.focusPoint.y, request.focusPoint.z ?? 0.6);
      goalTarget.current = new THREE.Vector3(tx, ty, tz);
      goalPos.current = new THREE.Vector3(tx + 3.2, 4.2, tz + 3.8);
      return;
    }
    if (request.preset) {
      const cfg = PRESET_VIEWS[request.preset];
      goalPos.current = new THREE.Vector3(...cfg.pos);
      goalTarget.current = new THREE.Vector3(...cfg.target);
    }
  }, [request]);

  useFrame((_, delta) => {
    if (!goalPos.current || !goalTarget.current || !controlsRef.current) return;
    const t = Math.min(1, delta * 5.5);
    camera.position.lerp(goalPos.current, t);
    controlsRef.current.target.lerp(goalTarget.current, t);
    controlsRef.current.update();

    if (
      camera.position.distanceTo(goalPos.current) < 0.03 &&
      controlsRef.current.target.distanceTo(goalTarget.current) < 0.03
    ) {
      goalPos.current = null;
      goalTarget.current = null;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.08}
      maxPolarAngle={Math.PI / 2 - 0.02}
      minDistance={1.5}
      maxDistance={38}
      target={[3.0, 1.0, -7.5]}
    />
  );
};
