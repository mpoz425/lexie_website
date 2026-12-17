import type { ImageMetadata } from 'astro';
import { practice } from './practice';

// Resolve just the selected photo. Astro generates the responsive versions at build time.
const photos = import.meta.glob<{ default: ImageMetadata }>('./photos/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}');
const load = photos[`.${practice.portrait}`];
if (!load) throw new Error('Select an uploaded portrait in Office & photo before publishing.');
export const portrait = (await load()).default;
