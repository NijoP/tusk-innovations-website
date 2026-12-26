import { existsSync } from 'node:fs';
import { join } from 'node:path';

/**
 * The hero visual is whatever real asset has been added to /public:
 *
 *   public/models/hardware.glb   a 3D model, shown in the WebGL viewer
 *   public/hero/hardware.webp    (or .avif / .png / .jpg) a rendered image
 *
 * The model wins if both exist. With neither, the hero is typographic.
 * Checked at build time, so adding a file and deploying is all it takes.
 */
const pub = (p: string) => join(process.cwd(), 'public', p);

export function heroVisual(): { kind: 'model' | 'image'; src: string } | null {
  if (existsSync(pub('models/hardware.glb'))) return { kind: 'model', src: '/models/hardware.glb' };
  for (const ext of ['avif', 'webp', 'png', 'jpg']) {
    if (existsSync(pub(`hero/hardware.${ext}`))) return { kind: 'image', src: `/hero/hardware.${ext}` };
  }
  return null;
}
