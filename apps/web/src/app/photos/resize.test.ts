import { afterEach, describe, expect, it, vi } from 'vitest';
import { resizeImage } from './resize';

const canvases: { width: number; height: number; drawImage: ReturnType<typeof vi.fn> }[] = [];

class CanvasMock {
  readonly drawImage = vi.fn();
  constructor(public readonly width: number, public readonly height: number) {
    canvases.push(this);
  }
  getContext() { return { drawImage: this.drawImage }; }
  convertToBlob({ type }: { type: string }) { return Promise.resolve(new Blob(['reduced'], { type })); }
}

afterEach(() => {
  canvases.length = 0;
  vi.unstubAllGlobals();
});

describe('resizeImage', () => {
  it('réduit 4 000 × 3 000 à 1 600 × 1 200', async () => {
    const close = vi.fn();
    vi.stubGlobal('createImageBitmap', vi.fn().mockResolvedValue({ width: 4000, height: 3000, close }));
    vi.stubGlobal('OffscreenCanvas', CanvasMock);

    const result = await resizeImage(new Blob(['original']), 1600, 0.82);

    expect(canvases[0]).toMatchObject({ width: 1600, height: 1200 });
    expect(canvases[0]?.drawImage).toHaveBeenCalledWith(expect.anything(), 0, 0, 1600, 1200);
    expect(result.type).toBe('image/webp');
    expect(close).toHaveBeenCalled();
  });

  it("n'agrandit pas une petite image", async () => {
    vi.stubGlobal('createImageBitmap', vi.fn().mockResolvedValue({ width: 800, height: 600, close: vi.fn() }));
    vi.stubGlobal('OffscreenCanvas', CanvasMock);

    await resizeImage(new Blob(['small']), 1600);

    expect(canvases[0]).toMatchObject({ width: 800, height: 600 });
  });
});
