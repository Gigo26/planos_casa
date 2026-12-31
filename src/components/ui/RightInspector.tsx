import React from 'react';
import { ROOMS, getRoomArea } from '../../data/rooms';
import { DOORS, WINDOWS } from '../../data/openings';
import { FURNITURE } from '../../data/furniture';
import { WALLS } from '../../data/walls';
import { STAIR_SPEC } from '../../data/stairs';
import { VEHICLE_SPEC } from '../../data/vehicle';
import { SITE_CONFIG } from '../../data/siteConfig';
import { SelectionTarget } from '../../types/architecture';
import { Crosshair, EyeOff, Info } from 'lucide-react';

interface RightInspectorProps {
  selection: SelectionTarget;
  onFocusPoint: (pt: { x: number; y: number; z?: number }) => void;
  onHideWall: (wallId: string) => void;
}

export const RightInspector: React.FC<RightInspectorProps> = ({
  selection,
  onFocusPoint,
  onHideWall,
}) => {
  if (!selection) {
    return (
      <aside className="sidebar right-sidebar">
        <div className="inspector-header">
          <Info size={15} />
          <span>Propiedades del Proyecto</span>
        </div>
        <div className="sidebar-body">
          <h2 className="prop-title">{SITE_CONFIG.proposalName}</h2>
          <p className="prop-desc">
            Haz clic en cualquier ambiente, puerta, ventana, mueble, escalera o en la Nissan Navara (tanto en 3D como en el plano 2D) para inspeccionar sus medidas reales.
          </p>
          <div className="kv-list">
            <div className="kv-row"><span>Terreno</span><strong>6.00 × 15.00 m</strong></div>
            <div className="kv-row"><span>Área Bruta</span><strong>90.00 m²</strong></div>
            <div className="kv-row"><span>Altura Libre Interior</span><strong>{SITE_CONFIG.clearHeight.toFixed(2)} m</strong></div>
            <div className="kv-row"><span>Altura Piso a Piso</span><strong>{SITE_CONFIG.floorToFloor.toFixed(2)} m</strong></div>
            <div className="kv-row"><span>Espesor Muros Ext.</span><strong>{SITE_CONFIG.exteriorWallThickness.toFixed(2)} m</strong></div>
            <div className="kv-row"><span>Espesor Tabiques</span><strong>{SITE_CONFIG.interiorWallThickness.toFixed(2)} m</strong></div>
          </div>
          <div className="notes-box">
            <strong>Controles 3D:</strong>
            <ul>
              <li>Arrastrar izquierdo: Rotar cámara</li>
              <li>Rueda del mouse: Acercar / alejar</li>
              <li>Arrastrar derecho: Desplazar cámara</li>
            </ul>
          </div>
        </div>
      </aside>
    );
  }

  if (selection.kind === 'room') {
    const room = ROOMS.find((r) => r.id === selection.id);
    if (!room) return null;
    const roomDoors = DOORS.filter((d) => d.roomIds.includes(room.id));
    const roomWindows = WINDOWS.filter((w) => w.roomIds.includes(room.id));
    const roomFurniture = FURNITURE.filter((f) => f.roomId === room.id);

    return (
      <aside className="sidebar right-sidebar">
        <div className="inspector-header">
          <span className="room-swatch" style={{ background: room.planColor }} />
          <span>Ambiente Seleccionado</span>
        </div>
        <div className="sidebar-body">
          <h2 className="prop-title">{room.name}</h2>
          <p className="prop-desc">{room.functionDesc}</p>

          <button
            type="button"
            className="primary-btn"
            onClick={() => onFocusPoint({ x: room.x + room.width / 2, y: room.y + room.depth / 2, z: 0.5 })}
          >
            <Crosshair size={14} />
            <span>Enfocar cámara en este ambiente</span>
          </button>

          <div className="kv-list">
            <div className="kv-row"><span>Ancho libre (X)</span><strong>{room.width.toFixed(2)} m</strong></div>
            <div className="kv-row"><span>Largo libre (Y)</span><strong>{room.depth.toFixed(2)} m</strong></div>
            <div className="kv-row"><span>Área útil</span><strong>{getRoomArea(room).toFixed(2)} m²</strong></div>
            <div className="kv-row">
              <span>Altura libre</span>
              <strong>{room.openSky ? 'A cielo abierto' : `${room.height.toFixed(2)} m`}</strong>
            </div>
          </div>

          <div className="subsection-label">Iluminación y Ventilación</div>
          <p className="prop-desc">{room.ventilation}</p>

          {roomDoors.length > 0 && (
            <>
              <div className="subsection-label">Puertas ({roomDoors.length})</div>
              <ul className="compact-list">
                {roomDoors.map((d) => (
                  <li key={d.id}>
                    <strong>{d.tag}</strong> {d.label} ({d.width.toFixed(2)} × {d.height.toFixed(2)} m)
                  </li>
                ))}
              </ul>
            </>
          )}

          {roomWindows.length > 0 && (
            <>
              <div className="subsection-label">Ventanas ({roomWindows.length})</div>
              <ul className="compact-list">
                {roomWindows.map((w) => (
                  <li key={w.id}>
                    <strong>{w.tag}</strong> {w.label} ({w.width.toFixed(2)} × {w.height.toFixed(2)} m, alf. {w.sillHeight.toFixed(2)} m)
                  </li>
                ))}
              </ul>
            </>
          )}

          {roomFurniture.length > 0 && (
            <>
              <div className="subsection-label">Mobiliario ({roomFurniture.length})</div>
              <ul className="compact-list">
                {roomFurniture.map((f) => (
                  <li key={f.id}>{f.label}</li>
                ))}
              </ul>
            </>
          )}

          <div className="notes-box">
            <strong>Observaciones técnicas:</strong>
            <ul>
              {room.notes.map((n, i) => (
                <li key={i}>{n}</li>
              ))}
            </ul>
          </div>
        </div>
      </aside>
    );
  }

  if (selection.kind === 'door') {
    const door = DOORS.find((d) => d.id === selection.id);
    if (!door) return null;
    return (
      <aside className="sidebar right-sidebar">
        <div className="inspector-header"><span>Puerta · {door.tag}</span></div>
        <div className="sidebar-body">
          <h2 className="prop-title">{door.label}</h2>
          <div className="kv-list">
            <div className="kv-row"><span>Código</span><strong>{door.tag}</strong></div>
            <div className="kv-row"><span>Ancho de vano</span><strong>{door.width.toFixed(2)} m</strong></div>
            <div className="kv-row"><span>Altura de vano</span><strong>{door.height.toFixed(2)} m</strong></div>
          </div>
          <p className="prop-desc">{door.notes}</p>
        </div>
      </aside>
    );
  }

  if (selection.kind === 'window') {
    const win = WINDOWS.find((w) => w.id === selection.id);
    if (!win) return null;
    return (
      <aside className="sidebar right-sidebar">
        <div className="inspector-header"><span>Ventana · {win.tag}</span></div>
        <div className="sidebar-body">
          <h2 className="prop-title">{win.label}</h2>
          <div className="kv-list">
            <div className="kv-row"><span>Código</span><strong>{win.tag}</strong></div>
            <div className="kv-row"><span>Ancho</span><strong>{win.width.toFixed(2)} m</strong></div>
            <div className="kv-row"><span>Alto</span><strong>{win.height.toFixed(2)} m</strong></div>
            <div className="kv-row"><span>Alféizar</span><strong>{win.sillHeight.toFixed(2)} m</strong></div>
          </div>
          <p className="prop-desc">{win.notes}</p>
        </div>
      </aside>
    );
  }

  if (selection.kind === 'vehicle') {
    return (
      <aside className="sidebar right-sidebar">
        <div className="inspector-header"><span>Vehículo de Referencia</span></div>
        <div className="sidebar-body">
          <h2 className="prop-title">{VEHICLE_SPEC.model}</h2>
          <button
            type="button"
            className="primary-btn"
            onClick={() => onFocusPoint({ x: VEHICLE_SPEC.x, y: VEHICLE_SPEC.y, z: 0.9 })}
          >
            <Crosshair size={14} />
            <span>Enfocar en Cochera</span>
          </button>
          <div className="kv-list">
            <div className="kv-row"><span>Largo</span><strong>{VEHICLE_SPEC.length.toFixed(2)} m</strong></div>
            <div className="kv-row"><span>Ancho (sin espejos)</span><strong>{VEHICLE_SPEC.width.toFixed(2)} m</strong></div>
            <div className="kv-row"><span>Altura</span><strong>{VEHICLE_SPEC.height.toFixed(2)} m</strong></div>
            <div className="kv-row"><span>Holgura lateral total</span><strong>1.00 m</strong></div>
            <div className="kv-row"><span>Holgura longitudinal</span><strong>0.29 m</strong></div>
          </div>
          <p className="prop-desc">
            Estacionada con 0.25 m hacia el muro medianero izquierdo y 0.75 m libres del lado del piloto para abrir la puerta cómodamente.
          </p>
        </div>
      </aside>
    );
  }

  if (selection.kind === 'stair') {
    return (
      <aside className="sidebar right-sidebar">
        <div className="inspector-header"><span>Escalera Independiente</span></div>
        <div className="sidebar-body">
          <h2 className="prop-title">{STAIR_SPEC.label}</h2>
          <button
            type="button"
            className="primary-btn"
            onClick={() => onFocusPoint({ x: STAIR_SPEC.x + 0.45, y: 2.8, z: 1.4 })}
          >
            <Crosshair size={14} />
            <span>Enfocar Escalera</span>
          </button>
          <div className="kv-list">
            <div className="kv-row"><span>Ancho libre</span><strong>{STAIR_SPEC.width.toFixed(2)} m</strong></div>
            <div className="kv-row"><span>Contrahuellas</span><strong>{STAIR_SPEC.riserCount} × {STAIR_SPEC.riserHeight.toFixed(3)} m</strong></div>
            <div className="kv-row"><span>Huellas</span><strong>{STAIR_SPEC.treadCount} × {STAIR_SPEC.treadDepth.toFixed(2)} m</strong></div>
            <div className="kv-row"><span>Desnivel salvado</span><strong>+{STAIR_SPEC.totalRise.toFixed(2)} m</strong></div>
            <div className="kv-row"><span>Desarrollo peldaños</span><strong>3.60 m</strong></div>
          </div>
          <p className="prop-desc">
            Acceso desde el vestíbulo frontal común (puerta principal única P1 de 1.00 m), completamente aislada del 1.º piso (puerta interior P2) para futura vivienda independiente en el 2.º nivel.
          </p>
        </div>
      </aside>
    );
  }

  if (selection.kind === 'wall') {
    const wall = WALLS.find((w) => w.id === selection.id);
    if (!wall) return null;
    const len = Math.hypot(wall.x2 - wall.x1, wall.y2 - wall.y1);
    return (
      <aside className="sidebar right-sidebar">
        <div className="inspector-header"><span>Muro Seleccionado</span></div>
        <div className="sidebar-body">
          <h2 className="prop-title">{wall.label}</h2>
          <div className="kv-list">
            <div className="kv-row"><span>Longitud</span><strong>{len.toFixed(2)} m</strong></div>
            <div className="kv-row"><span>Espesor</span><strong>{wall.thickness.toFixed(2)} m</strong></div>
            <div className="kv-row"><span>Altura</span><strong>{wall.height.toFixed(2)} m</strong></div>
          </div>
          <button type="button" className="secondary-btn" onClick={() => onHideWall(wall.id)}>
            <EyeOff size={14} />
            <span>Ocultar este muro en 3D</span>
          </button>
        </div>
      </aside>
    );
  }

  if (selection.kind === 'furniture') {
    const item = FURNITURE.find((f) => f.id === selection.id);
    if (!item) return null;
    return (
      <aside className="sidebar right-sidebar">
        <div className="inspector-header"><span>Mobiliario / Elemento</span></div>
        <div className="sidebar-body">
          <h2 className="prop-title">{item.label}</h2>
          <button
            type="button"
            className="primary-btn"
            onClick={() => onFocusPoint({ x: item.x, y: item.y, z: 0.6 })}
          >
            <Crosshair size={14} />
            <span>Enfocar elemento</span>
          </button>
          <div className="kv-list">
            <div className="kv-row"><span>Ancho</span><strong>{item.width.toFixed(2)} m</strong></div>
            <div className="kv-row"><span>Profundidad</span><strong>{item.depth.toFixed(2)} m</strong></div>
            <div className="kv-row"><span>Altura</span><strong>{item.height.toFixed(2)} m</strong></div>
          </div>
          {item.notes && <p className="prop-desc">{item.notes}</p>}
        </div>
      </aside>
    );
  }

  return null;
};
