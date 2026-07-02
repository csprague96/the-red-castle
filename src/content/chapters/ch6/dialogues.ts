import type { DialogueTree } from '../../../engine/types';

export const dialogues: DialogueTree[] = [
  {
    id: 'dlgBureaucratPier',
    npcName: 'Supreme Bureaucrat',
    start: 'hub',
    nodes: {
      hub: {
        choices: [
          {
            text: 'How are you feeling about all this?',
            once: true,
            effects: [
              {
                type: 'say',
                speaker: 'Supreme Bureaucrat',
                text: '"I have been outside for three days." He watches the sun with suspicion and something dangerously near affection. "The sky is enormous and ENTIRELY unfiled. Someone should do something. Someone," a slow smile, "with a great deal of time, and a raft."',
              },
            ],
            next: 'hub',
          },
          {
            text: 'The raft comes with an umbrella drink.',
            once: true,
            effects: [
              {
                type: 'say',
                speaker: 'Supreme Bureaucrat',
                text: '"So I have been informed. Chilled. Garnish: regulation." He nods once. "You people did the paperwork on a BEVERAGE. I have never felt so respected in my life."',
              },
            ],
            next: 'hub',
          },
          {
            text: 'Any regrets?',
            once: true,
            effects: [
              {
                type: 'say',
                speaker: 'Supreme Bureaucrat',
                text: '"One." The stamp hand flexes. "In 31 years, nobody ever filed Form 000-A correctly. Until you. Denying it was the finest moment of my career." A pause. "The castle falling immediately afterward was, I am told, unrelated. The paperwork says so. The paperwork is always right."',
              },
            ],
            next: 'hub',
          },
          {
            text: 'What will you do out there?',
            once: true,
            effects: [
              {
                type: 'say',
                speaker: 'Supreme Bureaucrat',
                text: '"The horizon is disorganized. The waves arrive UNNUMBERED. The Arctic has never once submitted a weather report." His eyes gleam with terrible purpose. "I will be very busy, deputy. And very, very happy."',
              },
            ],
            next: 'hub',
          },
          {
            text: 'I’ll go see about that certificate.',
            effects: [
              {
                type: 'say',
                speaker: 'Supreme Bureaucrat',
                text: '"Do. The Board is three walruses. They are rigorous. I certified them myself, by post."',
              },
            ],
            next: 'end',
          },
        ],
      },
    },
  },
];
