import { useEffect } from 'react';
import { useGame } from '../../engine/store';
import { REG } from '../../engine/registry';
import { clearToast } from '../../engine/effects';

export function AchievementToast() {
  const toast = useGame((s) => s.ui.toast);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(clearToast, 7000);
    return () => clearTimeout(t);
  }, [toast]);

  if (!toast) return null;
  const a = REG.achievements[toast];
  if (!a) return null;

  return (
    <div className="toast" onClick={clearToast}>
      <div>
        {a.icon && <span>{a.icon} </span>}
        {a.title}
      </div>
      <div className="toast-desc">{a.description}</div>
    </div>
  );
}
