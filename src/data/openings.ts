import { DoorDef, WindowDef } from '../types/architecture';

/**
 * Puertas y ventanas del bloque posterior (todas conectadas al Patio Pequeño).
 * 0 ventanas hacia medianeros vecinos (X=0, X=6, Y=15).
 */
export const DOORS: DoorDef[] = [
  {
    id: 'd-garage',
    tag: 'P0',
    label: 'Portón Cochera Amplio Doble Hoja (3.30 m)',
    wallId: 'w-facade',
    offset: 1.9, // X = 0.25 .. 3.55 (3.30 m libre, +0.50 m más amplio)
    width: 3.3,
    height: 2.35,
    kind: 'garage',
    swingSign: -1,
    hingeSide: -1,
    roomIds: ['cochera'],
    notes: 'Portón vehicular sólido de 2 hojas abriendo hacia afuera (3.30 × 2.35 m), ampliado +0.50 m para maniobra súper cómoda de la Nissan Navara 2015.',
  },
  {
    id: 'd-main',
    tag: 'P7',
    label: 'Puerta Principal Amplia de Fachada (1.20 m)',
    wallId: 'w-facade',
    offset: 5.03, // X = 4.43 .. 5.63 (1.20 m libre, alineada con el acceso a la escalera)
    width: 1.2,
    height: 2.2,
    kind: 'entry',
    swingSign: 1, // abre hacia adentro (+Y) hasta Y=1.35 m, dejando 0.30 m libres antes de la escalera (Y=1.65 m)
    hingeSide: 1, // bisagra a la derecha (X=5.63) abriendo pegada a la pared derecha
    roomIds: ['zona-frontal-derecha'],
    notes: 'Puerta principal amplia de 1.20 × 2.20 m con la ventana esmerilada V0 ubicada entre el portón y la puerta.',
  },
  {
    id: 'd-small-room',
    tag: 'P1',
    label: 'Puerta Cuarto Pequeño → Patio Pequeño',
    wallId: 'w-small-patio',
    offset: 0.47, // muro inicia X=0.15 -> centro X=0.62 (0.22..1.02)
    width: 0.8,
    height: 2.1,
    kind: 'interior',
    swingSign: 1, // abre hacia adentro del Cuarto Pequeño (+Y)
    hingeSide: -1,
    roomIds: ['cuarto-pequeno', 'patio-pequeno'],
    notes: 'Puerta de 0.80 m del Cuarto Pequeño abriendo directamente hacia el Patio Pequeño.',
  },
  {
    id: 'd-big-room',
    tag: 'P2',
    label: 'Puerta Cuarto Grande ← Patio Pequeño',
    wallId: 'w-rear-center',
    offset: 2.0, // muro inicia Y=9.22 -> centro Y=11.22 (10.795..11.645)
    width: 0.85,
    height: 2.15,
    kind: 'accessible',
    swingSign: -1, // muro sube en +Y, normal es -X -> swingSign -1 abre hacia +X (adentro Cuarto Grande)
    hingeSide: -1,
    roomIds: ['patio-pequeno', 'cuarto-grande'],
    notes: 'Puerta de 0.85 m desde el Patio Pequeño hacia el Cuarto Grande, libre del armario corredizo.',
  },
  {
    id: 'd-common-bath',
    tag: 'P3',
    label: 'Puerta Baño Común ← Patio Pequeño',
    wallId: 'w-rear-center',
    offset: 0.56, // muro inicia Y=9.22 -> centro Y=9.78 (9.405..10.155)
    width: 0.75,
    height: 2.1,
    kind: 'interior',
    swingSign: -1, // abre hacia +X (adentro del Baño Común)
    hingeSide: 1,
    roomIds: ['patio-pequeno', 'bano-comun'],
    notes: 'Puerta de 0.75 m al Baño Común Completo (ducha, lavamanos e inodoro), justo al costado de la puerta del Cuarto Grande.',
  },
  {
    id: 'd-comedor-entry',
    tag: 'P6',
    label: 'Puerta de Ingreso Directo al Comedor',
    wallId: 'w-garage-back',
    offset: 3.65, // muro inicia X=0.15 -> centro X=3.80 (3.325..4.275), alineada directo con el Comedor
    width: 0.95,
    height: 2.15,
    kind: 'accessible',
    swingSign: 1, // abre hacia adentro (+Y) directo al comedor sin tocar la mesa
    hingeSide: -1,
    roomIds: ['zona-frontal-derecha', 'zona-media-libre'],
    notes: 'Puerta de 0.95 × 2.15 m que conecta directamente la zona delantera/cochera con el Comedor.',
  },
  {
    id: 'd-sala-patio',
    tag: 'P5',
    label: 'Puerta Sala ↔ Patio Pequeño',
    wallId: 'w-sala-patio',
    offset: 1.55, // muro inicia X=0.15 -> centro X=1.70 (1.225..2.175)
    width: 0.95,
    height: 2.15,
    kind: 'accessible',
    swingSign: 1, // abre hacia el Patio Pequeño (+Y) para no estorbar el mobiliario de la sala
    hingeSide: 1,
    roomIds: ['zona-media-libre', 'patio-pequeno'],
    notes: 'Puerta de 0.95 m que conecta directamente la Sala con el Patio Pequeño y los dormitorios/baño común.',
  },
  {
    id: 'd-priv-bath',
    tag: 'P4',
    label: 'Puerta Baño Privado (Lado Derecho)',
    wallId: 'w-privbath-top',
    offset: 1.635, // muro inicia X=3.79 -> centro X=5.425 (5.05..5.80, pegada a pared derecha)
    width: 0.75,
    height: 2.1,
    kind: 'accessible',
    swingSign: -1, // abre hacia adentro del baño (-Y) pegada a la pared derecha sin tocar el lavamanos
    hingeSide: 1, // bisagra en pared derecha (X=5.80)
    roomIds: ['cuarto-grande', 'bano-privado'],
    notes: 'Puerta de 0.75 m ubicada del lado derecho del Baño Privado: al entrar se ve de frente el lavamanos, al costado el water y al fondo la ducha.',
  },
];

export const WINDOWS: WindowDef[] = [
  {
    id: 'v-facade-slim-1',
    tag: 'V0',
    label: 'Ventana Vertical Esmerilada (Entre Portón y Puerta)',
    wallId: 'w-facade',
    offset: 3.99, // X = 3.80 .. 4.18 (exactamente entre el portón P0 y la puerta P7)
    width: 0.38,
    sillHeight: 0.25,
    height: 1.95,
    frosted: true,
    roomIds: ['zona-frontal-derecha'],
    notes: 'Ventana vertical delgada de vidrio esmerilado ubicada entre el portón de cochera P0 y la puerta principal P7.',
  },
  {
    id: 'v-garage-sala',
    tag: 'V5',
    label: 'Ventana Grande Cochera ↔ Sala',
    wallId: 'w-garage-back',
    offset: 1.45, // muro inicia X=0.15 -> centro X=1.60 (0.40..2.80 m)
    width: 2.4,
    sillHeight: 0.75,
    height: 1.5,
    roomIds: ['cochera', 'zona-media-libre'],
    notes: 'Ventana panorámica amplia (2.40 × 1.50 m, alféizar 0.75 m) que conecta visualmente la Sala con la Cochera.',
  },
  {
    id: 'v-sala-patio',
    tag: 'V4',
    label: 'Ventana Sala → Patio Pequeño',
    wallId: 'w-sala-patio',
    offset: 0.55, // muro inicia X=0.15 -> centro X=0.70 (0.275..1.125)
    width: 0.85,
    sillHeight: 0.85,
    height: 1.35,
    roomIds: ['zona-media-libre', 'patio-pequeno'],
    notes: 'Ventana junto a la puerta P5 para iluminar y ventilar naturalmente la sala desde el Patio Pequeño.',
  },
  {
    id: 'v-small-room',
    tag: 'V1',
    label: 'Ventana Cuarto Pequeño → Patio Pequeño',
    wallId: 'w-small-patio',
    offset: 1.55, // muro inicia X=0.15 -> centro X=1.70 (1.25..2.15)
    width: 0.9,
    sillHeight: 1.0,
    height: 1.25,
    roomIds: ['cuarto-pequeno', 'patio-pequeno'],
    notes: 'Iluminación y ventilación natural directa al Patio Pequeño.',
  },
  {
    id: 'v-big-room',
    tag: 'V2',
    label: 'Tragaluz / Ventana Alta Cuarto Grande → Patio',
    wallId: 'w-rear-center',
    offset: 2.0, // sobre la puerta P2 (Y=10.79..11.65) para dejar muro libre al ropero
    width: 0.85,
    sillHeight: 2.18,
    height: 0.32,
    roomIds: ['cuarto-grande', 'patio-pequeno'],
    notes: 'Ventana alta sobre la puerta P2 hacia el Patio Pequeño para iluminar y ventilar sin chocar con el ropero.',
  },
  {
    id: 'v-common-bath',
    tag: 'V3',
    label: 'Ventana Alta Baño Común → Patio Pequeño',
    wallId: 'w-rear-center',
    offset: 1.16, // muro inicia Y=9.22 -> centro Y=10.38 (10.18..10.58)
    width: 0.4,
    sillHeight: 1.65,
    height: 0.55,
    roomIds: ['bano-comun', 'patio-pequeno'],
    notes: 'Ventilación natural alta directa al Patio Pequeño.',
  },
];
