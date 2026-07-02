import type { Room } from '../../../engine/types';
import { ART_OFFICE, ART_SQUARE } from './art';

export const rooms: Room[] = [
  {
    id: 'capitalSquare',
    chapter: 1,
    name: 'Grabovia Square',
    isCheckpoint: true,
    art: ART_SQUARE,
    description:
      'The great square of Grabovia, freshly swept in honor of the press conference. ' +
      'President Haha works the {podium|podium} like a comedy club with tanks. A {kiosk|kiosk} ' +
      'sells everything and acknowledges nothing. A {pigeon|pigeon} with a laminated security badge ' +
      'supervises. The national {vendingMachine|vending machine} gleams under armed protection, and a ' +
      'ceremonial {rake|rake} lies teeth-up in the exact center of the walking path. ' +
      'To the east, the {officeDoor|Office of Preliminary Permissions} radiates queue energy.',
    hotspots: [
      { id: 'podium', name: 'President Haha' },
      { id: 'kiosk', name: 'Lyudmila' },
      {
        id: 'pigeon',
        name: 'security pigeon',
        lookAt: [
          'A pigeon wearing a laminated badge: "AGENT GULYA — CLEARANCE: CRUMBS AND ABOVE."',
          'Agent Gulya meets your gaze. You look away first. Everyone does.',
        ],
      },
      {
        id: 'vendingMachine',
        name: 'national vending machine',
        lookAt:
          'The last functioning vending machine in Grabovia, declared a national monument in 2003. It dispenses one (1) beverage per five-year plan.',
      },
      {
        id: 'rake',
        name: 'ceremonial rake',
        lookAt: [
          'A rake, teeth-up, positioned with the care of a museum exhibit. A small plaque reads: "TRADITION."',
          'The rake has been stepped on by four Ministers, two Olympians, and a visiting Pope. Tradition.',
        ],
      },
      { id: 'officeDoor', name: 'permit office door' },
    ],
    onEnter: [
      {
        id: 'sq-first',
        once: true,
        effects: [
          {
            type: 'say',
            text: 'The square smells of fresh asphalt and old speeches. Somewhere, a loudspeaker clears its throat.',
          },
        ],
      },
    ],
    interactions: [
      // --- President Haha ---
      {
        verb: 'talkTo',
        target: 'podium',
        effects: [
          {
            type: 'say',
            speaker: 'President Haha',
            text: [
              '...and THAT, comrades, is why the castle must go! It blocks our only sunrise. I cannot do sunrise material without a sunrise. — Ah! Deputy Assistant! Approach!',
              'Deputy Assistant! Back so soon? The crowd loves a recurring character.',
            ],
          },
          { type: 'dialogue', dialogue: 'dlgHaha' },
        ],
      },
      // --- Lyudmila's kiosk ---
      {
        verb: 'talkTo',
        target: 'kiosk',
        effects: [
          {
            type: 'say',
            speaker: 'Lyudmila',
            text: [
              'Lyudmila regards you the way a mountain regards weather.',
              'Lyudmila is already looking through you, which here counts as a warm welcome.',
            ],
          },
          { type: 'dialogue', dialogue: 'dlgLyudmila' },
        ],
      },
      {
        verb: 'lookAt',
        target: 'kiosk',
        effects: [
          {
            type: 'say',
            text: 'A kiosk stocked with everything: newspapers, batteries, pickled items, hope (behind the counter, ask). Lyudmila has run it since before it existed.',
          },
        ],
      },
      // --- The rake: the national tutorial ---
      {
        verb: ['use', 'push', 'pickUp'],
        target: 'rake',
        effects: [
          { type: 'setFlag', flag: 'rakeVictim' },
          { type: 'achievement', achievement: 'firstRake' },
          { type: 'death', death: 'rake' },
        ],
      },
      {
        verb: 'complain',
        target: 'rake',
        when: { flag: 'rakeVictim', is: false },
        effects: [
          {
            type: 'say',
            text: 'You have no standing to complain. The rake has done nothing to you. Yet. The word is doing a lot of work in that sentence.',
          },
        ],
      },
      {
        verb: 'complain',
        target: 'rake',
        effects: [
          {
            type: 'say',
            text: 'Verbal complaints evaporate. If only you had a form. A complaint-shaped form.',
          },
        ],
      },
      {
        id: 'fill-complaint',
        verb: 'use',
        target: 'complaintForm',
        with: 'rake',
        when: { flag: 'rakeVictim' },
        effects: [
          {
            type: 'say',
            text: 'You document the rake thoroughly. GRIEVANCE: "WHACK." SUPPORTING EVIDENCE: forehead, throbbing. You fill the form with real feeling.',
          },
          { type: 'removeItem', item: 'complaintForm' },
          { type: 'addItem', item: 'filledComplaint' },
        ],
      },
      {
        verb: 'use',
        target: 'complaintForm',
        with: 'rake',
        effects: [
          {
            type: 'say',
            text: 'You have no grievance against this rake. The rake waits. So does destiny. They are the same shape.',
          },
        ],
      },
      // --- Vending machine (do not push the monument) ---
      {
        verb: 'push',
        target: 'vendingMachine',
        effects: [
          { type: 'say', text: 'You push the national monument. The security response is airborne.' },
          { type: 'death', death: 'anvil' },
        ],
      },
      {
        verb: 'use',
        target: 'vendingMachine',
        effects: [
          {
            type: 'say',
            text: 'It accepts only coins withdrawn from circulation in 1991. The exact-change light has been on for thirty-five years.',
          },
        ],
      },
      {
        verb: 'bribe',
        target: 'vendingMachine',
        effects: [
          {
            type: 'say',
            text: 'You slide a note into the coin slot. The machine keeps it. You have been out-bureaucratted by an appliance.',
          },
        ],
      },
      // --- The pigeon ---
      {
        verb: 'give',
        target: 'sunflowerSeeds',
        with: 'pigeon',
        once: true,
        id: 'feed-pigeon',
        effects: [
          { type: 'removeItem', item: 'sunflowerSeeds' },
          { type: 'setFlag', flag: 'pigeonAlly' },
          {
            type: 'say',
            text: 'Agent Gulya inspects the seeds, then you, then the seeds. A nod. You have been cleared at the crumb level. You feel this will matter someday.',
          },
        ],
      },
      {
        verb: 'talkTo',
        target: 'pigeon',
        effects: [
          {
            type: 'say',
            text: [
              'The pigeon says nothing. Its badge says everything.',
              '"Coo." It is somehow classified.',
            ],
          },
        ],
      },
      {
        verb: 'bribe',
        target: 'pigeon',
        effects: [
          { type: 'say', text: 'Agent Gulya cannot be bought with money. Seeds, however, are a different currency.' },
        ],
      },
      // --- Podium extras ---
      {
        verb: 'lookAt',
        target: 'podium',
        effects: [
          {
            type: 'say',
            text: 'President Haha, mid-set, five microphones deep. His tie was chosen by referendum. It lost, and he wears it anyway. Approval: 94%.',
          },
        ],
      },
      // --- The office door ---
      {
        verb: ['open', 'use'],
        target: 'officeDoor',
        when: { flag: 'volunteered', is: false },
        effects: [
          {
            type: 'say',
            text: 'The door is locked to the unvolunteered. A sign suggests you acquire a purpose in life, or failing that, a President.',
          },
        ],
      },
      {
        verb: ['open', 'use'],
        target: 'officeDoor',
        effects: [{ type: 'goToRoom', room: 'permitOffice' }],
      },
      {
        verb: 'lookAt',
        target: 'officeDoor',
        effects: [
          {
            type: 'say',
            text: 'The Office of Preliminary Permissions. Where permits are born, and hope goes to fill out forms about itself.',
          },
        ],
      },
    ],
  },

  {
    id: 'permitOffice',
    chapter: 1,
    name: 'Office of Preliminary Permissions',
    isCheckpoint: true,
    art: ART_OFFICE,
    description:
      'Fluorescent lights hum a tune older than the building. Behind the counter, the {clerk|clerk} ' +
      'exists at you. A dormant {queueRope|queue rope} maintains a queue of zero with total discipline. ' +
      'A motivational {poster|poster} motivates no one. A {tube|pneumatic tube} in the corner ' +
      'inhales quietly. The {squareDoor|door} back to the square stands slightly ajar, like an apology.',
    hotspots: [
      { id: 'clerk', name: 'permit clerk' },
      {
        id: 'queueRope',
        name: 'queue rope',
        lookAt:
          'A velvet rope organizing an empty space into a line. It is the most powerful object in the room.',
      },
      {
        id: 'poster',
        name: 'motivational poster',
        lookAt:
          '"PATIENCE IS MANDATORY. SMILING REQUIRES FORM S-1." Below, a kitten dangles from a branch. The kitten has a permit for the branch.',
      },
      {
        id: 'tube',
        name: 'pneumatic tube',
        lookAt:
          'A pneumatic tube connected, allegedly, to the Red Castle itself. It hums with the digestion of ten thousand documents.',
      },
      { id: 'squareDoor', name: 'door to the square' },
    ],
    interactions: [
      {
        verb: ['open', 'use'],
        target: 'squareDoor',
        effects: [{ type: 'goToRoom', room: 'capitalSquare' }],
      },
      {
        verb: 'talkTo',
        target: 'clerk',
        effects: [
          {
            type: 'say',
            speaker: 'Clerk',
            text: [
              '"Number 4372." You look at your ticket. You are number 4372. The room is empty. "...Ah. That is you. How rare. Proceed."',
              '"Yes?" The word costs the clerk visible effort.',
            ],
          },
          { type: 'dialogue', dialogue: 'dlgClerk' },
        ],
      },
      {
        verb: 'lookAt',
        target: 'clerk',
        effects: [
          {
            type: 'say',
            text: 'The clerk has the posture of someone who has said "no" so many times it has become load-bearing.',
          },
        ],
      },
      {
        id: 'give-complaint',
        verb: 'give',
        target: 'filledComplaint',
        with: 'clerk',
        effects: [
          { type: 'removeItem', item: 'filledComplaint' },
          { type: 'setFlag', flag: 'complaintFiled' },
          {
            type: 'say',
            speaker: 'Clerk',
            text: '"A grievance. Documented. With FEELING." The clerk dabs one eye with a receipt. "This is the finest paperwork I have seen since the audit of \'09. Your Quest Permit is approved — pending memory verification."',
          },
          {
            type: 'say',
            text: 'The clerk produces a card with your case number and holds it up. Briefly. The Bureau does not repeat itself. Except twice.',
          },
          {
            type: 'minigame',
            minigame: 'memoryTyping',
            config: {
              code: 'GRB-7741/B-12',
              showMs: 5000,
              title: 'FORM B-12: MEMORY VERIFICATION',
              instructions:
                'Memorize your case number. You will reproduce it from memory. Typos are re-filed to the 12-Hour Queue. This is policy, not cruelty. Mostly.',
            },
            onSuccess: [
              {
                type: 'say',
                speaker: 'Clerk',
                text: '"APPROVED. Grudgingly. Enthusiastically grudgingly." A stamp descends like a guillotine of officialdom.',
              },
              { type: 'addItem', item: 'questPermit' },
              {
                type: 'say',
                text: 'You are now legally entitled to a narrative. The clerk points at a map: your quest begins in the hinterland, where the muscle lives.',
              },
              { type: 'advanceChapter' },
            ],
            onFailure: [{ type: 'death', death: 'queue12h' }],
          },
        ],
      },
      {
        verb: 'give',
        target: 'complaintForm',
        with: 'clerk',
        effects: [
          {
            type: 'say',
            speaker: 'Clerk',
            text: '"This complaint is blank. The Bureau does not process potential." The form is returned with a look that files itself under W, for Wasted Time.',
          },
        ],
      },
      {
        verb: ['use', 'open'],
        target: 'tube',
        effects: [
          {
            type: 'say',
            text: 'You lean toward the pneumatic tube. It leans back. You reconsider the whole relationship.',
          },
        ],
      },
      {
        verb: 'push',
        target: 'queueRope',
        effects: [
          {
            type: 'say',
            text: 'You nudge the rope. An alarm does not sound, which is somehow worse. You put it back exactly where it was.',
          },
        ],
      },
      {
        verb: 'bribe',
        target: 'clerk',
        effects: [
          {
            type: 'say',
            speaker: 'Clerk',
            text: [
              '"Bribery requires Form BR-1, a receipt, and two witnesses from the Ministry of Corruption. We are out of Form BR-1."',
              '"Still out of Form BR-1. Try the gift shop in the Castle District. They are corrupt AND well-stocked."',
            ],
          },
        ],
      },
    ],
  },
];
