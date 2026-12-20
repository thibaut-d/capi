import { imagePaths, serveImage } from '../../../lib/content-images';

export function getStaticPaths() {
  return imagePaths('organisms');
}

export const GET = serveImage;
