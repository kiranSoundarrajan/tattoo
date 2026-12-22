export type PlacementId = 'forearm' | 'upper-arm' | 'wrist';

export type BlendMode = 'ink' | 'color';

export interface SkinTonePreset {
  id: string;
  label: string;
  hex: string;
  shadowHex: string;
}

export interface PlacementConfig {
  id: PlacementId;
  label: string;
  description: string;
  /** Anatomical radius profile from bottom (t=0) to top (t=1). */
  height: number;
  points: ReadonlyArray<readonly [radius: number, yRatio: number]>;
  defaultCameraZ: number;
}

export interface PreviewDesignOption {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  isCustom?: boolean;
}

export interface TattooTransform {
  scale: number;
  offsetX: number; // -0.5 to 0.5 wrap around circumference
  offsetY: number; // -0.35 to 0.35 vertical position
  rotation: number; // degrees -180 to 180
  opacity: number; // 0.35 to 1
  blendMode: BlendMode;
  flipX: boolean;
}

export const DEFAULT_TATTOO_TRANSFORM: TattooTransform = {
  scale: 0.62,
  offsetX: 0,
  offsetY: 0.02,
  rotation: 0,
  opacity: 0.9,
  blendMode: 'ink',
  flipX: false,
};

export const SKIN_TONES: ReadonlyArray<SkinTonePreset> = [
  { id: 'ivory', label: 'Ivory', hex: '#f1d2bc', shadowHex: '#d9b196' },
  { id: 'fair', label: 'Fair', hex: '#e5bc9c', shadowHex: '#c89a78' },
  { id: 'warm', label: 'Warm Tan', hex: '#cf9e77', shadowHex: '#ae7d57' },
  { id: 'olive', label: 'Golden', hex: '#b8825a', shadowHex: '#94623f' },
  { id: 'bronze', label: 'Bronze', hex: '#8f5f3e', shadowHex: '#6f4529' },
  { id: 'deep', label: 'Deep', hex: '#633f2b', shadowHex: '#472b1c' },
];

export const PLACEMENTS: ReadonlyArray<PlacementConfig> = [
  {
    id: 'forearm',
    label: 'Forearm',
    description: 'Classic inner & outer forearm sleeve view',
    height: 3.4,
    defaultCameraZ: 4.5,
    points: [
      [0.36, 0.0],
      [0.39, 0.08],
      [0.41, 0.18],
      [0.45, 0.32],
      [0.52, 0.5],
      [0.59, 0.68],
      [0.64, 0.84],
      [0.63, 0.94],
      [0.58, 1.0],
    ],
  },
  {
    id: 'upper-arm',
    label: 'Upper Arm',
    description: 'Full bicep & half-sleeve contour',
    height: 3.1,
    defaultCameraZ: 4.4,
    points: [
      [0.54, 0.0],
      [0.57, 0.1],
      [0.63, 0.25],
      [0.71, 0.44],
      [0.76, 0.62],
      [0.77, 0.78],
      [0.74, 0.9],
      [0.68, 1.0],
    ],
  },
  {
    id: 'wrist',
    label: 'Wrist Band',
    description: 'Slender wrist & cuff wrap preview',
    height: 2.8,
    defaultCameraZ: 4.0,
    points: [
      [0.34, 0.0],
      [0.35, 0.15],
      [0.37, 0.32],
      [0.4, 0.52],
      [0.43, 0.72],
      [0.46, 0.88],
      [0.45, 1.0],
    ],
  },
];

export const PLACEMENT_MAP: ReadonlyMap<PlacementId, PlacementConfig> = new Map(
  PLACEMENTS.map((p) => [p.id, p])
);

export const SKIN_TONE_MAP: ReadonlyMap<string, SkinTonePreset> = new Map(
  SKIN_TONES.map((tone) => [tone.id, tone])
);

/** Local fallback designs so the 3D studio always has crisp, CORS-safe artwork. */
export const FALLBACK_DESIGNS: ReadonlyArray<PreviewDesignOption> = [
  { id: 'local-1', title: 'Studio Piece 01', category: 'Realism', imageUrl: '/images/gallery-1.jpg' },
  { id: 'local-2', title: 'Studio Piece 02', category: 'Blackwork', imageUrl: '/images/gallery-2.jpg' },
  { id: 'local-3', title: 'Studio Piece 03', category: 'Traditional', imageUrl: '/images/gallery-3.jpg' },
  { id: 'local-4', title: 'Studio Piece 04', category: 'Fine Line', imageUrl: '/images/gallery-4.jpg' },
  { id: 'local-5', title: 'Studio Piece 05', category: 'Custom Ink', imageUrl: '/images/gallery-5.jpg' },
];
