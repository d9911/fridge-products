import s from './ProductThumb.module.scss';

import type { ReactNode } from 'react';

/** The photo if there is one, otherwise the fallback (usually the category tile). */
export function ProductThumb({ image, fallback, size = 40 }: { image: string | null; fallback: ReactNode; size?: number }) {
  if (!image) return fallback;
  return <img className={s.img} src={image} alt='' width={size} height={size} loading='lazy' />;
}
