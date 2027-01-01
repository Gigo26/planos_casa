import React, { useMemo, useState } from 'react';
import { ROOMS, getRoomArea } from '../../data/rooms';
import { SITE_CONFIG } from '../../data/siteConfig';
import { VEHICLE_SPEC } from '../../data/vehicle';
import { STAIR_SPEC } from '../../data/stairs';
import { runGeometryValidation } from '../../data/geometryValidator';
import {
  CameraPreset,
  LayerVisibility,
  SelectionTarget,
  WallDisplayMode,
  WallGroup,
} from '../../types/architecture';
import {
  LayoutGrid,
  Layers,
  Eye,
  Ruler,
  Car,
  ArrowUpRight,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react';

interface LeftSidebarProps {
  layers: LayerVisibility;
  selection: SelectionTarget;
  onSelect: (target: SelectionTarget) => void;
  onFocusRoom: (roomId: string) => void;
  onLayersChange: (next: LayerVisibility) => void;
  onCameraPreset: (preset: CameraPreset) => void;
  onApplyDollhouse: () => void;
}

type TabKey = 'rooms' | 'layers' | 'views' | 'measures';

const WALL_GROUP_LABELS: Record<WallGroup, string> = {
  facade: 'Muro Fachada Principal',
  perimeter: 'Muros Medianeros',
  garage: 'Muros de Cochera',
  stair: 'Tabique Escalera 2.º Piso',
  interior: 'Tabiques Interiores',
};

const CAMERA_PRESETS: { id: CameraPreset; label: string }[] = [
  { id: 'isometric', label: 'Isométrica' },
  { id: 'top', label: 'Superior (Planta 3D)' },
  { id: 'front', label: 'Frontal (Fachada)' },
  { id: 'back', label: 'Posterior' },
  { id: 'left', label: 'Lateral Izquierda' },
  { id: 'right', label: 'Lateral Derecha' },
  { id: 'interior', label: 'Vista Interior (Sala)' },
];

export const LeftSidebar: React.FC<LeftSidebarProps> = ({
  layers,
  selection,
  onSelect,
  onFocusRoom,
  onLayersChange,
  onCameraPreset,
  onApplyDollhouse,
}) => {
  const [tab, setTab] = useState<TabKey>('rooms');
  const validation = useMemo(() => runGeometryValidation(), []);
  const totalNetArea = useMemo(() => ROOMS.reduce((s, r) => s + getRoomArea(r), 0), []);

  const setWallMode = (wallMode: WallDisplayMode) => {
    onLayersChange({ ...layers, wallMode });
  };

  const toggleGroup = (g: WallGroup) => {
    onLayersChange({
      ...layers,
      wallGroups: { ...layers.wallGroups, [g]: !layers.wallGroups[g] },
    });
  };

  return (
    <aside className="sidebar left-sidebar">
      <div className="sidebar-tabs">
        <button type="button" className={tab === 'rooms' ? 'active' : ''} onClick={() => setTab('rooms')}>
          <LayoutGrid size={14} />
          <span>Ambientes</span>
        </button>
        <button type="button" className={tab === 'layers' ? 'active' : ''} onClick={() => setTab('layers')}>
          <Layers size={14} />
          <span>Capas</span>
        </button>
        <button type="button" className={tab === 'views' ? 'active' : ''} onClick={() => setTab('views')}>
          <Eye size={14} />
          <span>Vistas</span>
        </button>
        <button type="button" className={tab === 'measures' ? 'active' : ''} onClick={() => setTab('measures')}>
          <Ruler size={14} />
          <span>Medidas</span>
        </button>
      </div>

      <div className="sidebar-body">
        {tab === 'rooms' && (
          <div className="panel-section">
            <div className="section-title">Ambientes del 1.º Piso ({ROOMS.length})</div>
            <div className="room-list">
              {ROOMS.map((room) => {
                const isSelected = selection?.kind === 'room' && selection.id === room.id;
                return (
                  <button
                    key={room.id}
                    type="button"
                    className={`room-item ${isSelected ? 'selected' : ''}`}
                    onClick={() => {
                      onSelect({ kind: 'room', id: room.id });
                      onFocusRoom(room.id);
                    }}
                  >
                    <span className="room-swatch" style={{ background: room.planColor }} />
                    <div className="room-meta">
                      <span className="room-name">{room.shortName}</span>
                      <span className="room-dims">
                        {room.width.toFixed(2)} × {room.depth.toFixed(2)} m
                      </span>
                    </div>
                    <span className="room-area">{getRoomArea(room).toFixed(2)} m²</span>
                  </button>
                );
              })}
            </div>

            <div className="section-title" style={{ marginTop: 14 }}>
              Elementos Clave
            </div>
            <div className="room-list">
              <button
                type="button"
                className={`room-item ${selection?.kind === 'vehicle' ? 'selected' : ''}`}
                onClick={() => onSelect({ kind: 'vehicle', id: VEHICLE_SPEC.id })}
              >
                <Car size={15} className="item-icon" />
                <div className="room-meta">
                  <span className="room-name">Nissan Navara 2015</span>
                  <span className="room-dims">5.26 × 1.85 × 1.82 m</span>
                </div>
              </button>
              {STAIR_SPEC.treadCount > 0 && (
                <button
                  type="button"
                  className={`room-item ${selection?.kind === 'stair' ? 'selected' : ''}`}
                  onClick={() => onSelect({ kind: 'stair', id: STAIR_SPEC.id })}
                >
                  <ArrowUpRight size={15} className="item-icon" />
                  <div className="room-meta">
                    <span className="room-name">Escalera Independiente</span>
                    <span className="room-dims">{STAIR_SPEC.riserCount} pasos · +2.80 m</span>
                  </div>
                </button>
              )}
            </div>
          </div>
        )}

        {tab === 'layers' && (
          <div className="panel-section">
            <div className="section-title">Techo y Muros 3D</div>
            <label className="toggle-row">
              <input
                type="checkbox"
                checked={layers.roof}
                onChange={(e) => onLayersChange({ ...layers, roof: e.target.checked })}
              />
              <span>Losa de Techo 1.º Piso</span>
            </label>

            <div className="subsection-label">Modo de Muros</div>
            <div className="pill-grid">
              {(
                [
                  ['full', 'Completos'],
                  ['cutaway', 'Bajos (Maqueta)'],
                  ['transparent', 'Transparentes'],
                  ['hidden', 'Ocultos'],
                ] as [WallDisplayMode, string][]
              ).map(([m, lbl]) => (
                <button
                  key={m}
                  type="button"
                  className={layers.wallMode === m ? 'active' : ''}
                  onClick={() => setWallMode(m)}
                >
                  {lbl}
                </button>
              ))}
            </div>

            <div className="subsection-label">Grupos de Muros</div>
            {(Object.keys(WALL_GROUP_LABELS) as WallGroup[]).map((g) => (
              <label key={g} className="toggle-row">
                <input type="checkbox" checked={layers.wallGroups[g]} onChange={() => toggleGroup(g)} />
                <span>{WALL_GROUP_LABELS[g]}</span>
              </label>
            ))}

            {layers.hiddenWallIds.length > 0 && (
              <button
                type="button"
                className="secondary-btn"
                onClick={() => onLayersChange({ ...layers, hiddenWallIds: [] })}
              >
                <RotateCcw size={13} />
                <span>Restaurar {layers.hiddenWallIds.length} muro(s) oculto(s)</span>
              </button>
            )}

            <div className="section-title" style={{ marginTop: 14 }}>
              Mobiliario y Referencias
            </div>
            <label className="toggle-row">
              <input
                type="checkbox"
                checked={layers.furniture}
                onChange={(e) => onLayersChange({ ...layers, furniture: e.target.checked })}
              />
              <span>Mobiliario y Sanitarios 3D</span>
            </label>
            <label className="toggle-row">
              <input
                type="checkbox"
                checked={layers.vehicle}
                onChange={(e) => onLayersChange({ ...layers, vehicle: e.target.checked })}
              />
              <span>Nissan Navara 2015</span>
            </label>
            <label className="toggle-row">
              <input
                type="checkbox"
                checked={layers.secondFloorRef}
                onChange={(e) => onLayersChange({ ...layers, secondFloorRef: e.target.checked })}
              />
              <span>Referencia Nivel 2.º Piso (+2.80 m)</span>
            </label>

            <div className="section-title" style={{ marginTop: 14 }}>
              Capas de Plano 2D
            </div>
            <label className="toggle-row">
              <input
                type="checkbox"
                checked={layers.dimensions2D}
                onChange={(e) => onLayersChange({ ...layers, dimensions2D: e.target.checked })}
              />
              <span>Mostrar Cotas en 2D</span>
            </label>
            <label className="toggle-row">
              <input
                type="checkbox"
                checked={layers.furniture2D}
                onChange={(e) => onLayersChange({ ...layers, furniture2D: e.target.checked })}
              />
              <span>Mostrar Mobiliario en 2D</span>
            </label>
            <label className="toggle-row">
              <input
                type="checkbox"
                checked={layers.roomLabels2D}
                onChange={(e) => onLayersChange({ ...layers, roomLabels2D: e.target.checked })}
              />
              <span>Nombres y Áreas en 2D</span>
            </label>
          </div>
        )}

        {tab === 'views' && (
          <div className="panel-section">
            <div className="section-title">Vistas de Cámara 3D</div>
            <div className="preset-list">
              {CAMERA_PRESETS.map((p) => (
                <button key={p.id} type="button" className="preset-btn" onClick={() => onCameraPreset(p.id)}>
                  {p.label}
                </button>
              ))}
            </div>

            <div className="section-title" style={{ marginTop: 14 }}>
              Modos Arquitectónicos Rápidos
            </div>
            <button type="button" className="primary-btn" onClick={onApplyDollhouse}>
              Modo Maqueta Abierta (Dollhouse)
            </button>
            <button
              type="button"
              className="secondary-btn"
              onClick={() => {
                onLayersChange({
                  ...layers,
                  roof: true,
                  wallMode: 'full',
                  hiddenWallIds: [],
                  wallGroups: { facade: true, perimeter: true, garage: true, stair: true, interior: true },
                });
                onCameraPreset('front');
              }}
            >
              Fachada Exterior Completa
            </button>
          </div>
        )}

        {tab === 'measures' && (
          <div className="panel-section">
            <div className="section-title">Resumen del Terreno</div>
            <div className="stat-grid">
              <div className="stat-card">
                <span>Frente × Fondo</span>
                <strong>6.00 × 15.00 m</strong>
              </div>
              <div className="stat-card">
                <span>Área Terreno</span>
                <strong>{SITE_CONFIG.lotArea.toFixed(2)} m²</strong>
              </div>
              <div className="stat-card">
                <span>Área Útil Ambientes</span>
                <strong>{totalNetArea.toFixed(2)} m²</strong>
              </div>
              <div className="stat-card">
                <span>Muros (0.15/0.12)</span>
                <strong>{(SITE_CONFIG.lotArea - totalNetArea).toFixed(2)} m²</strong>
              </div>
            </div>

            <div className="section-title" style={{ marginTop: 14 }}>
              Verificación Geométrica
            </div>
            <div className="validation-list">
              {validation.map((v) => (
                <div key={v.id} className="validation-item">
                  <CheckCircle2 size={14} className="ok-icon" />
                  <div>
                    <div className="val-title">{v.label}</div>
                    <div className="val-detail">{v.detail}</div>
                  </div>
                </div>
              ))}
            </div>

            <p className="disclaimer-box">{SITE_CONFIG.disclaimer}</p>
          </div>
        )}
      </div>
    </aside>
  );
};
