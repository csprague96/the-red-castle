// Parses room-description markup: "A {stamp|rubber stamp} sits on the desk."
// {hotspotId|display text} becomes a clickable span; everything else is text.

export type ProseSegment =
  | { kind: 'text'; text: string }
  | { kind: 'hotspot'; id: string; text: string };

const HOTSPOT_RE = /\{([^|{}]+)\|([^{}]+)\}/g;

export function parseProse(prose: string): ProseSegment[] {
  const segments: ProseSegment[] = [];
  let last = 0;
  for (const m of prose.matchAll(HOTSPOT_RE)) {
    const idx = m.index ?? 0;
    if (idx > last) segments.push({ kind: 'text', text: prose.slice(last, idx) });
    segments.push({ kind: 'hotspot', id: m[1].trim(), text: m[2] });
    last = idx + m[0].length;
  }
  if (last < prose.length) segments.push({ kind: 'text', text: prose.slice(last) });
  return segments;
}

/** Markup stripped — used when a hotspot is hidden or for plain rendering. */
export function stripProse(prose: string): string {
  return prose.replace(HOTSPOT_RE, '$2');
}
