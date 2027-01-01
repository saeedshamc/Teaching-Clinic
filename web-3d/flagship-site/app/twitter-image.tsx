import { ImageResponse } from 'next/og';
import { siteConfig } from '@/lib/config';
import OgImage, { alt, size, contentType } from './opengraph-image';

export { alt, size, contentType };

export default function TwitterImage() {
  return OgImage();
}
