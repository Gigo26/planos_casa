import React, { useState } from 'react';
import { ROOMS } from './data/rooms';
import {
  CameraPreset,
  LayerVisibility,
  Plan2DMode,
  SelectionTarget,
  ViewMode,
} from './types/architecture';
import { Scene3D } from './components/scene3d/Scene3D';
import { CameraRequest } from './components/scene3d/CameraController';
import { Plan2DViewer } from './components/plan2d/Plan2DViewer';
import { TopBar } from './components/ui/TopBar';
import { LeftSidebar } from './components/ui/LeftSidebar';
import { RightInspector } from './components/ui/RightInspector';

const INITIAL_LAYERS: LayerVisibility = {
  roof: false, // Inicia en modo abierto para ver inmediatamente la distribución interior + techo activable en 1 clic
  wallMode: 'full',
  wallGroups: {
    facade: true,
    perimeter: true,
    garage: true,
    stair: true,
    interior: true,
  },
  hiddenWallIds: [],
  furniture: true,
  vehicle: true,
  secondFloorRef: false,
  dimensions2D: true,
  furniture2D: true,
  roomLabels2D: true,
};

export const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('3d');
  const [plan2DMode, setPlan2DMode] = useState<Plan2DMode>('distribution');
  const [layers, setLayers] = useState<LayerVisibility>(INITIAL_LAYERS);
  const [selection, setSelection] = useState<SelectionTarget>(null);
  const [cameraRequest, setCameraRequest] = useState<CameraRequest>({
    preset: 'isometric',
    nonce: 0,
  });

  const isDollhouse = !layers.roof && layers.wallMode === 'cutaway';

  const triggerPreset = (preset: CameraPreset) => {
    setViewMode('3d');
    setCameraRequest((prev) => ({ preset, nonce: prev.nonce + 1 }));
  };

  const triggerFocusPoint = (pt: { x: number; y: number; z?: number }) => {
    setViewMode('3d');
    setCameraRequest((prev) => ({ focusPoint: pt, nonce: prev.nonce + 1 }));
  };

  const handleFocusRoom = (roomId: string) => {
    const room = ROOMS.find((r) => r.id === roomId);
    if (!room || viewMode !== '3d') return;
    triggerFocusPoint({ x: room.x + room.width / 2, y: room.y + room.depth / 2, z: 0.5 });
  };

  const handleToggleDollhouse = () => {
    if (isDollhouse) {
      setLayers((l) => ({ ...l, roof: true, wallMode: 'full' }));
    } else {
      setLayers((l) => ({ ...l, roof: false, wallMode: 'cutaway' }));
      triggerPreset('isometric');
    }
  };

  const handleHideWall = (wallId: string) => {
    setLayers((l) => ({
      ...l,
      hiddenWallIds: l.hiddenWallIds.includes(wallId) ? l.hiddenWallIds : [...l.hiddenWallIds, wallId],
    }));
    setSelection(null);
  };

  return (
    <div className="app-shell">
      <TopBar
        viewMode={viewMode}
        plan2DMode={plan2DMode}
        onViewModeChange={setViewMode}
        onPlan2DModeChange={setPlan2DMode}
        onResetCamera={() => triggerPreset('isometric')}
        onToggleDollhouse={handleToggleDollhouse}
        isDollhouse={isDollhouse}
      />

      <div className="workspace-grid">
        <LeftSidebar
          layers={layers}
          selection={selection}
          onSelect={setSelection}
          onFocusRoom={handleFocusRoom}
          onLayersChange={setLayers}
          onCameraPreset={triggerPreset}
          onApplyDollhouse={() => {
            setLayers((l) => ({ ...l, roof: false, wallMode: 'cutaway' }));
            triggerPreset('isometric');
          }}
        />

        <main className="viewport-area">
          {viewMode === '3d' ? (
            <Scene3D
              layers={layers}
              selection={selection}
              onSelect={setSelection}
              cameraRequest={cameraRequest}
            />
          ) : (
            <Plan2DViewer
              mode={plan2DMode}
              layers={layers}
              selection={selection}
              onSelect={setSelection}
            />
          )}
        </main>

        <RightInspector
          selection={selection}
          onFocusPoint={triggerFocusPoint}
          onHideWall={handleHideWall}
        />
      </div>
    </div>
  );
};

export default App;
