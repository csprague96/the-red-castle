import { useGame } from '../../engine/store';
import { REG } from '../../engine/registry';
import { clickThing } from '../../engine/effects';

export function InventoryStrip() {
  const inventory = useGame((s) => s.game.inventory);
  return (
    <div className="inventory">
      <p className="inventory-title">OFFICIAL POSSESSIONS</p>
      <div className="inventory-items">
        {inventory.length === 0 && (
          <span className="subtitle">nothing. not even hope. (hope requires a permit)</span>
        )}
        {inventory.map((id) => {
          const item = REG.items[id];
          if (!item) return null;
          return (
            <button
              key={id}
              onClick={() => clickThing({ id, name: item.name, source: 'inventory' })}
            >
              <span className="icon">{item.icon}</span>
              {item.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
