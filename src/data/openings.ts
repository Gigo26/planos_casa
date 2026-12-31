import { DoorDef, WindowDef } from '../types/architecture';

/**
 * Puertas con vanos reales sobre los muros definidos en walls.ts.
 * El parámetro `offset` mide la distancia desde (x1, y1) del muro hasta el CENTRO del vano.
 */
export const DOORS: DoorDef[] = [
  {
    id: 'd-garage',
    tag: 'P0',
    label: 'Portón Cochera Doble Hoja (Abre Hacia Afuera)',
    wallId: 'w-facade',
    offset: 1.575, // X = 0.25 .. 2.90
    width: 2.65,
    height: 2.35,
    kind: 'garage',
    swingSign: -1, // abre hacia afuera (-Y / calle)
    hingeSide: -1,
    roomIds: ['cochera'],
    notes: 'Portón vehicular cerrado de 2 hojas sólidas batientes hacia afuera (2.65 × 2.35 m) para Nissan Navara 2015.',
  },
  {
    id: 'd-main',
    tag: 'P1',
    label: 'Puerta Principal Única de Fachada (Accesible)',
    wallId: 'w-facade',
    offset: 3.85, // X = 3.35 .. 4.35
    width: 1.0,
    height: 2.2,
    kind: 'entry',
    swingSign: 1, // abre hacia adentro (+Y) al hall abierto
    hingeSide: -1, // bisagra en el lado izquierdo (X=3.35)
    roomIds: ['galeria', 'escalera'],
    notes: 'Única puerta principal moderna (1.00 × 2.20 m) con acceso directo al espacio abierto de ingreso y escalera con pasamano.',
  },
  {
    id: 'd-garage-interior',
    tag: 'P7',
    label: 'Puerta de Conexión Interior ↔ Cochera / Exterior',
    wallId: 'w-garage-side',
    offset: 4.55, // muro inicia Y=0.15 -> centro Y=4.70 (4.275..5.125)
    width: 0.85,
    height: 2.15,
    kind: 'interior',
    swingSign: -1, // en muro que sube en +Y, normal (-1,0) es -X; swingSign -1 abre hacia +X (galería interior) sin tocar la Navara
    hingeSide: -1,
    roomIds: ['cochera', 'galeria'],
    notes: 'Puerta directa de 0.85 × 2.15 m entre la galería interior y la cochera para salir hacia el exterior; abre hacia la galería para no interferir con la Nissan Navara.',
  },
  {
    id: 'd-understair-bath',
    tag: 'P2',
    label: 'Puerta Baño de Visitas bajo Escalera',
    wallId: 'w-understair-side',
    offset: 1.15, // muro inicia en Y=4.23 -> centro Y=5.38 (5.03..5.73, altura libre 2.15..2.55 m)
    width: 0.7,
    height: 2.0,
    kind: 'interior',
    swingSign: -1, // abre hacia afuera (-X) para no quitar espacio interior al medio baño
    hingeSide: 1,
    roomIds: ['galeria', 'bano-visitas'],
    notes: 'Puerta de 0.70 × 2.00 m ubicada bajo el tramo más alto de la escalera, alineada con la cochera y abriendo hacia afuera.',
  },
  {
    id: 'd-social-entry',
    tag: 'P8',
    label: 'Puerta de Ingreso a Sala / Comedor / Cocina',
    wallId: 'w-hall-social',
    offset: 0.65, // muro inicia X=3.15 -> centro X=3.80 (3.30..4.30)
    width: 1.0,
    height: 2.15,
    kind: 'accessible',
    swingSign: 1, // abre hacia adentro (+Y) hacia la zona social
    hingeSide: -1, // bisagra a la izquierda (X=3.30) dejando paso libre al comedor
    roomIds: ['galeria', 'sala', 'cocina-comedor'],
    notes: 'Puerta interior accesible de 1.00 × 2.15 m que separa el hall/escalera del 2.º piso respecto a la sala, comedor y cocina del 1.º piso.',
  },
  {
    id: 'd-common-bath',
    tag: 'P3',
    label: 'Puerta Baño Común Completo',
    wallId: 'w-social-private',
    offset: 3.25, // muro inicia en X=1.15 -> centro X=4.40 (4.025..4.775)
    width: 0.75,
    height: 2.1,
    kind: 'interior',
    swingSign: 1, // abre hacia adentro del baño (+Y)
    hingeSide: -1, // bisagra izquierda (X=4.025)
    roomIds: ['cocina-comedor', 'bano-comun'],
    notes: 'Acceso discreto al baño común desde el remate del comedor sin abrir hacia la mesa.',
  },
  {
    id: 'd-dorm2',
    tag: 'P4',
    label: 'Puerta Segundo Dormitorio',
    wallId: 'w-hall-dorm2',
    offset: 0.65, // muro inicia en Y=9.12 -> centro Y=9.77 (9.345..10.195)
    width: 0.85,
    height: 2.1,
    kind: 'interior',
    swingSign: 1, // abre hacia adentro del Dormitorio 2 (+X)
    hingeSide: -1, // bisagra hacia Y=9.345
    roomIds: ['pasadizo', 'dormitorio-2'],
    notes: 'Apertura limpia hacia el interior del Dormitorio 2 sin interferir con la cama ni el armario.',
  },
  {
    id: 'd-master',
    tag: 'P5',
    label: 'Puerta Dormitorio Principal (Accesible)',
    wallId: 'w-dorm2-master',
    offset: 0.525, // muro inicia en X=0.15 -> centro X=0.675 (0.20..1.15)
    width: 0.95,
    height: 2.15,
    kind: 'accessible',
    swingSign: 1, // abre hacia adentro del Dormitorio Principal (+Y)
    hingeSide: -1, // bisagra contra muro izquierdo X=0.20
    roomIds: ['pasadizo', 'dormitorio-principal'],
    notes: 'Puerta de 0.95 m de paso libre al remate del pasadizo de 1.00 m para fácil acceso de personas mayores.',
  },
  {
    id: 'd-master-bath',
    tag: 'P6',
    label: 'Puerta Baño Privado Accesible',
    wallId: 'w-dorms-service',
    offset: 4.35, // muro inicia en Y=9.12 -> centro Y=13.47 (13.02..13.92)
    width: 0.9,
    height: 2.1,
    kind: 'accessible',
    swingSign: -1, // ABRE HACIA AFUERA (-X, hacia dormitorio) por accesibilidad y asistencia!
    hingeSide: -1, // bisagra hacia Y=13.02
    roomIds: ['dormitorio-principal', 'bano-privado'],
    notes: 'Puerta de 0.90 m abriendo hacia afuera (hacia el dormitorio) para permitir asistencia inmediata en emergencias.',
  },
];

/**
 * Ventanas con vanos reales sobre muros.
 * CERO ventanas hacia medianeros (X=0, X=6, Y=15).
 */
export const WINDOWS: WindowDef[] = [
  {
    id: 'v-facade-slim-1',
    tag: 'V0a',
    label: 'Ventana Vertical Esmerilada Izq. (Fachada)',
    wallId: 'w-facade',
    offset: 4.8, // X = 4.62 .. 4.98
    width: 0.36,
    sillHeight: 0.25,
    height: 1.95,
    frosted: true,
    roomIds: ['galeria', 'escalera'],
    notes: 'Ventana vertical delgada de vidrio pavonado/esmerilado con marco negro minimalista.',
  },
  {
    id: 'v-facade-slim-2',
    tag: 'V0b',
    label: 'Ventana Vertical Esmerilada Der. (Fachada)',
    wallId: 'w-facade',
    offset: 5.4, // X = 5.22 .. 5.58
    width: 0.36,
    sillHeight: 0.25,
    height: 1.95,
    frosted: true,
    roomIds: ['galeria', 'escalera'],
    notes: 'Ventana vertical delgada de vidrio pavonado/esmerilado con marco negro minimalista.',
  },
  {
    id: 'v-garage-gallery',
    tag: 'V1',
    label: 'Ventana Amplia Cochera / Galería',
    wallId: 'w-garage-side',
    offset: 1.85, // muro inicia Y=0.15 -> centro Y=2.00 (1.10..2.90)
    width: 1.8,
    sillHeight: 0.55,
    height: 1.7,
    roomIds: ['cochera', 'galeria'],
    notes: 'Ventana amplia hacia la cochera (alféizar bajo de 0.55 m × 1.70 m de alto) para mayor iluminación y amplitud visual.',
  },
  {
    id: 'v-garage-sala',
    tag: 'V2',
    label: 'Ventana Amplia Cochera / Sala',
    wallId: 'w-garage-back',
    offset: 1.425, // muro inicia X=0.15 -> centro X=1.575 (0.625..2.525)
    width: 1.9,
    sillHeight: 0.85,
    height: 1.4,
    roomIds: ['cochera', 'sala'],
    notes: 'Ventana amplia hacia la cochera (1.90 × 1.40 m, alféizar 0.85 m) sobre el mueble bajo de TV.',
  },
  {
    id: 'v-common-bath',
    tag: 'V3',
    label: 'Ventana Alta Baño Común → Patio de Luz',
    wallId: 'w-bath-patio',
    offset: 0.95, // muro inicia X=3.95 -> centro X=4.90 (4.45..5.35)
    width: 0.9,
    sillHeight: 1.65,
    height: 0.6,
    roomIds: ['bano-comun', 'patio-luz'],
    notes: 'Ventilación natural directa hacia el Patio de Luz a cielo abierto.',
  },
  {
    id: 'v-dorm2',
    tag: 'V4',
    label: 'Ventana Dormitorio 2 → Patio de Luz',
    wallId: 'w-dorms-service',
    offset: 2.02, // muro inicia Y=9.12 -> centro Y=11.14 (10.64..11.64)
    width: 0.95,
    sillHeight: 1.0,
    height: 1.25,
    roomIds: ['dormitorio-2', 'patio-luz'],
    notes: 'Iluminación y ventilación natural directa al Patio de Luz.',
  },
  {
    id: 'v-master',
    tag: 'V5',
    label: 'Ventana Dormitorio Principal → Patio de Luz',
    wallId: 'w-dorms-service',
    offset: 3.1, // muro inicia Y=9.12 -> centro Y=12.22 (11.77..12.67)
    width: 0.85,
    sillHeight: 0.95,
    height: 1.3,
    roomIds: ['dormitorio-principal', 'patio-luz'],
    notes: 'Iluminación y ventilación natural directa y silenciosa al Patio de Luz.',
  },
  {
    id: 'v-master-bath',
    tag: 'V6',
    label: 'Ventana Alta Baño Privado → Patio de Luz',
    wallId: 'w-patio-masterbath',
    offset: 0.95, // muro inicia X=3.95 -> centro X=4.90 (4.425..5.375)
    width: 0.95,
    sillHeight: 1.65,
    height: 0.6,
    roomIds: ['bano-privado', 'patio-luz'],
    notes: 'Ventilación natural directa hacia el Patio de Luz.',
  },
];
