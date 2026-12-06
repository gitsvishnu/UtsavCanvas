import { Capacitor } from '@capacitor/core';
import { Directory, Filesystem } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';

export interface ExportShareOptions {
  dataUrl: string;
  fileNamePrefix?: string;
  title?: string;
  text?: string;
}

/**
 * Exports a high-res Base64 PNG Data URL to Directory.Cache via @capacitor/filesystem
 * and launches @capacitor/share so the user can share directly to WhatsApp Status,
 * WhatsApp Chat, or Instagram Stories.
 *
 * Includes a clean Web Share / File Download fallback when running in a desktop browser.
 */
export async function exportAndShareBanner(options: ExportShareOptions): Promise<void> {
  const {
    dataUrl,
    fileNamePrefix = 'UtsavCanvas',
    title = 'UtsavCanvas Banner',
    text = 'Created with UtsavCanvas — Indian Event Banner Maker'
  } = options;

  const base64Data = dataUrl.includes(',') ? dataUrl.split(',')[1] : dataUrl;
  const safeName = `${fileNamePrefix}_${Date.now()}.png`;

  if (Capacitor.isNativePlatform()) {
    const saved = await Filesystem.writeFile({
      path: safeName,
      data: base64Data,
      directory: Directory.Cache
    });

    await Share.share({
      title,
      text,
      url: saved.uri,
      dialogTitle: 'Share Banner to WhatsApp / Instagram'
    });
    return;
  }

  // Web preview fallback: try Web Share Level 2 with File, otherwise trigger PNG download
  const res = await fetch(dataUrl);
  const blob = await res.blob();
  const file = new File([blob], safeName, { type: 'image/png' });

  if (
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function' &&
    typeof navigator.canShare === 'function' &&
    navigator.canShare({ files: [file] })
  ) {
    await navigator.share({
      title,
      text,
      files: [file]
    });
    return;
  }

  const downloadUrl = URL.createObjectURL(blob);
  try {
    const anchor = document.createElement('a');
    anchor.href = downloadUrl;
    anchor.download = safeName;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  } finally {
    setTimeout(() => URL.revokeObjectURL(downloadUrl), 1500);
  }
}
