import type { Room } from '../../../engine/types';
import { ART_GIFTSHOP, ART_PLAZA } from './art';

export const rooms: Room[] = [
  {
    id: 'queuePlaza',
    chapter: 3,
    name: 'Border Checkpoint',
    isCheckpoint: true,
    art: ART_PLAZA,
    description:
      'The border of the Castle District. {theQueue|The Queue} stretches beyond the horizon — 4,000 souls, ' +
      'its own postal code, a microclimate. At its distant head, {window1|Window 1} and its clerk. ' +
      'Beside it, {window2|Window 2}, closed since opening. A {permitDispenser|PERMIT-O-MAT} hums. ' +
      'A {giftShopDoor|gift shop} promises recreation. A {rake3|queue-management rake} lies teeth-up ' +
      'beside a {pigeon2|familiar pigeon}. Boris and Losya wait by the {crew|luggage}, being stared at respectfully.',
    hotspots: [
      { id: 'theQueue', name: 'the Queue' },
      { id: 'window1', name: 'border clerk' },
      {
        id: 'window2',
        name: 'Window 2',
        lookAt:
          '"CLOSED SINCE OPENING." The sign is older than the window. The window is older than the border. The border is negotiable; the sign is not.',
      },
      { id: 'permitDispenser', name: 'PERMIT-O-MAT' },
      { id: 'giftShopDoor', name: 'gift shop' },
      {
        id: 'rake3',
        name: 'queue-management rake',
        lookAt:
          'Officially it manages the queue. Practically it lies teeth-up at the exact point where attention lapses. Attendance: excellent.',
      },
      {
        id: 'pigeon2',
        name: 'familiar pigeon',
        visibleWhen: { flag: 'pigeonAlly' },
        lookAt: 'Agent Gulya! Reassigned to border patrol. She remembers the seeds. Pigeons keep ledgers.',
      },
      {
        id: 'crew',
        name: 'Boris and Losya',
        lookAt:
          'Boris practices standing still, competitively. Losya reads the queue regulations, snorting at section 4. You should check section 4.',
      },
    ],
    onEnter: [
      {
        id: 'plaza-first',
        once: true,
        effects: [
          {
            type: 'say',
            text: 'The Queue notices your arrival the way an ocean notices a pebble. Somewhere near the middle, a man celebrates his birthday. His third one here.',
          },
        ],
      },
    ],
    interactions: [
      {
        verb: ['use', 'push', 'pickUp'],
        target: 'rake3',
        effects: [{ type: 'death', death: 'rake' }],
      },
      {
        verb: 'lookAt',
        target: 'theQueue',
        effects: [
          {
            type: 'say',
            text: [
              'Four thousand people in perfect order. The queue has a gift shop, a weather system, and a folk song. The song is 12 hours long.',
              'You spot section 4 of the posted regulations: "SIMULTANEOUS PRESENTATION OF CONTRADICTORY PERMITS: see clerk. (CLERK ADVISORY: do not.)"',
            ],
          },
        ],
      },
      {
        verb: 'push',
        target: 'theQueue',
        effects: [
          { type: 'say', text: 'You attempt to physically skip the queue. The Queue, an apex organism, simply absorbs you.' },
          { type: 'death', death: 'queue12h' },
        ],
      },
      {
        verb: 'talkTo',
        target: 'theQueue',
        effects: [
          {
            type: 'say',
            text: '"No cutting," says the queue, in four thousand voices, without turning around.',
          },
        ],
      },
      {
        id: 'get-blue',
        verb: ['use', 'open'],
        target: 'permitDispenser',
        when: { not: { hasItem: 'permitBlue' } },
        effects: [
          {
            type: 'say',
            text: 'The PERMIT-O-MAT dispenses Permit 7-Blue: "AUTHORIZATION TO STAND IN LINE." It also dispenses a receipt for the receipt.',
          },
          { type: 'addItem', item: 'permitBlue' },
        ],
      },
      {
        verb: ['use', 'open'],
        target: 'permitDispenser',
        effects: [
          {
            type: 'say',
            text: 'The PERMIT-O-MAT displays: "ONE BLUE PER CITIZEN. GREED IS A FORM (G-2). YOU DO NOT HAVE FORM G-2."',
          },
        ],
      },
      {
        id: 'get-beige',
        verb: 'complain',
        target: 'theQueue',
        when: { not: { hasItem: 'permitBeige' } },
        effects: [
          {
            type: 'say',
            text: 'You complain about the Queue with real craftsmanship — citing precedent, gesturing at the horizon. An official materializes, moved to tears, and certifies your suffering.',
          },
          {
            type: 'say',
            text: 'You receive Permit 0-Beige: "CERTIFIES THE BEARER POSSESSES NO OTHER PERMITS." You possess other permits. The system trembles slightly.',
          },
          { type: 'addItem', item: 'permitBeige' },
        ],
      },
      {
        verb: 'complain',
        target: 'theQueue',
        effects: [
          {
            type: 'say',
            text: 'You complain again, but the first complaint was your masterpiece. The sequel lacks heart. No permit is issued.',
          },
        ],
      },
      {
        verb: 'talkTo',
        target: 'window1',
        effects: [
          {
            type: 'say',
            speaker: 'Border Clerk',
            text: [
              '"NEXT!" The word travels down 4,000 people and arrives at you gently used. You approach via the staff gap, permits first, dignity second.',
              '"You again. The permits person." The clerk’s eye twitches in triplicate.',
            ],
          },
          { type: 'dialogue', dialogue: 'dlgBorderClerk' },
        ],
      },
      {
        verb: 'talkTo',
        target: 'pigeon2',
        effects: [
          {
            type: 'say',
            text: 'Agent Gulya lands on your shoulder and pointedly stares at the posted regulations, section 4, the part about contradictory permits. Then she pretends the two of you never spoke. Professional.',
          },
        ],
      },
      {
        verb: 'talkTo',
        target: 'crew',
        effects: [
          {
            type: 'say',
            speaker: 'Losya',
            text: [
              '"Grunt." [translated: "The clerk machine runs on rules. Feed it too many rules at once and it will do what all machines do: reboot, and take the queue with it. Read section 4. Collect contradictions."]',
              '"Grunt." [translated: "Blue says you must stand in line. Crimson forbids it. Beige says you have neither. Present all three. Watch the fireworks. I will be here, not helping, majestically."]',
            ],
          },
        ],
      },
      {
        verb: ['use', 'open'],
        target: 'giftShopDoor',
        effects: [{ type: 'goToRoom', room: 'giftShop' }],
      },
      {
        verb: 'give',
        target: 'permitBlue',
        with: 'window1',
        effects: [
          {
            type: 'say',
            speaker: 'Border Clerk',
            text: '"Blue. Authorizes queueing. Wonderful. GO QUEUE." The clerk points at the horizon, where the queue begins its youth.',
          },
        ],
      },
      {
        verb: 'give',
        target: 'permitCrimson',
        with: 'window1',
        effects: [
          {
            type: 'say',
            speaker: 'Border Clerk',
            text: '"Crimson FORBIDS queueing. If you cannot queue, you cannot reach this window. And yet." The clerk stares. You both agree not to pursue the thought.',
          },
        ],
      },
      {
        verb: 'give',
        target: 'permitBeige',
        with: 'window1',
        effects: [
          {
            type: 'say',
            speaker: 'Border Clerk',
            text: '"Beige certifies you hold NO permits. It is itself a permit. I have filed a complaint about beige. The complaint was denied. On beige paper."',
          },
        ],
      },
    ],
  },

  {
    id: 'giftShop',
    chapter: 3,
    name: 'Queue Gift Shop & Recreation Annex',
    art: ART_GIFTSHOP,
    description:
      'Souvenirs of waiting. Postcards of the queue, taken from the queue, sold to the queue. ' +
      'Behind the counter stands {lyudmila2|Lyudmila} — yes, the same one; do not ask how. ' +
      'A banner announces the {olympics|PAPERWORK OLYMPICS}, presided over by an {official|Olympics official} ' +
      'with a whistle and heartbreak. A {medalCase|medal display} gleams. The {plazaDoor|door} returns to the plaza.',
    hotspots: [
      { id: 'lyudmila2', name: 'Lyudmila' },
      { id: 'olympics', name: 'Paperwork Olympics banner' },
      { id: 'official', name: 'Olympics official' },
      {
        id: 'medalCase',
        name: 'medal display',
        lookAt:
          'GOLD: reserved (since 1974). SILVER: available — "basically 5th place, but shinier," whispers the placard. BRONZE: stolen, presumed melted, deeply mourned.',
      },
      { id: 'plazaDoor', name: 'door to the plaza' },
    ],
    interactions: [
      {
        verb: ['use', 'open'],
        target: 'plazaDoor',
        effects: [{ type: 'goToRoom', room: 'queuePlaza' }],
      },
      {
        verb: 'lookAt',
        target: 'lyudmila2',
        effects: [
          {
            type: 'say',
            text: 'It is unmistakably Lyudmila. Four hundred kilometers from her kiosk. "I contain branches," she says, before you ask.',
          },
        ],
      },
      {
        verb: 'talkTo',
        target: 'lyudmila2',
        effects: [
          {
            type: 'say',
            speaker: 'Lyudmila',
            text: [
              '"Welcome to the annex." She gestures at everything and nothing. "All items are souvenirs. Some souvenirs are load-bearing."',
              'Lyudmila acknowledges you with 4% of one eyebrow. A record.',
            ],
          },
          { type: 'dialogue', dialogue: 'dlgLyudmila2' },
        ],
      },
      {
        verb: 'talkTo',
        target: 'official',
        effects: [
          {
            type: 'say',
            speaker: 'Olympics Official',
            text: [
              '"A COMPETITOR!" The official’s whistle quivers. "The Paperwork Olympics! Three events! Glory! Or at minimum, participation, photocopied!"',
              '"Back for more glory? The stapler is warm."',
            ],
          },
          { type: 'dialogue', dialogue: 'dlgOlympics' },
        ],
      },
      {
        verb: 'lookAt',
        target: 'olympics',
        effects: [
          {
            type: 'say',
            text: 'THE PAPERWORK OLYMPICS: speed-stapling, synchronized rubber-stamping, freestyle form-folding. The banner has been proudly misspelled ("OLYMPPICS") since the sign-maker won gold and retired.',
          },
        ],
      },
      {
        verb: 'bribe',
        target: 'official',
        effects: [
          {
            type: 'say',
            speaker: 'Olympics Official',
            text: '"BRIBERY?" The whistle SHRIEKS. "The Paperwork Olympics are the last pure thing in this country. Also the judges are pigeons. They accept only seeds, and they are union."',
          },
        ],
      },
    ],
  },
];
