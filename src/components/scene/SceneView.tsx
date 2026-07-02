import { useGame } from '../../engine/store';
import { REG } from '../../engine/registry';
import { resolveArt, resolveDescription, evalCondition } from '../../engine/conditions';
import { parseProse } from '../../engine/prose';
import { clickThing, clearSentence } from '../../engine/effects';

export function SceneView() {
  const game = useGame((s) => s.game);
  const room = REG.rooms[game.currentRoomId];
  if (!room) return <div className="scene">A void. Even the void has a waiting list.</div>;

  const art = resolveArt(room, game);
  const segments = parseProse(resolveDescription(room, game));

  return (
    <div
      className="scene"
      onContextMenu={(e) => {
        e.preventDefault();
        clearSentence();
      }}
    >
      <h1 className="scene-title">{room.name}</h1>
      {art && (
        <pre className="ascii-art" aria-hidden>
          {art}
        </pre>
      )}
      <p className="prose">
        {segments.map((seg, i) => {
          if (seg.kind === 'text') return <span key={i}>{seg.text}</span>;
          const hotspot = room.hotspots.find((h) => h.id === seg.id);
          const visible = hotspot ? evalCondition(hotspot.visibleWhen, game) : false;
          if (!hotspot || !visible) return <span key={i}>{seg.text}</span>;
          return (
            <span
              key={i}
              className="hotspot"
              onClick={() =>
                clickThing({ id: hotspot.id, name: hotspot.name, source: 'scene' })
              }
            >
              {seg.text}
            </span>
          );
        })}
      </p>
    </div>
  );
}
