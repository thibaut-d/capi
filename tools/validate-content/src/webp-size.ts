/**
 * Les dimensions d'un WebP, lues dans son en-tête RIFF — sans dépendance : `sharp` n'existe que
 * dans apps/web, et le validateur doit tourner seul.
 *
 * Trois variantes possibles après `RIFF….WEBP` : `VP8 ` (avec perte), `VP8L` (sans perte) et
 * `VP8X` (étendu, celle que produit `pnpm --filter web images` quand il garde un canal alpha).
 * Tout le reste rend `undefined` : on ne devine pas, on se tait.
 */
export function webpSize(buffer: Buffer): { width: number; height: number } | undefined {
  if (buffer.length < 30) return undefined;
  if (buffer.toString('ascii', 0, 4) !== 'RIFF' || buffer.toString('ascii', 8, 12) !== 'WEBP') return undefined;
  const chunk = buffer.toString('ascii', 12, 16);
  if (chunk === 'VP8 ') {
    // Trame keyframe : code de départ 0x9d012a, puis largeur et hauteur sur 14 bits.
    if (buffer[23] !== 0x9d || buffer[24] !== 0x01 || buffer[25] !== 0x2a) return undefined;
    return { width: buffer.readUInt16LE(26) & 0x3fff, height: buffer.readUInt16LE(28) & 0x3fff };
  }
  if (chunk === 'VP8L') {
    if (buffer[20] !== 0x2f) return undefined;
    const bits = buffer.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  if (chunk === 'VP8X') {
    const read24 = (at: number) => buffer[at]! | (buffer[at + 1]! << 8) | (buffer[at + 2]! << 16);
    return { width: read24(24) + 1, height: read24(27) + 1 };
  }
  return undefined;
}
