import type { Page } from '@playwright/test';

// Avant une capture pleine page : charge toutes les images différées (`loading="lazy"`) et attend
// leur décodage, ainsi que les polices. Une image différée hors écran n'a pas de hauteur tant qu'elle
// n'est pas chargée : sous charge, la hauteur de la capture variait d'une passe à l'autre.
export async function settle(page: Page) {
  await page.evaluate(async () => {
    const images = [...document.images];
    for (const img of images) img.loading = 'eager';
    await Promise.all(images.map((img) => img.decode().catch(() => undefined)));
    await document.fonts.ready;
  });
}
