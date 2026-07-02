import type { Room } from '../../../engine/types';
import { ART_PIER } from './art';

const QUIZ_QUESTIONS = [
  {
    q: 'BOARD QUESTION 1: A rake lies teeth-up in your path. The lawful response is:',
    options: [
      'Step over it (ILLEGAL since 1987)',
      'Step on it (TRADITION)',
      'File Form R-1 and wait',
      'Negotiate',
    ],
    answer: 1,
    wrong: 'The Board reminds you that stepping OVER a rake has been illegal since 1987. Think of your heritage.',
  },
  {
    q: 'BOARD QUESTION 2: Genuine Grabovian rail stamps are:',
    options: ['Square and red', 'Round and blue', 'Emotional', 'Thursday-shaped'],
    answer: 1,
    wrong: 'The Board consults Boris’s framed certificate and sighs at you fondly.',
  },
  {
    q: 'BOARD QUESTION 3: The lawful parcel labeling sequence is:',
    options: [
      'FRAGILE first (per Regulation 4)',
      'Alphabetical',
      'Air-holes, customs, FRAGILE (lower regulation prevails)',
      'Whichever, honestly',
    ],
    answer: 2,
    wrong: 'The Board notes that Regulation 4 is a lie, and that it always comes to this.',
  },
  {
    q: 'BOARD QUESTION 4: A Silver Medal is:',
    options: [
      'Second place',
      'A myth, like the bronze',
      'Basically 5th place, but shinier',
      'Heavy',
    ],
    answer: 2,
    wrong: 'The Board looks pointedly at the medal display history. Shinier. BASICALLY 5th. Come now.',
  },
  {
    q: 'BOARD QUESTION 5: Complaints are best filed:',
    options: ['Verbally, into the sea', 'Never', 'In triplicate, with real feeling', 'Under M'],
    answer: 2,
    wrong: 'The Board recalls a certain rake complaint, filled with real feeling, that toppled a castle. Feeling, deputy. FEELING.',
  },
];

export const rooms: Room[] = [
  {
    id: 'arcticPier',
    chapter: 6,
    name: 'The Arctic Pier',
    isCheckpoint: true,
    art: ART_PIER,
    description:
      'Dawn — an actual dawn, the new national kind — gilds the Arctic Sea. At the end of the pier waits the ' +
      '{raft|yellow inflatable pool raft}, currently flat as diplomacy. {bureaucrat6|The Supreme Bureaucrat} stands ' +
      'blinking in unfiled sunlight. {boris6|Boris} guards the mooring rope with his whole personality, ' +
      '{losya6|Losya} contemplates the {sea|sea}, and overhead {stork6|the Stork} circles with cargo. ' +
      'A {rake5|frozen rake} maintains tradition even here.',
    hotspots: [
      { id: 'raft', name: 'yellow raft' },
      { id: 'bureaucrat6', name: 'Supreme Bureaucrat' },
      { id: 'boris6', name: 'Boris' },
      { id: 'losya6', name: 'Losya' },
      { id: 'stork6', name: 'the Stork' },
      {
        id: 'sea',
        name: 'Arctic Sea',
        lookAt:
          'Flat, endless, certified cold. Somewhere out there lies International Water, which answers to no ministry. He will like it there.',
      },
      {
        id: 'rake5',
        name: 'frozen rake',
        lookAt:
          'A rake, frozen into the pier at the regulation angle. Even at the edge of the world: tradition.',
      },
    ],
    onEnter: [
      {
        id: 'pier-first',
        once: true,
        effects: [
          {
            type: 'say',
            text: 'The pier creaks its welcome. The Supreme Bureaucrat holds his complaint form like a passport to a country he has not decided to like yet.',
          },
        ],
      },
    ],
    interactions: [
      {
        verb: ['use', 'push', 'pickUp'],
        target: 'rake5',
        effects: [{ type: 'death', death: 'rake' }],
      },
      {
        verb: 'talkTo',
        target: 'bureaucrat6',
        effects: [
          {
            type: 'say',
            speaker: 'Supreme Bureaucrat',
            text: [
              '"I will board your raft." A pause of state importance. "WHEN it is certified seaworthy. I have been relocated humanely; I will not be drowned informally. Produce the certificate, deputy. Impress me one final time."',
              '"The certificate, deputy. The sea and I are both waiting, and only one of us is patient."',
            ],
          },
          { type: 'dialogue', dialogue: 'dlgBureaucratPier' },
        ],
      },
      {
        verb: 'lookAt',
        target: 'bureaucrat6',
        effects: [
          {
            type: 'say',
            text: 'Sunlight suits him horribly, which is to say: he is starting to like it, and hates that. He has already filed a complaint about the beauty. It was denied. By him. It gave him something to do.',
          },
        ],
      },
      {
        verb: 'lookAt',
        target: 'raft',
        effects: [
          {
            type: 'if',
            when: { flag: 'raftInflated' },
            then: [
              {
                type: 'say',
                text: 'The raft, inflated to regulation pressure, gleams yellow against the grey sea like a stamp of approval on the horizon.',
              },
            ],
            else: [
              {
                type: 'say',
                text: 'One (1) RAFT, POOL, YELLOW, INFLATABLE (CIVILIAN) — from the very shipment your flawless manifest saved. Currently uninflated. It awaits a mighty breath.',
              },
            ],
          },
        ],
      },
      {
        verb: 'use',
        target: 'raft',
        when: { flag: 'raftInflated', is: false },
        effects: [
          {
            type: 'say',
            text: 'You blow into the valve until the horizon tilts. The raft acquires the shape of a disappointed pancake. This is a job for larger lungs.',
          },
        ],
      },
      {
        verb: 'talkTo',
        target: 'losya6',
        when: { flag: 'raftInflated', is: false },
        effects: [
          {
            type: 'say',
            speaker: 'Losya',
            text: '"Grunt." [translated: "Stand back. Mind the antlers. This is a licensed maneuver."]',
          },
          {
            type: 'say',
            text: 'Losya inhales the morning, closes his eyes, and inflates the raft in ONE BREATH — through the antlers, somehow. Do not ask. The paperwork checks out; you filed it yourself.',
          },
          { type: 'setFlag', flag: 'raftInflated' },
        ],
      },
      {
        verb: 'talkTo',
        target: 'losya6',
        effects: [
          {
            type: 'say',
            speaker: 'Losya',
            text: '"Grunt." [translated: "The flaw I promised to point out with my antlers never arrived. First plan in national history. Frame it."]',
          },
        ],
      },
      {
        verb: 'talkTo',
        target: 'boris6',
        effects: [
          {
            type: 'say',
            speaker: 'Boris',
            text: [
              '"I have prepared a farewell whisper." He clears his throat, quietly. "It is two words. I have rehearsed for a week."',
              '"Bon voyage," Boris practice-whispers at the sea. The sea, respectfully, does not blink.',
            ],
          },
        ],
      },
      {
        verb: 'talkTo',
        target: 'stork6',
        effects: [
          {
            type: 'say',
            speaker: 'The Benevolent Stork',
            text: '"One (1) umbrella drink, chilled, garnish regulation." He banks overhead. "Deliverable upon departure. Some deliveries are an honor. This is one. The piano was not."',
          },
        ],
      },
      // --- The final certification ---
      {
        id: 'summon-board',
        verb: 'use',
        target: 'raft',
        when: { allOf: [{ flag: 'raftInflated' }, { not: { hasItem: 'seaworthyCert' } }] },
        effects: [
          {
            type: 'say',
            text: 'You request seaworthiness certification. Three walruses surface beside the pier, wearing tiny spectacles: the SEAWORTHINESS CERTIFICATION BOARD. One of them squints at you as though you once arrived misaddressed. Best not to dwell.',
          },
          {
            type: 'minigame',
            minigame: 'finalQuiz',
            config: { questions: QUIZ_QUESTIONS },
            onSuccess: [
              {
                type: 'say',
                text: 'The walruses confer in slow, devastating nods. A certificate is produced from somewhere improbable and stamped with a flipper: SEAWORTHY, CLASS "OPTIMISTIC."',
              },
              { type: 'addItem', item: 'seaworthyCert' },
            ],
            onFailure: [
              { type: 'say', text: 'The Board adjourns for herring. Reconvene at your convenience.' },
            ],
          },
        ],
      },
      {
        id: 'final-boarding',
        verb: 'give',
        target: 'seaworthyCert',
        with: 'bureaucrat6',
        effects: [
          {
            type: 'say',
            speaker: 'Supreme Bureaucrat',
            text: '"Certificate of Seaworthiness. Class: Optimistic." He examines every fiber. He finds nothing to deny. The disappointment and delight arrive together, an emotion with no form number. "Very well, deputy. The paperwork is in order. It has been an honor to be defeated procedurally."',
          },
          { type: 'removeItem', item: 'seaworthyCert' },
          { type: 'cutscene', cutscene: 'csEnding' },
        ],
      },
      {
        verb: 'push',
        target: 'bureaucrat6',
        effects: [
          {
            type: 'say',
            text: 'Absolutely not. This is a HUMANE relocation. There is a checklist, and "shoving" appears nowhere on it. Losya gives you a look. You apologize to everyone, including the sea.',
          },
        ],
      },
    ],
  },
];
