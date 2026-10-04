const dimensions = (width: number, height: number, maxPx: number) => {
  const scale = Math.min(1, maxPx / Math.max(width, height));
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  };
};

const domCanvasBlob = (canvas: HTMLCanvasElement, type: string, quality: number): Promise<Blob> =>
  new Promise((resolve, reject) => {
    canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error('encodage impossible')), type, quality);
  });

/** Réduit avant stockage ; le fichier original n'est jamais renvoyé ni conservé. */
export async function resizeImage(file: Blob, maxPx: number, quality = 0.82): Promise<Blob> {
  let bitmap: ImageBitmap | undefined;
  try {
    bitmap = await createImageBitmap(file);
    const size = dimensions(bitmap.width, bitmap.height, maxPx);

    if (typeof OffscreenCanvas !== 'undefined') {
      const canvas = new OffscreenCanvas(size.width, size.height);
      const context = canvas.getContext('2d');
      if (!context) throw new Error('canvas indisponible');
      context.drawImage(bitmap, 0, 0, size.width, size.height);
      try {
        return await canvas.convertToBlob({ type: 'image/webp', quality });
      } catch {
        return canvas.convertToBlob({ type: 'image/jpeg', quality });
      }
    }

    const canvas = document.createElement('canvas');
    canvas.width = size.width;
    canvas.height = size.height;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('canvas indisponible');
    context.drawImage(bitmap, 0, 0, size.width, size.height);
    try {
      return await domCanvasBlob(canvas, 'image/webp', quality);
    } catch {
      return domCanvasBlob(canvas, 'image/jpeg', quality);
    }
  } catch (error) {
    if (error instanceof Error && error.message === 'photo.unreadable') throw error;
    throw new Error('photo.unreadable');
  } finally {
    bitmap?.close();
  }
}
