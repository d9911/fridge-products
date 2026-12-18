import s from './Skeleton.module.scss';

export function Skeleton({ height = '8rem' }: { height?: string }) {
  return <div className={s.skeleton} style={{ height }} aria-hidden />;
}
