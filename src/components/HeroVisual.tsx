import { heroVisual } from '@/lib/assets';
import { Scene } from './Scene';

/** Renders the real hero asset if one has been added, otherwise nothing. */
export function HeroVisual({ label }: { label: string }) {
  const v = heroVisual();
  if (!v) return null;
  if (v.kind === 'model') return <Scene src={v.src} label={label} />;
  return (
    <div className="scene scene--image">
      <img src={v.src} alt={label} decoding="async" fetchPriority="high" />
    </div>
  );
}

export const hasHeroVisual = () => heroVisual() !== null;
