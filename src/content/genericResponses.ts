import type { VerbId } from '../engine/types';

// Global fallbacks when nothing specific matches. {name} is the clicked thing.
// Arrays escalate per attempt, then repeat the last line forever.

export const GENERIC_RESPONSES: Record<VerbId, string[]> = {
  lookAt: [
    'It is exactly what it appears to be, which in this country is rare enough to be suspicious.',
    'You look harder. It remains {name}-shaped.',
    'Staring at {name} has been reclassified as loitering. Please move along.',
  ],
  pickUp: [
    "You can't pick up {name}. It hasn't been assigned an inventory number.",
    'You try again. {name} files a brief objection.',
    'The Ministry of Portable Objects has denied your request in advance.',
  ],
  use: [
    "That accomplishes nothing, which around here counts as a stable outcome.",
    'You use it with great confidence. Nothing happens with equal confidence.',
    'An inspector materializes, watches you try that again, and leaves without comment.',
  ],
  open: [
    "{name} doesn't open. Not everything is a door, despite what the Ministry of Doors claims.",
    'Still closed. Possibly out of principle.',
    'You hear a small click. It was your dignity.',
  ],
  push: [
    'You push {name}. {name} has seniority. It does not move.',
    'You push harder. Somewhere, a chiropractor gains a client.',
    'Pushing {name} is now your official hobby. It has a newsletter.',
  ],
  talkTo: [
    "{name} says nothing. It's the most honest conversation you've had all week.",
    'You make small talk. {name} makes none. The silence is technically bilateral.',
    'You two are basically friends now. Friends who never speak. The best kind, here.',
  ],
  give: [
    "{name} declines your generous offer. Generosity requires Form G-1, notarized.",
    'The transfer of goods is refused, pending an audit of your intentions.',
    'Your gift is rejected with a warmth usually reserved for tax season.',
  ],
  bribe: [
    "You can't bribe {name}. Believe me, people have tried.",
    'You wiggle your eyebrows suggestively at {name}. No deal.',
    'Attempted bribery of {name} has been noted in your permanent file, under "optimism."',
  ],
  complain: [
    'You lodge a formal complaint about {name}. It is received, stamped, and fed to a pigeon.',
    'Your complaint has been added to the queue. Current position: 4,317.',
    'Complaint denied. Reason: complaint was legible.',
  ],
};
