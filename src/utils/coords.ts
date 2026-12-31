import { WallDef, DoorDef, WindowDef } from '../types/architecture';

/**
 * Convierte coordenadas arquitectónicas (X ancho 0..6, Y profundidad 0..15, Z altura 0..3.5)
 * al sistema de Three.js (Y-up):
 * - threeX = x (izq 0 -> der 6)
 * - threeY = z (suelo 0 -> arriba)
 * - threeZ = -y (fachada 0 -> fondo -15)
 */
export function toThree(x: number, y: number, z = 0): [number, number, number] {
  return [x, z, -y];
}

export interface WallSegment3D {
  /** Start distance along wall centerline (meters) */
  s0: number;
  /** End distance along wall centerline (meters) */
  s1: number;
  /** Bottom elevation (meters) */
  z0: number;
  /** Top elevation (meters) */
  z1: number;
}

/**
 * Divide un muro en bloques sólidos exactos recortando todos sus vanos de puertas y ventanas
 * (jambas, dinteles y alféizares) para evitar z-fighting y lograr vanos reales.
 */
export function computeWallSolidBlocks(
  wall: WallDef,
  doors: DoorDef[],
  windows: WindowDef[],
  maxWallHeight: number
): WallSegment3D[] {
  const length = Math.hypot(wall.x2 - wall.x1, wall.y2 - wall.y1);
  const effectiveHeight = Math.min(wall.height, maxWallHeight);
  if (effectiveHeight <= 0.01) return [];

  interface OpeningSpan {
    s0: number;
    s1: number;
    z0: number;
    z1: number;
  }

  const spans: OpeningSpan[] = [];

  for (const d of doors) {
    if (d.wallId !== wall.id) continue;
    spans.push({
      s0: Math.max(0, d.offset - d.width / 2),
      s1: Math.min(length, d.offset + d.width / 2),
      z0: 0,
      z1: Math.min(d.height, effectiveHeight),
    });
  }

  for (const w of windows) {
    if (w.wallId !== wall.id) continue;
    spans.push({
      s0: Math.max(0, w.offset - w.width / 2),
      s1: Math.min(length, w.offset + w.width / 2),
      z0: w.sillHeight,
      z1: w.sillHeight + w.height,
    });
  }

  spans.sort((a, b) => a.s0 - b.s0);

  const blocks: WallSegment3D[] = [];
  let cursor = 0;

  for (const sp of spans) {
    if (sp.s0 > cursor + 0.005) {
      blocks.push({ s0: cursor, s1: sp.s0, z0: 0, z1: effectiveHeight });
    }
    // Sill below opening
    if (sp.z0 > 0.005) {
      const top = Math.min(sp.z0, effectiveHeight);
      if (top > 0.005) {
        blocks.push({ s0: sp.s0, s1: sp.s1, z0: 0, z1: top });
      }
    }
    // Lintel above opening
    if (effectiveHeight > sp.z1 + 0.005) {
      blocks.push({ s0: sp.s0, s1: sp.s1, z0: sp.z1, z1: effectiveHeight });
    }
    cursor = Math.max(cursor, sp.s1);
  }

  if (length > cursor + 0.005) {
    blocks.push({ s0: cursor, s1: length, z0: 0, z1: effectiveHeight });
  }

  return blocks;
}

export function getWallAngleAndLength(wall: WallDef) {
  const dx = wall.x2 - wall.x1;
  const dy = wall.y2 - wall.y1;
  const length = Math.hypot(dx, dy);
  const angle = Math.atan2(dy, dx);
  return { dx, dy, length, angle };
}
