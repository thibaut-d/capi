import { imagePaths, serveImage } from '../../../lib/content-images';

export function getStaticPaths() {
  return imagePaths('guide');
}

export const GET = serveImage;
