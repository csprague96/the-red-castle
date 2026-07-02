import { useEffect, useRef } from 'react';
import { useGame } from '../../engine/store';
import { useTypewriter } from '../../hooks/useTypewriter';
import type { LogEntry } from '../../engine/types';

function EntryText({ entry }: { entry: LogEntry }) {
  return (
    <p className={`log-entry ${entry.kind}`}>
      {entry.speaker && <span className="speaker">{entry.speaker}: </span>}
      {entry.text}
    </p>
  );
}

// Only the newest entry animates — older ones are static, so the log stays cheap.
function NewestEntry({ entry, onGrow }: { entry: LogEntry; onGrow: () => void }) {
  const { visible, done, skip } = useTypewriter(entry.text);
  useEffect(onGrow, [visible, onGrow]);
  return (
    <p
      className={`log-entry ${entry.kind}`}
      onClick={() => {
        if (!done) skip();
      }}
    >
      {entry.speaker && <span className="speaker">{entry.speaker}: </span>}
      {visible}
    </p>
  );
}

export function MessageLog() {
  const log = useGame((s) => s.ui.log);
  const ref = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    const el = ref.current;
    if (el) el.scrollTop = el.scrollHeight;
  };

  useEffect(scrollToBottom, [log.length]);

  return (
    <div className="message-log" ref={ref}>
      {log.slice(0, -1).map((entry) => (
        <EntryText key={entry.id} entry={entry} />
      ))}
      {log.length > 0 && (
        <NewestEntry
          key={log[log.length - 1].id}
          entry={log[log.length - 1]}
          onGrow={scrollToBottom}
        />
      )}
    </div>
  );
}
