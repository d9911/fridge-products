import { Icon } from '@/shared/ui';

import { categoryVisual } from '../config/visuals';

import s from './CategoryTile.module.scss';

/** Gradient tile with the category's line icon; stands in for a missing product photo. */
export function CategoryTile({ name, size = 40 }: { name: string | null; size?: number }) {
  const { icon, gradient } = categoryVisual(name);
  return (
    <span className={s.tile} style={{ width: size, height: size, background: gradient }} aria-hidden>
      <Icon d={icon} size={Math.round(size * 0.5)} />
    </span>
  );
}
