import type { DialogueTree } from '../../../engine/types';

export const dialogues: DialogueTree[] = [
  {
    id: 'dlgBureaucrat',
    npcName: 'Supreme Bureaucrat',
    start: 'hub',
    nodes: {
      hub: {
        choices: [
          {
            text: 'Your castle is blocking the nation’s sunrise.',
            once: true,
            effects: [
              {
                type: 'say',
                speaker: 'Supreme Bureaucrat',
                text: '"The sunrise filed no complaint." He steeples his fingers. "The sun was offered a permit for alternative angles in 1987. It declined to respond. Silence is consent. Consult the sky’s file."',
              },
            ],
            next: 'hub',
          },
          {
            text: 'We’d like you to leave. There’s a raft. It’s yellow.',
            once: true,
            effects: [
              {
                type: 'say',
                speaker: 'Supreme Bureaucrat',
                text: '"Leave." He tastes the word like expired ink. "Denied. Relocation requires Form 000-A, which has not been correctly filed since—" a fond, terrible pause, "—ever. It has never been correctly filed. You may try. They all may try."',
              },
            ],
            next: 'hub',
          },
          {
            text: 'Why did you deny your own birth certificate?',
            once: true,
            effects: [
              {
                type: 'say',
                speaker: 'Supreme Bureaucrat',
                text: '"The font was SANS-SERIF." He waits for your horror. Finding insufficient horror, he continues: "A birth is a formal occasion. I re-issued the certificate myself. I was six. It remains my finest work."',
              },
            ],
            next: 'hub',
          },
          {
            text: 'Is that... a Silver Medal glinting in your eye?',
            when: { hasItem: 'silverMedal' },
            once: true,
            effects: [
              {
                type: 'say',
                speaker: 'Supreme Bureaucrat',
                text: '"A Paperwork Olympics Silver." His stamp hand trembles, once. "Perfect stapling. Perfect stamping. Perfect folds. I audited the \'88 games personally." A silence. "It is basically 5th place. But shinier. I shall pretend not to covet it. Note that I am pretending."',
              },
            ],
            next: 'hub',
          },
          {
            text: 'What do you DO up here all day?',
            once: true,
            effects: [
              {
                type: 'say',
                speaker: 'Supreme Bureaucrat',
                text: '"I maintain the system." He gestures at the tube, the tray, the stamp. "Every form in Grabovia arrives here. I read each one. I deny most. The system is not cruel. The system is CONSISTENT. Cruelty varies."',
              },
            ],
            next: 'hub',
          },
          {
            text: 'I’ll be back with paperwork.',
            effects: [
              {
                type: 'say',
                speaker: 'Supreme Bureaucrat',
                text: '"They always say that." He re-inks the stamp. "The good ones mean it."',
              },
            ],
            next: 'end',
          },
        ],
      },
    },
  },
];
