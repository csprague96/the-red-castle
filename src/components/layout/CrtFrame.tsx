import type { ReactNode } from 'react';
import { useGame } from '../../engine/store';

export function CrtFrame({
  children,
  variant,
}: {
  children: ReactNode;
  variant: 'normal' | 'death';
}) {
  const crtFx = useGame((s) => s.ui.crtFx);
  const classes = [
    'crt-frame',
    crtFx ? 'crt-fx' : '',
    variant === 'death' ? 'crt-death' : '',
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <div className={classes}>
      <div className="crt-inner">{children}</div>
    </div>
  );
}
