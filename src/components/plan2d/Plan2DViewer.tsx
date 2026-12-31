import React, { useRef, useState } from 'react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { ROOMS, getRoomArea } from '../../data/rooms';
import { WALLS } from '../../data/walls';
import { DOORS, WINDOWS } from '../../data/openings';
import { STAIR_SPEC } from '../../data/stairs';
import { VEHICLE_SPEC } from '../../data/vehicle';
import { FURNITURE } from '../../data/furniture';
import { LayerVisibility, Plan2DMode, SelectionTarget } from '../../types/architecture';
import { getWallAngleAndLength } from '../../utils/coords';
import { ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';

interface Plan2DViewerProps {
  mode: Plan2DMode;
  layers: LayerVisibility;
  selection: SelectionTarget;
  onSelect: (target: SelectionTarget) => void;
}

const SCALE = 58; // px per meter
const MARGIN_X = 110;
const MARGIN_Y = 95;
const SVG_W = SITE_CONFIG.lotWidth * SCALE + MARGIN_X * 2;
const SVG_H = SITE_CONFIG.lotDepth * SCALE + MARGIN_Y * 2;

const sx = (x: number) => MARGIN_X + x * SCALE;
const sy = (y: number) => MARGIN_Y + (SITE_CONFIG.lotDepth - y) * SCALE;

export const Plan2DViewer: React.FC<Plan2DViewerProps> = ({ mode, layers, selection, onSelect }) => {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{ active: boolean; startX: number; startY: number; origX: number; origY: number }>({
    active: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
  });

  const showDimensions = layers.dimensions2D || mode === 'dimensioned';
  const showFurniture = (layers.furniture2D && mode !== 'openings') || mode === 'furniture';
  const showOpeningTags = mode === 'openings' || mode === 'dimensioned';

  const wallMap = new Map(WALLS.map((w) => [w.id, w]));

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.12 : 0.9;
    setZoom((z) => Math.max(0.55, Math.min(3.2, Number((z * factor).toFixed(2)))));
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    dragRef.current = { active: true, startX: e.clientX, startY: e.clientY, origX: pan.x, origY: pan.y };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!dragRef.current.active) return;
    setPan({
      x: dragRef.current.origX + (e.clientX - dragRef.current.startX),
      y: dragRef.current.origY + (e.clientY - dragRef.current.startY),
    });
  };

  const handleMouseUp = () => {
    dragRef.current.active = false;
  };

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  return (
    <div
      className="plan2d-container"
      onWheel={handleWheel}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <div className="plan2d-toolbar">
        <button type="button" onClick={() => setZoom((z) => Math.min(3.2, z * 1.18))} title="Acercar">
          <ZoomIn size={15} />
        </button>
        <span className="mono-badge">{Math.round(zoom * 100)}%</span>
        <button type="button" onClick={() => setZoom((z) => Math.max(0.55, z * 0.85))} title="Alejar">
          <ZoomOut size={15} />
        </button>
        <button type="button" onClick={resetView} title="Centrar plano">
          <Maximize2 size={15} />
        </button>
      </div>

      <svg
        className="plan2d-svg"
        viewBox={`0 0 ${SVG_W} ${SVG_H}`}
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          transformOrigin: 'center center',
        }}
        onClick={() => onSelect(null)}
      >
        <defs>
          <pattern id="patioHatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="10" stroke="#16a34a" strokeWidth="0.9" strokeOpacity="0.35" />
          </pattern>
        </defs>

        {/* Fondo lámina técnica */}
        <rect x={0} y={0} width={SVG_W} height={SVG_H} fill="#f8fafc" />

        {/* Indicador de calle / fachada */}
        <text
          x={sx(3.0)}
          y={sy(-0.95)}
          textAnchor="middle"
          fill="#475569"
          fontSize="11"
          fontWeight="700"
          letterSpacing="2"
        >
          CALLE / FACHADA PRINCIPAL (6.00 m)
        </text>
        <text x={sx(-0.45)} y={sy(7.5)} textAnchor="middle" fill="#64748b" fontSize="9.5" transform={`rotate(-90 ${sx(-0.45)} ${sy(7.5)})`}>
          MEDIANERO IZQUIERDO (VECINO)
        </text>
        <text x={sx(6.45)} y={sy(7.5)} textAnchor="middle" fill="#64748b" fontSize="9.5" transform={`rotate(90 ${sx(6.45)} ${sy(7.5)})`}>
          MEDIANERO DERECHO (VECINO)
        </text>
        <text x={sx(3.0)} y={sy(15.55)} textAnchor="middle" fill="#64748b" fontSize="9.5">
          LINDERO POSTERIOR (VECINO)
        </text>

        {/* Contorno exacto del terreno 6.00 × 15.00 m */}
        <rect
          x={sx(0)}
          y={sy(SITE_CONFIG.lotDepth)}
          width={SITE_CONFIG.lotWidth * SCALE}
          height={SITE_CONFIG.lotDepth * SCALE}
          fill="#ffffff"
          stroke="#0f172a"
          strokeWidth="2"
        />

        {/* Ambientes */}
        {ROOMS.map((room) => {
          const isSelected = selection?.kind === 'room' && selection.id === room.id;
          const rx = sx(room.x);
          const ry = sy(room.y + room.depth);
          const rw = room.width * SCALE;
          const rh = room.depth * SCALE;

          return (
            <g
              key={room.id}
              style={{ cursor: 'pointer' }}
              onClick={(e) => {
                e.stopPropagation();
                onSelect({ kind: 'room', id: room.id });
              }}
            >
              <rect
                x={rx}
                y={ry}
                width={rw}
                height={rh}
                fill={isSelected ? '#bae6fd' : mode === 'distribution' ? room.planColor : '#ffffff'}
                stroke={isSelected ? '#0284c7' : '#cbd5e1'}
                strokeWidth={isSelected ? 2.2 : 0.7}
              />
              {room.openSky && (
                <>
                  <rect x={rx} y={ry} width={rw} height={rh} fill="url(#patioHatch)" />
                  <line x1={rx} y1={ry} x2={rx + rw} y2={ry + rh} stroke="#15803d" strokeWidth="0.9" strokeDasharray="4 3" />
                  <line x1={rx + rw} y1={ry} x2={rx} y2={ry + rh} stroke="#15803d" strokeWidth="0.9" strokeDasharray="4 3" />
                </>
              )}
              {layers.roomLabels2D && (
                <g pointerEvents="none">
                  <text
                    x={rx + rw / 2}
                    y={ry + rh / 2 - 4}
                    textAnchor="middle"
                    fill="#0f172a"
                    fontSize={room.width < 1.3 ? '8' : '9.5'}
                    fontWeight="700"
                  >
                    {room.shortName}
                  </text>
                  <text
                    x={rx + rw / 2}
                    y={ry + rh / 2 + 8}
                    textAnchor="middle"
                    fill="#334155"
                    fontSize="8"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {room.width.toFixed(2)}×{room.depth.toFixed(2)}m ({getRoomArea(room)}m²)
                  </text>
                  {room.openSky && (
                    <text x={rx + rw / 2} y={ry + rh / 2 + 19} textAnchor="middle" fill="#15803d" fontSize="7.5" fontWeight="700">
                      VACÍO / CIELO ABIERTO
                    </text>
                  )}
                </g>
              )}
            </g>
          );
        })}

        {/* Escalera 2D con 15 huellas y flecha de subida */}
        <g
          style={{ cursor: 'pointer' }}
          onClick={(e) => {
            e.stopPropagation();
            onSelect({ kind: 'stair', id: STAIR_SPEC.id });
          }}
        >
          {Array.from({ length: STAIR_SPEC.treadCount }).map((_, i) => {
            const yPos = STAIR_SPEC.yLandingEnd + i * STAIR_SPEC.treadDepth;
            return (
              <line
                key={i}
                x1={sx(STAIR_SPEC.x)}
                y1={sy(yPos)}
                x2={sx(STAIR_SPEC.x + STAIR_SPEC.width)}
                y2={sy(yPos)}
                stroke={selection?.kind === 'stair' ? '#0284c7' : '#475569'}
                strokeWidth="1"
              />
            );
          })}
          {/* Línea de huella y flecha SUBE */}
          <line
            x1={sx(STAIR_SPEC.x + STAIR_SPEC.width / 2)}
            y1={sy(STAIR_SPEC.yLandingEnd)}
            x2={sx(STAIR_SPEC.x + STAIR_SPEC.width / 2)}
            y2={sy(STAIR_SPEC.yStepsEnd)}
            stroke="#0284c7"
            strokeWidth="1.4"
          />
          <polygon
            points={`${sx(STAIR_SPEC.x + STAIR_SPEC.width / 2)},${sy(STAIR_SPEC.yStepsEnd)} ${sx(STAIR_SPEC.x + STAIR_SPEC.width / 2) - 4},${sy(STAIR_SPEC.yStepsEnd) + 7} ${sx(STAIR_SPEC.x + STAIR_SPEC.width / 2) + 4},${sy(STAIR_SPEC.yStepsEnd) + 7}`}
            fill="#0284c7"
          />
          <text
            x={sx(STAIR_SPEC.x + STAIR_SPEC.width / 2)}
            y={sy(STAIR_SPEC.yLandingEnd - 0.35)}
            textAnchor="middle"
            fill="#0284c7"
            fontSize="7.5"
            fontWeight="700"
          >
            SUBE 16P
          </text>
        </g>

        {/* Mobiliario 2D y Nissan Navara 2015 */}
        {showFurniture && (
          <g>
            {/* Nissan Navara 2015 en planta */}
            {layers.vehicle && (
              <g
                style={{ cursor: 'pointer' }}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect({ kind: 'vehicle', id: VEHICLE_SPEC.id });
                }}
              >
                <rect
                  x={sx(VEHICLE_SPEC.x - VEHICLE_SPEC.width / 2)}
                  y={sy(VEHICLE_SPEC.y + VEHICLE_SPEC.length / 2)}
                  width={VEHICLE_SPEC.width * SCALE}
                  height={VEHICLE_SPEC.length * SCALE}
                  rx={8}
                  fill={selection?.kind === 'vehicle' ? '#7dd3fc' : '#cbd5e1'}
                  fillOpacity="0.65"
                  stroke={selection?.kind === 'vehicle' ? '#0284c7' : '#334155'}
                  strokeWidth="1.5"
                />
                {/* Cabina */}
                <rect
                  x={sx(VEHICLE_SPEC.x - VEHICLE_SPEC.width * 0.42)}
                  y={sy(VEHICLE_SPEC.y + 0.9)}
                  width={VEHICLE_SPEC.width * 0.84 * SCALE}
                  height={1.9 * SCALE}
                  rx={4}
                  fill="#94a3b8"
                  fillOpacity="0.55"
                  stroke="#334155"
                  strokeWidth="1"
                />
                {/* Tolva */}
                <rect
                  x={sx(VEHICLE_SPEC.x - VEHICLE_SPEC.width * 0.42)}
                  y={sy(VEHICLE_SPEC.y + VEHICLE_SPEC.length / 2 - 0.12)}
                  width={VEHICLE_SPEC.width * 0.84 * SCALE}
                  height={1.45 * SCALE}
                  fill="none"
                  stroke="#475569"
                  strokeWidth="1"
                  strokeDasharray="3 2"
                />
                <text
                  x={sx(VEHICLE_SPEC.x)}
                  y={sy(VEHICLE_SPEC.y - 0.05)}
                  textAnchor="middle"
                  fill="#0f172a"
                  fontSize="8.5"
                  fontWeight="700"
                >
                  NISSAN NAVARA 2015
                </text>
                <text
                  x={sx(VEHICLE_SPEC.x)}
                  y={sy(VEHICLE_SPEC.y - 0.35)}
                  textAnchor="middle"
                  fill="#334155"
                  fontSize="7.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  5.26 × 1.85 m
                </text>
              </g>
            )}

            {/* Círculo de giro accesible Ø1.20m en Baño Privado */}
            <circle
              cx={sx(4.55)}
              cy={sy(13.45)}
              r={0.6 * SCALE}
              fill="none"
              stroke="#0d9488"
              strokeWidth="1"
              strokeDasharray="4 3"
            />
            <text x={sx(4.55)} y={sy(13.45) + 3} textAnchor="middle" fill="#0f766e" fontSize="7" fontWeight="600">
              Ø1.20m
            </text>

            {/* Mobiliario individual */}
            {FURNITURE.filter((f) => f.type !== 'rug' && f.type !== 'kitchen-upper' && f.type !== 'hood').map((item) => {
              const isSelected = selection?.kind === 'furniture' && selection.id === item.id;
              const deg = -(item.rotation * 180) / Math.PI;
              const cx = sx(item.x);
              const cy = sy(item.y);
              const wPx = item.width * SCALE;
              const dPx = item.depth * SCALE;

              return (
                <g
                  key={item.id}
                  transform={`translate(${cx}, ${cy}) rotate(${deg})`}
                  style={{ cursor: 'pointer' }}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelect({ kind: 'furniture', id: item.id });
                  }}
                >
                  <rect
                    x={-wPx / 2}
                    y={-dPx / 2}
                    width={wPx}
                    height={dPx}
                    rx={item.type.includes('toilet') || item.type.includes('chair') ? 4 : 2}
                    fill={isSelected ? '#38bdf8' : item.type === 'planter' ? '#bbf7d0' : '#e2e8f0'}
                    fillOpacity={item.type === 'shower-curbless' ? 0.35 : 0.72}
                    stroke={isSelected ? '#0284c7' : '#475569'}
                    strokeWidth={isSelected ? 1.8 : 1}
                  />
                </g>
              );
            })}
          </g>
        )}

        {/* Muros en planta con espesores reales */}
        {WALLS.map((wall) => {
          const isSelected = selection?.kind === 'wall' && selection.id === wall.id;
          return (
            <line
              key={wall.id}
              x1={sx(wall.x1)}
              y1={sy(wall.y1)}
              x2={sx(wall.x2)}
              y2={sy(wall.y2)}
              stroke={isSelected ? '#0284c7' : '#0f172a'}
              strokeWidth={wall.thickness * SCALE}
              strokeLinecap="square"
              style={{ cursor: 'pointer' }}
              onClick={(e) => {
                e.stopPropagation();
                onSelect({ kind: 'wall', id: wall.id });
              }}
            />
          );
        })}

        {/* Vanos de Puertas y Arcos de Abatimiento */}
        {DOORS.map((door) => {
          const wall = wallMap.get(door.wallId);
          if (!wall) return null;
          const { dx, dy, length } = getWallAngleAndLength(wall);
          const ux = dx / length;
          const uy = dy / length;
          const nx = -uy;
          const ny = ux;

          const s0 = door.offset - door.width / 2;
          const s1 = door.offset + door.width / 2;
          const x0 = wall.x1 + ux * s0;
          const y0 = wall.y1 + uy * s0;
          const x1 = wall.x1 + ux * s1;
          const y1 = wall.y1 + uy * s1;

          const isSelected = selection?.kind === 'door' && selection.id === door.id;
          const strokeCol = isSelected ? '#0284c7' : mode === 'openings' ? '#dc2626' : '#b45309';

          // Hinge & open tip
          const hx = door.hingeSide === -1 ? x0 : x1;
          const hy = door.hingeSide === -1 ? y0 : y1;
          const lx = door.hingeSide === -1 ? x1 : x0;
          const ly = door.hingeSide === -1 ? y1 : y0;
          const tipX = hx + nx * door.swingSign * door.width;
          const tipY = hy + ny * door.swingSign * door.width;

          const rPx = door.width * SCALE;

          return (
            <g
              key={door.id}
              style={{ cursor: 'pointer' }}
              onClick={(e) => {
                e.stopPropagation();
                onSelect({ kind: 'door', id: door.id });
              }}
            >
              {/* Limpiar muro en el vano */}
              <line
                x1={sx(x0)}
                y1={sy(y0)}
                x2={sx(x1)}
                y2={sy(y1)}
                stroke="#ffffff"
                strokeWidth={wall.thickness * SCALE + 1.5}
              />
              {door.kind === 'garage' ? (
                <>
                  {/* 2 hojas batientes abriendo hacia afuera (calle, -Y) */}
                  <line
                    x1={sx(x0)}
                    y1={sy(y0)}
                    x2={sx(x0)}
                    y2={sy(y0 - door.width / 2)}
                    stroke={strokeCol}
                    strokeWidth="2"
                  />
                  <path
                    d={`M ${sx((x0 + x1) / 2)} ${sy(y0)} A ${(door.width / 2) * SCALE} ${(door.width / 2) * SCALE} 0 0 1 ${sx(x0)} ${sy(y0 - door.width / 2)}`}
                    fill="none"
                    stroke={strokeCol}
                    strokeWidth="1"
                    strokeDasharray="3 2"
                  />
                  <line
                    x1={sx(x1)}
                    y1={sy(y1)}
                    x2={sx(x1)}
                    y2={sy(y1 - door.width / 2)}
                    stroke={strokeCol}
                    strokeWidth="2"
                  />
                  <path
                    d={`M ${sx((x0 + x1) / 2)} ${sy(y1)} A ${(door.width / 2) * SCALE} ${(door.width / 2) * SCALE} 0 0 0 ${sx(x1)} ${sy(y1 - door.width / 2)}`}
                    fill="none"
                    stroke={strokeCol}
                    strokeWidth="1"
                    strokeDasharray="3 2"
                  />
                </>
              ) : (
                <>
                  {/* Hoja abierta 90° */}
                  <line x1={sx(hx)} y1={sy(hy)} x2={sx(tipX)} y2={sy(tipY)} stroke={strokeCol} strokeWidth="1.8" />
                  {/* Arco de barrido */}
                  <path
                    d={`M ${sx(lx)} ${sy(ly)} A ${rPx} ${rPx} 0 0 ${door.hingeSide * door.swingSign > 0 ? 1 : 0} ${sx(tipX)} ${sy(tipY)}`}
                    fill="none"
                    stroke={strokeCol}
                    strokeWidth="0.95"
                    strokeDasharray="3 2"
                  />
                </>
              )}
              {showOpeningTags && (
                <g>
                  <circle cx={sx((x0 + x1) / 2)} cy={sy((y0 + y1) / 2)} r="9" fill="#ffffff" stroke={strokeCol} strokeWidth="1.2" />
                  <text
                    x={sx((x0 + x1) / 2)}
                    y={sy((y0 + y1) / 2) + 3}
                    textAnchor="middle"
                    fill={strokeCol}
                    fontSize="7.5"
                    fontWeight="700"
                  >
                    {door.tag}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Vanos de Ventanas */}
        {WINDOWS.map((win) => {
          const wall = wallMap.get(win.wallId);
          if (!wall) return null;
          const { dx, dy, length } = getWallAngleAndLength(wall);
          const ux = dx / length;
          const uy = dy / length;
          const s0 = win.offset - win.width / 2;
          const s1 = win.offset + win.width / 2;
          const x0 = wall.x1 + ux * s0;
          const y0 = wall.y1 + uy * s0;
          const x1 = wall.x1 + ux * s1;
          const y1 = wall.y1 + uy * s1;

          const isSelected = selection?.kind === 'window' && selection.id === win.id;
          const winCol = isSelected ? '#0284c7' : '#0ea5e9';

          return (
            <g
              key={win.id}
              style={{ cursor: 'pointer' }}
              onClick={(e) => {
                e.stopPropagation();
                onSelect({ kind: 'window', id: win.id });
              }}
            >
              <line
                x1={sx(x0)}
                y1={sy(y0)}
                x2={sx(x1)}
                y2={sy(y1)}
                stroke="#e0f2fe"
                strokeWidth={wall.thickness * SCALE}
              />
              <line x1={sx(x0)} y1={sy(y0)} x2={sx(x1)} y2={sy(y1)} stroke={winCol} strokeWidth="2.5" />
              {showOpeningTags && (
                <g>
                  <rect
                    x={sx((x0 + x1) / 2) - 10}
                    y={sy((y0 + y1) / 2) - 7}
                    width="20"
                    height="14"
                    rx="3"
                    fill="#ffffff"
                    stroke={winCol}
                    strokeWidth="1.2"
                  />
                  <text
                    x={sx((x0 + x1) / 2)}
                    y={sy((y0 + y1) / 2) + 3}
                    textAnchor="middle"
                    fill={winCol}
                    fontSize="7.5"
                    fontWeight="700"
                  >
                    {win.tag}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* COTAS REALES DINÁMICAS */}
        {showDimensions && (
          <g fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#0f172a">
            {/* Cota general inferior (6.00 m) */}
            <line x1={sx(0)} y1={sy(-0.45)} x2={sx(6.0)} y2={sy(-0.45)} stroke="#0f172a" strokeWidth="1" />
            <line x1={sx(0)} y1={sy(-0.3)} x2={sx(0)} y2={sy(-0.6)} stroke="#0f172a" strokeWidth="1" />
            <line x1={sx(6.0)} y1={sy(-0.3)} x2={sx(6.0)} y2={sy(-0.6)} stroke="#0f172a" strokeWidth="1" />
            <rect x={sx(3.0) - 24} y={sy(-0.45) - 7} width="48" height="14" fill="#f8fafc" />
            <text x={sx(3.0)} y={sy(-0.45) + 3.5} textAnchor="middle" fontWeight="700">
              6.00 m
            </text>

            {/* Cota general izquierda (15.00 m) */}
            <line x1={sx(-0.85)} y1={sy(0)} x2={sx(-0.85)} y2={sy(15.0)} stroke="#0f172a" strokeWidth="1" />
            <line x1={sx(-0.7)} y1={sy(0)} x2={sx(-1.0)} y2={sy(0)} stroke="#0f172a" strokeWidth="1" />
            <line x1={sx(-0.7)} y1={sy(15.0)} x2={sx(-1.0)} y2={sy(15.0)} stroke="#0f172a" strokeWidth="1" />
            <text
              x={sx(-0.98)}
              y={sy(7.5)}
              textAnchor="middle"
              fontWeight="700"
              transform={`rotate(-90 ${sx(-0.98)} ${sy(7.5)})`}
            >
              15.00 m
            </text>

            {/* Cotas parciales eje izquierdo (Y) */}
            {[
              { y0: 0.15, y1: 5.7, label: '5.55' },
              { y0: 5.85, y1: 9.0, label: '3.15' },
              { y0: 9.12, y1: 11.65, label: '2.53' },
              { y0: 11.77, y1: 14.85, label: '3.08' },
            ].map((seg, i) => (
              <g key={i}>
                <line x1={sx(-0.22)} y1={sy(seg.y0)} x2={sx(-0.22)} y2={sy(seg.y1)} stroke="#475569" strokeWidth="0.9" />
                <text
                  x={sx(-0.28)}
                  y={sy((seg.y0 + seg.y1) / 2)}
                  textAnchor="middle"
                  fontSize="8"
                  fill="#334155"
                  transform={`rotate(-90 ${sx(-0.28)} ${sy((seg.y0 + seg.y1) / 2)})`}
                >
                  {seg.label}
                </text>
              </g>
            ))}

            {/* Cotas parciales eje derecho (Y) */}
            {[
              { y0: 0.15, y1: 2.25, label: '2.10' },
              { y0: 2.25, y1: 5.85, label: '3.60' },
              { y0: 5.85, y1: 9.0, label: '3.15' },
              { y0: 9.12, y1: 10.52, label: '1.40' },
              { y0: 10.64, y1: 12.68, label: '2.04' },
              { y0: 12.8, y1: 14.85, label: '2.05' },
            ].map((seg, i) => (
              <g key={i}>
                <line x1={sx(6.22)} y1={sy(seg.y0)} x2={sx(6.22)} y2={sy(seg.y1)} stroke="#475569" strokeWidth="0.9" />
                <text
                  x={sx(6.32)}
                  y={sy((seg.y0 + seg.y1) / 2)}
                  textAnchor="middle"
                  fontSize="8"
                  fill="#334155"
                  transform={`rotate(90 ${sx(6.32)} ${sy((seg.y0 + seg.y1) / 2)})`}
                >
                  {seg.label}
                </text>
              </g>
            ))}

            {/* Cotas parciales superiores (X posterior) */}
            {[
              { x0: 0.15, x1: 3.83, label: '3.68' },
              { x0: 3.95, x1: 5.85, label: '1.90' },
            ].map((seg, i) => (
              <g key={i}>
                <line x1={sx(seg.x0)} y1={sy(15.22)} x2={sx(seg.x1)} y2={sy(15.22)} stroke="#475569" strokeWidth="0.9" />
                <text x={sx((seg.x0 + seg.x1) / 2)} y={sy(15.32)} textAnchor="middle" fontSize="8" fill="#334155">
                  {seg.label} m
                </text>
              </g>
            ))}
          </g>
        )}

        {/* Escala gráfica */}
        <g transform={`translate(${MARGIN_X}, ${SVG_H - 28})`}>
          <rect x={0} y={0} width={SCALE} height={5} fill="#0f172a" />
          <rect x={SCALE} y={0} width={SCALE} height={5} fill="#ffffff" stroke="#0f172a" strokeWidth="1" />
          <text x={0} y={16} fontSize="8" fontFamily="JetBrains Mono, monospace" fill="#334155">
            0 m
          </text>
          <text x={SCALE} y={16} textAnchor="middle" fontSize="8" fontFamily="JetBrains Mono, monospace" fill="#334155">
            1 m
          </text>
          <text x={SCALE * 2} y={16} textAnchor="middle" fontSize="8" fontFamily="JetBrains Mono, monospace" fill="#334155">
            2 m
          </text>
        </g>

        {/* Referencia de escala y propuesta */}
        <text
          x={SVG_W - MARGIN_X}
          y={SVG_H - 14}
          textAnchor="end"
          fontSize="8.5"
          fontFamily="JetBrains Mono, monospace"
          fill="#475569"
        >
          PROPUESTA C — 1.º PISO (90.00 m²) | MUROS: 0.15 / 0.12 m
        </text>
      </svg>
    </div>
  );
};
