import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

test('transférer le jardin et les photos, protéger le jardin déjà présent', async ({ page, browser, baseURL }, testInfo) => {
  await page.goto('/fr/varietes/rawit/');
  const seeds = page.locator('.fiche__seeds');
  await seeds.getByRole('button', { name: 'J’ai les graines' }).click();
  await seeds.getByRole('link', { name: 'Voir Mes graines' }).click();
  await page.getByRole('link', { name: 'J’ai semé' }).click();
  const button = (name: string) => page.getByRole('button', { name, exact: true });
  await button('Rawit').click();
  await button('Enregistrer le semis').click();
  await button('Récolte · 3').click();
  await expect(page.locator('.plant-screen__timeline')).toContainText('Récolte · 3');
  await page.getByText('Prendre une photo', { exact: true }).click();
  await page.locator('input[type=file]').setInputFiles(fileURLToPath(new URL('../public/images/guide/former-un-bonchi/bonchi.webp', import.meta.url)));
  await expect(page.locator('.plant-screen__timeline img')).toBeVisible();
  await button('Repiquer').click();
  await expect(page.locator('.split')).toHaveCount(0);
  await expect(page.locator('.plant-screen__timeline img')).toBeVisible();
  await page.evaluate(() => {
    localStorage.setItem('capi.compare', '["rawit"]');
    localStorage.setItem('capi.pathProgress', '{"balcon":["pots"]}');
  });
  await page.goto('/app/reglages');
  const [download] = await Promise.all([page.waitForEvent('download'), button('Télécharger mon jardin').click()]);
  const file = { name: download.suggestedFilename(), mimeType: 'application/zip', buffer: await readFile(await download.path()) };
  const other = await browser.newPage({ baseURL: baseURL!, locale: 'fr-FR', serviceWorkers: 'block', viewport: { width: 320, height: 780 } });
  try {
    const errors: string[] = [];
    other.on('pageerror', (error) => errors.push(error.message));
    await other.goto('/app/reglages');
    const input = other.locator('.backup input');
    const restore = other.getByRole('button', { name: 'Restaurer ce jardin' });
    await input.setInputFiles(file);
    await expect(other.locator('.backup')).toContainText('Photos · 1');
    await expect(restore).toBeEnabled();
    expect(await other.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    expect(await other.locator('.backup__warning').evaluate((p) => p.clientHeight)).toBeLessThan(260);
    await other.screenshot({ path: testInfo.outputPath('apercu.png'), fullPage: true });
    await restore.click();
    await expect(other.locator('.backup')).toContainText('Jardin restauré');
    expect(errors).toEqual([]);
    expect(await other.evaluate(() => localStorage.getItem('capi.compare'))).toBe('["rawit"]');
    expect(await other.evaluate(() => localStorage.getItem('capi.pathProgress'))).toBe('{"balcon":["pots"]}');
    await input.setInputFiles({ ...file, buffer: file.buffer.subarray(0, 100) });
    await expect(other.locator('.backup')).toContainText('Ton jardin est intact');
    await input.setInputFiles(file);
    await expect(restore).toBeDisabled();
    await other.getByRole('button', { name: 'Annuler' }).click();
    await input.setInputFiles(file);
    await Promise.all([other.waitForEvent('download'), other.getByRole('button', { name: 'Garder une copie du jardin actuel' }).click()]);
    await expect(restore).toBeEnabled();
    await other.evaluate(() => localStorage.setItem('capi.compare', '[]'));
    await restore.click();
    await expect(other.locator('.backup')).toContainText('Ton jardin a changé');
    await other.goto('/app/');
    await other.locator('.wall__plant a').filter({ hasText: 'Rawit' }).click();
    await expect(other.locator('.plant-screen__timeline')).toContainText('Récolte · 3');
    await expect(other.locator('.plant-screen__timeline img')).toBeVisible();
  } finally {
    await other.close();
  }
});
