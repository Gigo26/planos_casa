export type ViewMode = '3d' | '2d';

export type Plan2DMode = 'distribution' | 'dimensioned' | 'furniture' | 'openings';

export type CameraPreset =
  | 'isometric'
  | 'top'
  | 'front'
  | 'back'
  | 'left'
  | 'right'
  | 'interior';

export type WallDisplayMode = 'full' | 'cutaway' | 'transparent' | 'hidden';

export type WallGroup = 'perimeter' | 'facade' | 'garage' | 'stair' | 'interior';

export type RoomCategory = 'exterior' | 'service' | 'circulation' | 'social' | 'private' | 'bath';

export interface RoomDef {
  id: string;
  name: string;
  shortName: string;
  category: RoomCategory;
  /** Bounds in meters (X: 0..6 width, Y: 0..15 depth) */
  x: number;
  y: number;
  width: number;
  depth: number;
  /** Clear ceiling height in meters (0 if open sky) */
  height: number;
  openSky?: boolean;
  floorColor: string;
  planColor: string;
  floorMaterial: 'concrete' | 'porcelain' | 'ceramic' | 'wood' | 'stone';
  functionDesc: string;
  ventilation: string;
  notes: string[];
}

export interface WallDef {
  id: string;
  label: string;
  group: WallGroup;
  /** Start and end centerline coordinates in meters */
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  thickness: number;
  height: number;
  color?: string;
}

export interface DoorDef {
  id: string;
  tag: string;
  label: string;
  wallId: string;
  /** Distance from wall start (x1,y1) to opening center */
  offset: number;
  width: number;
  height: number;
  /** 'garage' | 'entry' | 'interior' | 'accessible' */
  kind: 'garage' | 'entry' | 'interior' | 'accessible';
  /** Swing side relative to wall normal (+1 or -1) */
  swingSign: 1 | -1;
  /** Hinge at start (-1) or end (+1) of opening */
  hingeSide: -1 | 1;
  roomIds: string[];
  notes: string;
}

export interface WindowDef {
  id: string;
  tag: string;
  label: string;
  wallId: string;
  offset: number;
  width: number;
  sillHeight: number;
  height: number;
  frosted?: boolean;
  roomIds: string[];
  notes: string;
}

export type FurnitureType =
  | 'sofa'
  | 'armchair'
  | 'coffee-table'
  | 'tv-unit'
  | 'rug'
  | 'kitchen-counter'
  | 'kitchen-upper'
  | 'sink'
  | 'stove'
  | 'hood'
  | 'fridge'
  | 'dining-table'
  | 'dining-chair'
  | 'bed-queen'
  | 'bed-single'
  | 'nightstand'
  | 'wardrobe'
  | 'toilet'
  | 'vanity'
  | 'shower-curbless'
  | 'shower-enclosed'
  | 'grab-bar'
  | 'planter';

export interface FurnitureDef {
  id: string;
  label: string;
  type: FurnitureType;
  roomId: string;
  /** Center X, Y in meters; Z = elevation of bottom */
  x: number;
  y: number;
  z: number;
  /** Dimensions in meters (width along local X, depth along local Y, height along Z) */
  width: number;
  depth: number;
  height: number;
  /** Rotation in radians around vertical Z axis */
  rotation: number;
  notes?: string;
}

export interface StairSpec {
  id: string;
  label: string;
  x: number;
  yStart: number;
  yLandingEnd: number;
  yStepsEnd: number;
  width: number;
  riserCount: number;
  treadCount: number;
  riserHeight: number;
  treadDepth: number;
  totalRise: number;
}

export interface VehicleSpec {
  id: string;
  label: string;
  model: string;
  x: number;
  y: number;
  width: number;
  length: number;
  height: number;
  roomId: string;
}

export interface LayerVisibility {
  roof: boolean;
  wallMode: WallDisplayMode;
  wallGroups: Record<WallGroup, boolean>;
  hiddenWallIds: string[];
  furniture: boolean;
  vehicle: boolean;
  secondFloorRef: boolean;
  dimensions2D: boolean;
  furniture2D: boolean;
  roomLabels2D: boolean;
}

export type SelectionTarget =
  | { kind: 'room'; id: string }
  | { kind: 'door'; id: string }
  | { kind: 'window'; id: string }
  | { kind: 'furniture'; id: string }
  | { kind: 'stair'; id: string }
  | { kind: 'vehicle'; id: string }
  | { kind: 'wall'; id: string }
  | null;
