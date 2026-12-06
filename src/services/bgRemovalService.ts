import { removeBackground, type Config } from '@imgly/background-removal';

export interface BgRemovalProgress {
  stage: string;
  progress: number; // 0 to 1
}

/**
 * Loads an HTMLImageElement cleanly from a URL or Data URL.
 */
export function loadHtmlImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    if (!src.startsWith('data:') && !src.startsWith('blob:')) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

/**
 * Converts a Blob into a Base64 PNG/Data URL for reliable Konva rendering and export.
 */
function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to convert image blob to Data URL.'));
      }
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

/**
 * Reads a user-selected File/Blob into a resized Data URL (max 1200px)
 * so WASM background removal stays fast and memory-safe on mobile WebViews.
 */
export async function normalizePhotoFile(file: File, maxDimension = 1200): Promise<string> {
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await loadHtmlImage(objectUrl);
    const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
    const targetW = Math.max(1, Math.round(img.width * scale));
    const targetH = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context unavailable');

    ctx.drawImage(img, 0, 0, targetW, targetH);
    return canvas.toDataURL('image/png', 0.95);
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

/**
 * Runs 100% client-side AI background removal using @imgly/background-removal (WASM/ONNX).
 * Returns a transparent PNG Data URL.
 */
export async function removePhotoBackground(
  imageSrc: string,
  onProgress?: (info: BgRemovalProgress) => void
): Promise<string> {
  const config: Config = {
    model: 'isnet_fp16',
    output: {
      format: 'image/png',
      quality: 0.92
    },
    progress: (key: string, current: number, total: number) => {
      if (!onProgress) return;
      const ratio = total > 0 ? Math.min(1, current / total) : 0;
      onProgress({ stage: key, progress: ratio });
    }
  };

  const resultBlob = await removeBackground(imageSrc, config);
  return blobToDataUrl(resultBlob);
}

/**
 * Applies a smooth bottom-feathered linear-gradient alpha mask so a portrait torso
 * blends seamlessly into the banner background.
 *
 * @param imageSrc Source image (either AI cutout PNG or original photo)
 * @param fadeStartRatio Normalized Y where feathering begins (default 0.56 = lower 44%)
 */
export async function createBottomFeatheredImage(
  imageSrc: string,
  fadeStartRatio = 0.56
): Promise<string> {
  const img = await loadHtmlImage(imageSrc);
  const canvas = document.createElement('canvas');
  canvas.width = img.width;
  canvas.height = img.height;

  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0);

  // Linear-gradient alpha mask using destination-in compositing
  ctx.globalCompositeOperation = 'destination-in';
  const gradient = ctx.createLinearGradient(0, canvas.height * fadeStartRatio, 0, canvas.height);
  gradient.addColorStop(0, 'rgba(0, 0, 0, 1)');
  gradient.addColorStop(0.55, 'rgba(0, 0, 0, 0.72)');
  gradient.addColorStop(0.85, 'rgba(0, 0, 0, 0.2)');
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.globalCompositeOperation = 'source-over';

  return canvas.toDataURL('image/png');
}
