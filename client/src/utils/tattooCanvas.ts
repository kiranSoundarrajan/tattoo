import { SkinTonePreset, TattooTransform } from '../constants/preview3d';

const CANVAS_SIZE = 1024;

// O(1) cache of procedural skin base canvases keyed by skin tone id
const skinBaseCache = new Map<string, HTMLCanvasElement>();

/**
 * Generates a realistic seamless skin texture with subtle tonal variation
 * and fine pore micro-grain so the 3D arm reads as natural skin.
 */
const getSkinBaseCanvas = (tone: SkinTonePreset): HTMLCanvasElement => {
  const cached = skinBaseCache.get(tone.id);
  if (cached) return cached;

  const canvas = document.createElement('canvas');
  canvas.width = CANVAS_SIZE;
  canvas.height = CANVAS_SIZE;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  // Base vertical gradient (slightly warmer/deeper near wrist & elbow creases)
  const grad = ctx.createLinearGradient(0, 0, 0, CANVAS_SIZE);
  grad.addColorStop(0, tone.shadowHex);
  grad.addColorStop(0.14, tone.hex);
  grad.addColorStop(0.86, tone.hex);
  grad.addColorStop(1, tone.shadowHex);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

  // Subtle horizontal wrap shading to imitate forearm tone variation
  const wrapGrad = ctx.createLinearGradient(0, 0, CANVAS_SIZE, 0);
  wrapGrad.addColorStop(0, 'rgba(0,0,0,0.06)');
  wrapGrad.addColorStop(0.25, 'rgba(255,255,255,0.05)');
  wrapGrad.addColorStop(0.5, 'rgba(0,0,0,0.02)');
  wrapGrad.addColorStop(0.75, 'rgba(255,255,255,0.06)');
  wrapGrad.addColorStop(1, 'rgba(0,0,0,0.06)');
  ctx.fillStyle = wrapGrad;
  ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

  // Deterministic micro-grain (no flicker across renders)
  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 6500; i += 1) {
    const x = rand() * CANVAS_SIZE;
    const y = rand() * CANVAS_SIZE;
    const alpha = rand() * 0.045;
    ctx.fillStyle = rand() > 0.5 ? `rgba(255,245,235,${alpha})` : `rgba(40,20,10,${alpha})`;
    ctx.fillRect(x, y, 2, 2);
  }

  skinBaseCache.set(tone.id, canvas);
  return canvas;
};

/**
 * Loads an image safely for WebGL canvas compositing.
 */
export const loadTattooImage = (url: string): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const img = new Image();
    if (/^https?:\/\//i.test(url)) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not load tattoo artwork for 3D preview.'));
    img.src = url;
  });

/**
 * Draws the tattoo wrapped seamlessly around the UV canvas, including seam
 * duplicates at x - W and x + W so dragging horizontally wraps cleanly.
 */
export const composeArmTexture = (
  target: HTMLCanvasElement,
  tone: SkinTonePreset,
  image: HTMLImageElement | null,
  transform: TattooTransform
): void => {
  if (target.width !== CANVAS_SIZE || target.height !== CANVAS_SIZE) {
    target.width = CANVAS_SIZE;
    target.height = CANVAS_SIZE;
  }

  const ctx = target.getContext('2d');
  if (!ctx) return;

  // Draw cached procedural skin base
  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = 1;
  ctx.filter = 'none';
  ctx.drawImage(getSkinBaseCanvas(tone), 0, 0);

  if (!image) return;

  // Keep natural image aspect ratio scaled cleanly within UV space
  const aspect = image.naturalWidth && image.naturalHeight
    ? image.naturalWidth / image.naturalHeight
    : 1;
  const maxDim = CANVAS_SIZE * transform.scale * 0.72;
  const drawW = aspect >= 1 ? maxDim : maxDim * aspect;
  const drawH = aspect >= 1 ? maxDim / aspect : maxDim;

  const baseX = CANVAS_SIZE * (0.5 + transform.offsetX);
  const baseY = CANVAS_SIZE * (0.5 - transform.offsetY);
  const rad = (transform.rotation * Math.PI) / 180;

  // Seamless wrapping across UV horizontal seam (draw at -W, 0, +W only when near seam)
  const offsets = [-CANVAS_SIZE, 0, CANVAS_SIZE];

  ctx.save();
  ctx.globalAlpha = transform.opacity;
  ctx.globalCompositeOperation = transform.blendMode === 'ink' ? 'multiply' : 'source-over';
  ctx.filter = transform.blendMode === 'ink' ? 'contrast(1.12) saturate(0.92)' : 'none';

  for (const wrapOffset of offsets) {
    const cx = baseX + wrapOffset;
    if (cx + drawW < -120 || cx - drawW > CANVAS_SIZE + 120) continue;

    ctx.save();
    ctx.translate(cx, baseY);
    ctx.rotate(rad);
    if (transform.flipX) ctx.scale(-1, 1);

    // Subtle soft edge feathering via rounded mask when in ink mode
    if (transform.blendMode === 'ink') {
      const r = Math.min(drawW, drawH) * 0.08;
      const x = -drawW / 2;
      const y = -drawH / 2;
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + drawW, y, x + drawW, y + drawH, r);
      ctx.arcTo(x + drawW, y + drawH, x, y + drawH, r);
      ctx.arcTo(x, y + drawH, x, y, r);
      ctx.arcTo(x, y, x + drawW, y, r);
      ctx.closePath();
      ctx.clip();
    }

    ctx.drawImage(image, -drawW / 2, -drawH / 2, drawW, drawH);
    ctx.restore();
  }

  ctx.restore();
};

export const createArmCanvas = (): HTMLCanvasElement => {
  const canvas = document.createElement('canvas');
  canvas.width = CANVAS_SIZE;
  canvas.height = CANVAS_SIZE;
  return canvas;
};
