import type { DialogueTree } from '../../../engine/types';

// Pattern note: trees are single-hub. NPC answers live in choice `effects`
// as say-with-speaker, so `once` bookkeeping stays per-choice and greetings
// are handled by the room's talkTo interaction (which can cycle).

export const dialogues: DialogueTree[] = [
  {
    id: 'dlgHaha',
    npcName: 'President Haha',
    start: 'hub',
    nodes: {
      hub: {
        choices: [
          {
            text: 'Why are you telling ME this?',
            once: true,
            effects: [
              {
                type: 'say',
                speaker: 'President Haha',
                text: 'Because you were volunteered! Unanimously. You abstained — which here counts double. Congratulations, Deputy Assistant: you are the tip of the spear, if the spear were mostly paperwork.',
              },
              { type: 'setFlag', flag: 'volunteered' },
              {
                type: 'say',
                text: 'You feel a quest settle onto your shoulders like state-issued snow.',
              },
            ],
            next: 'hub',
          },
          {
            text: "What exactly is the plan?",
            effects: [
              {
                type: 'say',
                speaker: 'President Haha',
                text: 'Simple! We remove the Supreme Bureaucrat from his castle — humanely! — and place him safely on a yellow inflatable pool raft, pointed at the Arctic. He gets an umbrella drink and a complaint form. We are not monsters. We are barely a government.',
              },
            ],
            next: 'hub',
          },
          {
            text: 'Is this legal?',
            once: true,
            effects: [
              {
                type: 'say',
                speaker: 'President Haha',
                text: 'I ran it past the Ministry of Justice. They laughed for eleven minutes and stamped it. In this country, that is a binding yes.',
              },
            ],
            next: 'hub',
          },
          {
            text: 'Where do I even start?',
            when: { flag: 'volunteered' },
            effects: [
              {
                type: 'say',
                speaker: 'President Haha',
                text: 'The Office of Preliminary Permissions, right there. You will need a Quest Permit — this is still Grabovia, we do not simply HAVE adventures. Tell them I sent you. Actually, do not. My rating goes up when I am doubted.',
              },
            ],
            next: 'hub',
          },
          {
            text: 'Will you be joining the quest, Mr. President?',
            once: true,
            effects: [
              {
                type: 'say',
                speaker: 'President Haha',
                text: 'In spirit! Also on television. I have a show at eight. But know this: every step you take, I will be describing to a live studio audience. That is either support or surveillance. In Grabovia, why not both?',
              },
            ],
            next: 'hub',
          },
          {
            text: 'Goodbye, Mr. President.',
            effects: [
              {
                type: 'say',
                speaker: 'President Haha',
                text: 'Go! Be brave! Be punctual! The second one matters more here.',
              },
            ],
            next: 'end',
          },
        ],
      },
    },
  },

  {
    id: 'dlgLyudmila',
    npcName: 'Lyudmila',
    start: 'hub',
    nodes: {
      hub: {
        choices: [
          {
            text: 'One complaint form, please.',
            when: {
              allOf: [
                { flag: 'volunteered' },
                { not: { hasItem: 'complaintForm' } },
                { not: { hasItem: 'filledComplaint' } },
                { flag: 'complaintFiled', is: false },
              ],
            },
            effects: [
              {
                type: 'say',
                speaker: 'Lyudmila',
                text: '"Form K-40." It appears on the counter before you finish the sentence. "No refunds. No exchanges. No feelings."',
              },
              { type: 'addItem', item: 'complaintForm' },
            ],
            next: 'hub',
          },
          {
            text: 'What do you sell here?',
            once: true,
            effects: [
              {
                type: 'say',
                speaker: 'Lyudmila',
                text: '"Everything." A pause. "Officially, nothing. The difference is called inventory tax."',
              },
            ],
            next: 'hub',
          },
          {
            text: 'Got anything for a pigeon?',
            when: { not: { hasItem: 'sunflowerSeeds' } },
            effects: [
              {
                type: 'say',
                speaker: 'Lyudmila',
                text: '"Victory seeds. On the house." Her eyes narrow to regulation width. "Gulya remembers who feeds her. So feed her."',
              },
              { type: 'addItem', item: 'sunflowerSeeds' },
            ],
            next: 'hub',
          },
          {
            text: 'Lovely weather today.',
            once: true,
            effects: [
              {
                type: 'say',
                speaker: 'Lyudmila',
                text: '"The weather has not been lovely since 1996. You were not here for it. It was Tuesday."',
              },
            ],
            next: 'hub',
          },
          {
            text: 'Goodbye, Lyudmila.',
            effects: [
              {
                type: 'say',
                text: 'Lyudmila does not say goodbye. Lyudmila was never really here. The kiosk, however, remains.',
              },
            ],
            next: 'end',
          },
        ],
      },
    },
  },

  {
    id: 'dlgClerk',
    npcName: 'Clerk',
    start: 'hub',
    nodes: {
      hub: {
        choices: [
          {
            text: 'I need a Quest Permit.',
            effects: [
              {
                type: 'if',
                when: { hasItem: 'filledComplaint' },
                then: [
                  {
                    type: 'say',
                    speaker: 'Clerk',
                    text: '"Then you will require a formally documented grievance — ah. I see you are HOLDING one. Well. Hand it over, then. Physically. The counter exists for a reason."',
                  },
                ],
                else: [
                  {
                    type: 'say',
                    speaker: 'Clerk',
                    text: '"Quest Permits require a formally documented grievance. Any grievance. This is Grabovia — they grow wild in the square. Try not to trip over one."',
                  },
                ],
              },
            ],
            next: 'hub',
          },
          {
            text: 'The President sent me.',
            once: true,
            effects: [
              {
                type: 'say',
                speaker: 'Clerk',
                text: '"The President sends everyone. Last week he sent a horse. The horse had better paperwork than you currently do."',
              },
            ],
            next: 'hub',
          },
          {
            text: 'What does the pneumatic tube do?',
            once: true,
            effects: [
              {
                type: 'say',
                speaker: 'Clerk',
                text: '"It goes to the Castle. Everything goes to the Castle. Where do you think the paperwork is KEPT?" The clerk shudders in a filing sort of way.',
              },
            ],
            next: 'hub',
          },
          {
            text: 'Goodbye.',
            effects: [
              {
                type: 'say',
                speaker: 'Clerk',
                text: '"Take a number for next time." The room is still empty. You take a number.',
              },
            ],
            next: 'end',
          },
        ],
      },
    },
  },
];
