import { imagePaths, serveImage } from '../../../lib/content-images';

export function getStaticPaths() {
  return imagePaths('things');
}

export const GET = serveImage;
