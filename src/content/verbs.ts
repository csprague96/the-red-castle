import type { Verb, VerbId } from '../engine/types';

export const VERBS: Record<VerbId, Verb> = {
  lookAt: { id: 'lookAt', label: 'Look at' },
  pickUp: { id: 'pickUp', label: 'Pick up' },
  use: { id: 'use', label: 'Use', preposition: 'on' },
  open: { id: 'open', label: 'Open' },
  push: { id: 'push', label: 'Push' },
  talkTo: { id: 'talkTo', label: 'Talk to' },
  give: { id: 'give', label: 'Give', preposition: 'to' },
  bribe: { id: 'bribe', label: 'Bribe' },
  complain: { id: 'complain', label: 'Complain about' },
};

export const VERB_ORDER: VerbId[] = [
  'lookAt',
  'pickUp',
  'use',
  'open',
  'push',
  'talkTo',
  'give',
  'bribe',
  'complain',
];
