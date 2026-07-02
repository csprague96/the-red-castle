import type { DialogueTree } from '../../../engine/types';

export const dialogues: DialogueTree[] = [
  {
    id: 'dlgBoris',
    npcName: 'Boris',
    start: 'hub',
    nodes: {
      hub: {
        choices: [
          {
            text: 'I need muscle. A castle requires removing.',
            when: { flag: 'borisRecruited', is: false },
            effects: [
              {
                type: 'say',
                speaker: 'Boris',
                text: '"The Red Castle." He whispers it like a curse he respects. "I have opinions about that castle. All of them are push-shaped. But I follow only those who defeat me in a staring contest. It is my single rule. I have laminated it."',
              },
            ],
            next: 'hub',
          },
          {
            text: 'I challenge you to a staring contest.',
            when: { flag: 'borisRecruited', is: false },
            effects: [
              {
                type: 'say',
                speaker: 'Boris',
                text: '"Bold. Doomed. Beautiful." He pulls up two chairs. Losya covers his eyes with one hoof.',
              },
              {
                type: 'minigame',
                minigame: 'staringContest',
                onSuccess: [],
                onFailure: [
                  { type: 'setFlag', flag: 'borisStared' },
                  { type: 'death', death: 'staredAtBoris' },
                ],
              },
            ],
            next: 'end',
          },
          {
            text: 'Your moose seems... reasonable.',
            once: true,
            effects: [
              {
                type: 'say',
                speaker: 'Boris',
                text: '"Losya is the brains. I am the intensity. Together we are a complete government." A pause. "He blinks, you know. Freely. Like it costs nothing. I could never."',
              },
            ],
            next: 'hub',
          },
          {
            text: 'Is that a Silver Medal question I see in your eyes?',
            when: { hasItem: 'silverMedal' },
            once: true,
            effects: [
              {
                type: 'say',
                speaker: 'Boris',
                text: '"A Silver Medal." His whisper drops an octave, into pure reverence. "Basically fifth place. But shinier. The most honest award this country gives." He salutes. It lasts forty seconds.',
              },
            ],
            next: 'hub',
          },
          {
            text: 'Why do you whisper?',
            once: true,
            effects: [
              {
                type: 'say',
                speaker: 'Boris',
                text: '"Volume is for people who are not sure they will be listened to." The kettle whispers in agreement.',
              },
            ],
            next: 'hub',
          },
          {
            text: 'We should get to the platform.',
            when: { flag: 'borisRecruited' },
            effects: [
              {
                type: 'say',
                speaker: 'Boris',
                text: '"Yes. Losya travels only by train. He has a railcard. It has his photo. The photographer needed three sessions and a ladder."',
              },
            ],
            next: 'end',
          },
          {
            text: 'Goodbye, Boris.',
            effects: [
              {
                type: 'say',
                speaker: 'Boris',
                text: '"Go. Doors watch the departed." You decide not to ask.',
              },
            ],
            next: 'end',
          },
        ],
      },
    },
  },

  {
    id: 'dlgLosya',
    npcName: 'Losya',
    start: 'hub',
    nodes: {
      hub: {
        choices: [
          {
            text: 'I challenge YOU to a staring contest.',
            when: { allOf: [{ flag: 'borisStared' }, { flag: 'borisRecruited', is: false }] },
            effects: [
              {
                type: 'say',
                text: 'Losya regards you for a long moment. Then he blinks — immediately, luxuriously, with both eyes — because this whole thing is childish and someone here has to be the adult.',
              },
              {
                type: 'say',
                speaker: 'Boris',
                text: '"...Defeated. My champion, bested. By proxy. The DEEPEST kind of defeat." He kneels. "My intensity is yours. The moose comes too. Obviously. He holds the tickets money."',
              },
              { type: 'setFlag', flag: 'borisRecruited' },
              {
                type: 'say',
                text: 'BORIS THE INTENSE and LOSYA THE MOOSE have joined your quest. Your party now has a combined blink rate of nearly normal.',
              },
            ],
            next: 'end',
          },
          {
            text: 'How do I beat Boris at staring?',
            when: { flag: 'borisRecruited', is: false },
            effects: [
              {
                type: 'say',
                speaker: 'Losya',
                text: '"Grunt." [translated: "You do not. Nobody beats Boris. But his rule says defeat HIM — it does not say the contest must be WITH him. Read the lamination. Think, small deputy. Who here blinks freely, and is above such games?"]',
              },
            ],
            next: 'hub',
          },
          {
            text: 'What do you think of the plan?',
            once: true,
            effects: [
              {
                type: 'say',
                speaker: 'Losya',
                text: '"Grunt." [translated: "This plan has a flaw and I will point at it with my antlers when we arrive at it. Until then, it is a good plan. The raft is a nice touch. Humane. Yellow."]',
              },
            ],
            next: 'hub',
          },
          {
            text: 'Nice salt lick.',
            once: true,
            effects: [
              {
                type: 'say',
                speaker: 'Losya',
                text: '"Grunt." [translated: "Thank you. Do not touch it. This is not a threat. It is a weather forecast."]',
              },
            ],
            next: 'hub',
          },
          {
            text: 'Goodbye, Losya.',
            effects: [
              {
                type: 'say',
                speaker: 'Losya',
                text: '"Grunt." [translated: "Go well. Look down for rakes. Look up for aid packages. The middle is usually fine."]',
              },
            ],
            next: 'end',
          },
        ],
      },
    },
  },

  {
    id: 'dlgTicketMachine',
    npcName: 'TICKET-O-MAT 3000',
    start: 'riddle',
    nodes: {
      riddle: {
        npcLine:
          '"BEHOLD: THREE TRAVEL DOCUMENTS. ONE IS GENUINE. CHOOSE. — DOCUMENT A: square stamp, blue ink, reads GRABOVLA. DOCUMENT B: round stamp, blue ink, reads GRABOVIA. DOCUMENT C: round stamp, red ink, reads GRABOVIA."',
        choices: [
          {
            text: 'Document A.',
            effects: [
              {
                type: 'say',
                speaker: 'TICKET-O-MAT 3000',
                text: '"INCORRECT. SQUARE STAMP. ALSO: GRABOVLA. THE FORGER’S ONLY WEAKNESS IS SPELLING, AND YET." The machine prints a re-education voucher.',
              },
              { type: 'death', death: 'queue12h' },
            ],
            next: 'end',
          },
          {
            text: 'Document B.',
            effects: [
              {
                type: 'say',
                speaker: 'TICKET-O-MAT 3000',
                text: '"CORRECT. ROUND STAMP. BLUE INK. NATION SPELLED WITH APPROPRIATE CONFIDENCE." Three tickets emerge, still warm, like fresh bread that controls your future.',
              },
              { type: 'addItem', item: 'trainTickets' },
              {
                type: 'say',
                text: 'Boris studies the tickets, then you. "You read my certificate," he whispers. "I am moved."',
              },
            ],
            next: 'end',
          },
          {
            text: 'Document C.',
            effects: [
              {
                type: 'say',
                speaker: 'TICKET-O-MAT 3000',
                text: '"INCORRECT. RED INK. ROUND STAMPS ARE BLUE. THIS IS STAMP LAW. STAMP LAW IS OLDER THAN REGULAR LAW."',
              },
              { type: 'death', death: 'queue12h' },
            ],
            next: 'end',
          },
          {
            text: '(Walk away and consult the cabin literature.)',
            effects: [
              {
                type: 'say',
                text: 'The machine hums smugly as you retreat. Somewhere in the cabin, a framed certificate contains everything you need. Boris frames only the essentials.',
              },
            ],
            next: 'end',
          },
        ],
      },
    },
  },
];
