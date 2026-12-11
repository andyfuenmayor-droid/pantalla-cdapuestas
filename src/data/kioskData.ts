export type QuickOperationId = 'recargar-qr' | 'pagar-qr' | 'pago-movil';

export interface QuickOperationItem {
  id: QuickOperationId;
  label: string;
}

export interface AnimalitoGame {
  id: string;
  name: string;
  logoPath: string;
  expectedFile: string;
  statusLabel: string;
  isOpen: boolean;
  active: boolean;
}

export interface TripleLotteryGame {
  id: string;
  name: string;
  logoPath: string;
  expectedFile: string;
  active: boolean;
}

export interface InstitutionalLogo {
  id: string;
  name: string;
  logoPath: string;
  expectedFile: string;
}

/**
 * Superficie para los logos de Animalitos:
 * - 'white': recomendado mientras existan logos en .jpg con fondo blanco sólido
 *   (panda-plus.jpg, guacharo-activo.jpg, granja-millonaria.jpg, granjazo.jpg).
 * - 'transparent': úsalo si reemplazas todos los logos de Animalitos por PNG con fondo transparente.
 */
export const ANIMALITOS_LOGO_SURFACE: 'white' | 'transparent' = 'white';

export const BRAND_LOGO = {
  name: 'CDAPUESTAS',
  logoPath: '/logos/cdapuestas.png',
  expectedFile: 'cdapuestas.png',
} as const;

export const QUICK_OPERATIONS: QuickOperationItem[] = [
  { id: 'recargar-qr', label: 'Recargar QR' },
  { id: 'pagar-qr', label: 'Pagar con QR' },
  { id: 'pago-movil', label: 'Pago Móvil' },
];

export const ANIMALITOS_GAMES: AnimalitoGame[] = [
  {
    id: 'lotto-activo',
    name: 'Lotto Activo',
    logoPath: '/logos/lotto-activo.png',
    expectedFile: 'lotto-activo.png',
    statusLabel: 'Abierto',
    isOpen: true,
    active: true,
  },
  {
    id: 'la-granjita',
    name: 'La Granjita',
    logoPath: '/logos/la-granjita.png',
    expectedFile: 'la-granjita.png',
    statusLabel: 'Abierto',
    isOpen: true,
    active: true,
  },
  {
    id: 'panda-plus',
    name: 'Panda Plus',
    logoPath: '/logos/panda-plus.jpg',
    expectedFile: 'panda-plus.jpg',
    statusLabel: 'Abierto',
    isOpen: true,
    active: true,
  },
  {
    id: 'guacharo-activo',
    name: 'Guácharo Activo',
    logoPath: '/logos/guacharo-activo.jpg',
    expectedFile: 'guacharo-activo.jpg',
    statusLabel: 'Abierto',
    isOpen: true,
    active: true,
  },
  {
    id: 'granja-millonaria',
    name: 'Granja Millonaria',
    logoPath: '/logos/granja-millonaria.jpg',
    expectedFile: 'granja-millonaria.jpg',
    statusLabel: 'Abierto',
    isOpen: true,
    active: true,
  },
  {
    id: 'granjazo',
    name: 'Granjazo',
    logoPath: '/logos/granjazo.jpg',
    expectedFile: 'granjazo.jpg',
    statusLabel: 'Abierto',
    isOpen: true,
    active: true,
  },
  {
    id: 'zoologico-activo',
    name: 'Zoológico Activo',
    logoPath: '/logos/zoologico-activo.png',
    expectedFile: 'zoologico-activo.png',
    statusLabel: 'Abierto',
    isOpen: true,
    active: false,
  },
];

export const TRIPLES_GAMES: TripleLotteryGame[] = [
  {
    id: 'triple-tachira',
    name: 'Triple Táchira',
    logoPath: '/logos/triple-tachira.jpg',
    expectedFile: 'triple-tachira.jpg',
    active: true,
  },
  {
    id: 'chance',
    name: 'Chance',
    logoPath: '/logos/chance.png',
    expectedFile: 'chance.png',
    active: true,
  },
  {
    id: 'triple-zulia',
    name: 'Triple Zulia',
    logoPath: '/logos/triple-zulia.png',
    expectedFile: 'triple-zulia.png',
    active: true,
  },
  {
    id: 'triple-zamorano',
    name: 'Triple Zamorano',
    logoPath: '/logos/triple-zamorano.jpg',
    expectedFile: 'triple-zamorano.jpg',
    active: true,
  },
  {
    id: 'triple-caliente',
    name: 'Triple Caliente',
    logoPath: '/logos/triple-caliente.jpg',
    expectedFile: 'triple-caliente.jpg',
    active: true,
  },
  {
    id: 'triple-lago',
    name: 'Triple Lago',
    logoPath: '/logos/triple-lago.png',
    expectedFile: 'triple-lago.png',
    active: true,
  },
  {
    id: 'triple-dorado',
    name: 'Triple Dorado',
    logoPath: '/logos/triple-dorado.jpg',
    expectedFile: 'triple-dorado.jpg',
    active: true,
  },
  {
    id: 'triple-caracas',
    name: 'Triple Caracas',
    logoPath: '/logos/triple-caracas.jpg',
    expectedFile: 'triple-caracas.jpg',
    active: true,
  },
];

export const INSTITUTIONAL_LOGOS: InstitutionalLogo[] = [
  {
    id: 'corporacion-calendario',
    name: 'Corporación Calendario',
    logoPath: '/logos/corporacion-calendario.png',
    expectedFile: 'corporacion-calendario.png',
  },
  {
    id: 'mayor-18',
    name: '+18',
    logoPath: '/logos/mayor-18.png',
    expectedFile: 'mayor-18.png',
  },
  {
    id: 'loteria',
    name: 'Lotería',
    logoPath: '/logos/loteria.png',
    expectedFile: 'loteria.png',
  },
  {
    id: 'conalot',
    name: 'CONALOT',
    logoPath: '/logos/conalot.png',
    expectedFile: 'conalot.png',
  },
];

/**
 * Logos adicionales ya guardados en public/logos/ y disponibles para futuras secciones o reemplazos.
 */
export const EXTRA_AVAILABLE_LOGOS = [
  { id: 'compra-y-gana', name: 'Compra y Gana', logoPath: '/logos/compra-y-gana.jpg' },
  { id: 'metra-bola', name: 'Metra Bola', logoPath: '/logos/metra-bola.jpg' },
] as const;
