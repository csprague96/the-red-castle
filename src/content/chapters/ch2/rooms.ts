import type { Room } from '../../../engine/types';
import { ART_CABIN, ART_FOREST, ART_PLATFORM } from './art';

export const rooms: Room[] = [
  {
    id: 'forestRoad',
    chapter: 2,
    name: 'Hinterland Forest Road',
    isCheckpoint: true,
    art: ART_FOREST,
    description:
      'Pines in regulation rows. The {road|only road} runs past a {cabin|suspicious log cabin} — ' +
      'suspicious because it has curtains, and curtains imply comfort, and comfort implies secrets. ' +
      'An {aidCrate|aid crate} dangles from a branch on a fraying rope, creaking with intent. ' +
      'A {doormat|doormat} reading "GO AWAY (WELCOME)" guards the cabin door. ' +
      'An imported {rake2|rake} lies teeth-up on the path, cleared through customs specifically for this. ' +
      'Further on, the road becomes a {platformPath|train platform}.',
    hotspots: [
      {
        id: 'road',
        name: 'only road',
        lookAt:
          'The Ministry of Roads built exactly one. "Redundancy," the minister said, "is a second road."',
      },
      { id: 'cabin', name: 'cabin door' },
      {
        id: 'aidCrate',
        name: 'dangling aid crate',
        lookAt:
          'Stenciled on the side: "AID PACKAGE — HANDLE WITH CARE." It sways above the path. The rope has opinions.',
      },
      { id: 'doormat', name: 'doormat' },
      {
        id: 'rake2',
        name: 'imported rake',
        lookAt:
          'A premium foreign rake, imported at great expense. Grabovia has plenty of rakes; the Ministry wanted one with better teeth.',
      },
      { id: 'platformPath', name: 'path to the platform' },
    ],
    onEnter: [
      {
        id: 'forest-first',
        once: true,
        effects: [
          {
            type: 'say',
            text: 'The forest is silent, except for the creak of the aid crate and the distant sound of someone not blinking.',
          },
        ],
      },
    ],
    interactions: [
      {
        verb: ['use', 'push', 'pickUp'],
        target: 'rake2',
        effects: [
          { type: 'setFlag', flag: 'rakeVictim2' },
          { type: 'death', death: 'rake' },
        ],
      },
      {
        verb: ['push', 'use', 'open'],
        target: 'aidCrate',
        effects: [
          { type: 'say', text: 'You jostle the crate. The rope, relieved of its duties, resigns.' },
          { type: 'death', death: 'anvil' },
        ],
      },
      {
        verb: 'lookAt',
        target: 'doormat',
        effects: [
          {
            type: 'if',
            when: { hasItem: 'cabinKey' },
            then: [{ type: 'say', text: 'The doormat, now keyless, has lost its entire personality.' }],
            else: [
              {
                type: 'say',
                text: 'The doormat says "GO AWAY (WELCOME)". There is a suspicious, key-sized bulge beneath it.',
              },
            ],
          },
        ],
      },
      {
        id: 'take-key',
        verb: ['open', 'push', 'use', 'pickUp'],
        target: 'doormat',
        once: true,
        effects: [
          {
            type: 'say',
            text: 'Under the doormat: a key the size of a forearm. Hidden with the subtlety of a national anthem.',
          },
          { type: 'addItem', item: 'cabinKey' },
        ],
      },
      {
        verb: ['open', 'use'],
        target: 'cabin',
        when: { flag: 'cabinUnlocked' },
        effects: [{ type: 'goToRoom', room: 'cabin' }],
      },
      {
        id: 'unlock-cabin',
        verb: 'use',
        target: 'cabinKey',
        with: 'cabin',
        once: true,
        effects: [
          { type: 'setFlag', flag: 'cabinUnlocked' },
          { type: 'removeItem', item: 'cabinKey' },
          {
            type: 'say',
            text: 'The lock surrenders with a sound like a filing cabinet accepting its fate. The door swings open.',
          },
          { type: 'goToRoom', room: 'cabin' },
        ],
      },
      {
        verb: ['open', 'use', 'push'],
        target: 'cabin',
        effects: [
          {
            type: 'say',
            text: [
              'Locked. From inside, a voice whispers: "It is open to those who find the key." A pause. "It is under the doormat. I am not a subtle man."',
              'Still locked. The whisper returns: "The DOORMAT. Please. I am trying to maintain an atmosphere."',
            ],
          },
        ],
      },
      {
        verb: 'talkTo',
        target: 'cabin',
        effects: [
          {
            type: 'say',
            text: 'You address the door. Behind it, someone is audibly not blinking.',
          },
        ],
      },
      {
        verb: ['use', 'open'],
        target: 'platformPath',
        effects: [{ type: 'goToRoom', room: 'trainPlatform' }],
      },
      {
        verb: 'lookAt',
        target: 'platformPath',
        effects: [
          {
            type: 'say',
            text: 'The path to Hinterland Halt, the region’s proudest train platform. Also its only one. Pride and monopoly are related here.',
          },
        ],
      },
    ],
  },

  {
    id: 'cabin',
    chapter: 2,
    name: "Boris's Cabin",
    art: ART_CABIN,
    description:
      '{boris|Boris the Intense} occupies the center of the room the way a verdict occupies a courtroom. ' +
      'By the window, {losya|Losya the moose} reviews the situation with the calm of upper management. ' +
      'A {saltLickSpot|salt lick} sits on a doily — clearly beloved. The walls hold twelve {knives|decorative knives}, ' +
      'a {kettle|whispering kettle}, and a {certificate|framed certificate}. The {cabinDoor|door} leads back out.',
    hotspots: [
      { id: 'boris', name: 'Boris the Intense' },
      { id: 'losya', name: 'Losya the moose' },
      { id: 'saltLickSpot', name: 'salt lick' },
      {
        id: 'knives',
        name: 'decorative knives',
        lookAt:
          'Twelve knives, arranged by emotional significance. A label reads: "DECORATIVE." The quotation marks are load-bearing.',
      },
      {
        id: 'kettle',
        name: 'whispering kettle',
        lookAt:
          'The kettle does not whistle. Boris trained it to whisper. It is whispering now: "tea... tea... tea..."',
      },
      {
        id: 'certificate',
        name: 'framed certificate',
        lookAt:
          'CERTIFICATE OF STAMP EXPERTISE, awarded to Boris. Below it, his study notes: "Genuine rail stamps: ALWAYS round. Round stamps: ALWAYS blue ink. No exceptions. I checked. Twice."',
      },
      { id: 'cabinDoor', name: 'door' },
    ],
    onEnter: [
      {
        id: 'cabin-first',
        once: true,
        effects: [
          {
            type: 'say',
            text: 'Boris watches you enter. He does not blink. You suspect he has filed blinking under "weakness," alphabetized, and locked the drawer.',
          },
        ],
      },
    ],
    interactions: [
      {
        verb: ['open', 'use'],
        target: 'cabinDoor',
        effects: [{ type: 'goToRoom', room: 'forestRoad' }],
      },
      {
        verb: 'talkTo',
        target: 'boris',
        effects: [
          {
            type: 'say',
            speaker: 'Boris',
            text: [
              '"You found the key." A whisper like gravel learning poetry. "Good. I respect those who look down before they look up."',
              '"Speak." The kettle whispers louder, showing off.',
            ],
          },
          { type: 'dialogue', dialogue: 'dlgBoris' },
        ],
      },
      {
        verb: 'lookAt',
        target: 'boris',
        effects: [
          {
            type: 'say',
            text: 'Boris the Intense. Last confirmed blink: 2007. It was strategic.',
          },
        ],
      },
      {
        verb: 'talkTo',
        target: 'losya',
        effects: [
          {
            type: 'say',
            speaker: 'Losya',
            text: '"Grunt." [translated: "Yes, we can talk. I am the reasonable one. You noticed."]',
          },
          { type: 'dialogue', dialogue: 'dlgLosya' },
        ],
      },
      {
        verb: 'lookAt',
        target: 'losya',
        effects: [
          {
            type: 'say',
            text: [
              'A moose of tremendous dignity. His antlers have their own postal code. His eyes contain the patience of geological time.',
              'Losya is watching Boris with the expression of someone who has already read the ending of this scene.',
            ],
          },
        ],
      },
      {
        verb: ['use', 'pickUp', 'push'],
        target: 'saltLickSpot',
        effects: [{ type: 'death', death: 'saltLick' }],
      },
      {
        verb: 'lookAt',
        target: 'saltLickSpot',
        effects: [
          {
            type: 'say',
            text: 'A salt lick on a lace doily. It is Losya’s. Everything about the doily says: do not test this arrangement.',
          },
        ],
      },
      {
        verb: 'pickUp',
        target: 'knives',
        effects: [
          {
            type: 'say',
            text: 'Boris’s head rotates toward you, owl-like, unblinking. You develop a sudden allergy to knives.',
          },
        ],
      },
      {
        verb: 'use',
        target: 'kettle',
        effects: [
          {
            type: 'say',
            text: 'You pour tea for four. Boris nods once — the hinterland equivalent of a standing ovation.',
          },
        ],
      },
    ],
  },

  {
    id: 'trainPlatform',
    chapter: 2,
    name: 'Hinterland Halt',
    isCheckpoint: true,
    art: ART_PLATFORM,
    description:
      'The platform stretches a generous eleven meters. The {timetable|departures board} maintains its fictions. ' +
      'The {ticketMachine|TICKET-O-MAT 3000} hums with menace and, somewhere inside, a riddle. ' +
      'A {bench|bench} offers seating to those with seating permits. The {train|09:40 to the Castle District} ' +
      'idles hopefully. The {forestPath|road} leads back into the pines.',
    hotspots: [
      {
        id: 'timetable',
        name: 'departures board',
        lookAt:
          'Every train is DELAYED (1994) except the 09:40 to the Castle District, marked ON TIME (?). The question mark was added by popular demand.',
      },
      { id: 'ticketMachine', name: 'TICKET-O-MAT 3000' },
      {
        id: 'bench',
        name: 'bench',
        lookAt:
          'A bench, government-issue. The armrest divides it into three seats: one for you, one for your documents, one for doubt.',
      },
      { id: 'train', name: 'train' },
      { id: 'forestPath', name: 'road to the forest' },
    ],
    interactions: [
      {
        verb: ['use', 'open'],
        target: 'forestPath',
        effects: [{ type: 'goToRoom', room: 'forestRoad' }],
      },
      {
        verb: ['talkTo', 'use'],
        target: 'ticketMachine',
        when: { flag: 'borisRecruited' },
        effects: [
          {
            type: 'if',
            when: { hasItem: 'trainTickets' },
            then: [
              {
                type: 'say',
                text: 'The TICKET-O-MAT ignores you. You have tickets. It has no further use for your hopes.',
              },
            ],
            else: [
              {
                type: 'say',
                speaker: 'TICKET-O-MAT 3000',
                text: '"THREE TICKETS REQUESTED. ANTI-FORGERY PROTOCOL ENGAGED. IDENTIFY THE GENUINE TRAVEL DOCUMENT."',
              },
              { type: 'dialogue', dialogue: 'dlgTicketMachine' },
            ],
          },
        ],
      },
      {
        verb: ['talkTo', 'use'],
        target: 'ticketMachine',
        effects: [
          {
            type: 'say',
            speaker: 'TICKET-O-MAT 3000',
            text: '"PASSENGER MANIFEST INCOMPLETE. RETURN WITH: ONE (1) INTENSE MAN, ONE (1) DIGNIFIED MOOSE." The machine knows things. Machines here always do.',
          },
        ],
      },
      {
        verb: 'bribe',
        target: 'ticketMachine',
        effects: [
          {
            type: 'say',
            text: 'You feed a banknote into the riddle slot. The machine dispenses your banknote, folded into a small paper crane of contempt.',
          },
        ],
      },
      {
        verb: ['use', 'open'],
        target: 'train',
        when: { hasItem: 'trainTickets' },
        effects: [
          {
            type: 'say',
            text: 'You board with Boris and Losya. The conductor checks all three tickets twice, then salutes the moose. Correct instincts.',
          },
          { type: 'advanceChapter' },
        ],
      },
      {
        verb: ['use', 'open'],
        target: 'train',
        when: { flag: 'borisRecruited' },
        effects: [
          {
            type: 'say',
            text: 'The conductor blocks the door with the gentle immovability of a man backed by regulations. "Tickets. Three. The moose counts as a dignitary."',
          },
        ],
      },
      {
        verb: ['use', 'open'],
        target: 'train',
        effects: [
          {
            type: 'say',
            text: 'The train seats three. You are currently one (1) hero, zero (0) intense men, and zero (0) moose. The math is against you.',
          },
        ],
      },
      {
        verb: 'lookAt',
        target: 'train',
        effects: [
          {
            type: 'say',
            text: 'The 09:40 to the Castle District. It has been 09:40 for some time now. The train waits. Grabovia is patient with its own.',
          },
        ],
      },
      {
        verb: 'use',
        target: 'bench',
        effects: [
          {
            type: 'say',
            text: 'You sit without a seating permit. Nothing happens. You feel like an outlaw. It is glorious.',
          },
        ],
      },
    ],
  },
];
