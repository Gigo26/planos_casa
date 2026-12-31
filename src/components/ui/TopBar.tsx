import React from 'react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { Plan2DMode, ViewMode } from '../../types/architecture';
import { Box, Map as MapIcon, RotateCcw, Maximize, Layers } from 'lucide-react';

interface TopBarProps {
  viewMode: ViewMode;
  plan2DMode: Plan2DMode;
  onViewModeChange: (mode: ViewMode) => void;
  onPlan2DModeChange: (mode: Plan2DMode) => void;
  onResetCamera: () => void;
  onToggleDollhouse: () => void;
  isDollhouse: boolean;
}

const PLAN_LABELS: Record<Plan2DMode, string> = {
  distribution: 'Distribución',
  dimensioned: 'Acotado',
  furniture: 'Mobiliario',
  openings: 'Puertas / Ventanas',
};

export const TopBar: React.FC<TopBarProps> = ({
  viewMode,
  plan2DMode,
  onViewModeChange,
  onPlan2DModeChange,
  onResetCamera,
  onToggleDollhouse,
  isDollhouse,
}) => {
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  };

  return (
    <header className="topbar">
      <div className="topbar-brand">
        <div className="brand-dot" />
        <div>
          <h1>{SITE_CONFIG.projectName}</h1>
          <span className="brand-sub">Propuesta C · 1.º Piso (90.00 m²) · Entre Medianeros</span>
        </div>
      </div>

      <div className="topbar-center">
        <div className="segmented-control">
          <button
            type="button"
            className={viewMode === '3d' ? 'active' : ''}
            onClick={() => onViewModeChange('3d')}
          >
            <Box size={15} />
            <span>Modelo 3D</span>
          </button>
          <button
            type="button"
            className={viewMode === '2d' ? 'active' : ''}
            onClick={() => onViewModeChange('2d')}
          >
            <MapIcon size={15} />
            <span>Planos 2D</span>
          </button>
        </div>

        {viewMode === '2d' && (
          <div className="submode-bar">
            {(Object.keys(PLAN_LABELS) as Plan2DMode[]).map((m) => (
              <button
                key={m}
                type="button"
                className={plan2DMode === m ? 'active' : ''}
                onClick={() => onPlan2DModeChange(m)}
              >
                {PLAN_LABELS[m]}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="topbar-actions">
        <span className="status-pill">
          {viewMode === '3d' ? (isDollhouse ? 'Maqueta 3D' : 'Vista 3D') : `2D · ${PLAN_LABELS[plan2DMode]}`}
        </span>
        {viewMode === '3d' && (
          <>
            <button
              type="button"
              className={`action-btn ${isDollhouse ? 'active' : ''}`}
              onClick={onToggleDollhouse}
              title="Modo Maqueta Abierta (Dollhouse)"
            >
              <Layers size={15} />
              <span>Maqueta</span>
            </button>
            <button type="button" className="action-btn" onClick={onResetCamera} title="Reiniciar cámara">
              <RotateCcw size={15} />
              <span>Reiniciar</span>
            </button>
          </>
        )}
        <button type="button" className="action-btn icon-only" onClick={toggleFullscreen} title="Pantalla completa">
          <Maximize size={15} />
        </button>
      </div>
    </header>
  );
};
