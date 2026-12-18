/** Brand mark: a fridge with a gradient door, the same drawing as public/favicon.svg. */
export function Logo({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox='0 0 64 64' aria-hidden>
      <defs>
        <linearGradient id='logo-door' x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0' stopColor='#10ddc4' />
          <stop offset='.55' stopColor='#065eff' />
          <stop offset='1' stopColor='#4e49ff' />
        </linearGradient>
      </defs>
      <rect width='64' height='64' rx='16' fill='#131619' />
      <rect x='18' y='10' width='28' height='44' rx='7' fill='url(#logo-door)' />
      <path d='M18 27h28' stroke='#131619' strokeWidth='2.5' />
      <rect x='22' y='15' width='2.5' height='7' rx='1.25' fill='#fff' />
      <rect x='22' y='31' width='2.5' height='10' rx='1.25' fill='#fff' />
      <circle cx='40' cy='47' r='3' fill='#bbee3c' />
    </svg>
  );
}
