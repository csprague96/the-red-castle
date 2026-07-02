import type { DialogueTree } from '../../../engine/types';

const ALL_PERFECT = {
  allOf: [
    { flag: 'olyStaplePerfect' },
    { flag: 'olyStampPerfect' },
    { flag: 'olyFoldPerfect' },
  ],
};

export const dialogues: DialogueTree[] = [
  {
    id: 'dlgBorderClerk',
    npcName: 'Border Clerk',
    start: 'hub',
    nodes: {
      hub: {
        choices: [
          {
            text: 'I need Stamp Clearance Level Red.',
            effects: [
              {
                type: 'say',
                speaker: 'Border Clerk',
                text: '"Level Red is issued at this window, to persons at this window, who may not approach this window without Level Red." A smile of pure system. "The queue, however, is available. It is always available."',
              },
            ],
            next: 'hub',
          },
          {
            text: 'What is section 4 about, exactly?',
            once: true,
            effects: [
              {
                type: 'say',
                speaker: 'Border Clerk',
                text: '"Section 4 is a myth. There is no protocol failure regarding contradictory permits. Do not collect contradictory permits. Do not present them simultaneously. ESPECIALLY not all three." The clerk pales at a memory.',
              },
            ],
            next: 'hub',
          },
          {
            text: 'I present ALL my permits. Simultaneously.',
            when: {
              allOf: [
                { hasItem: 'permitBlue' },
                { hasItem: 'permitCrimson' },
                { hasItem: 'permitBeige' },
              ],
            },
            effects: [
              {
                type: 'say',
                text: 'You lay them down together: BLUE (you must queue), CRIMSON (you must not queue), BEIGE (you have no permits).',
              },
              {
                type: 'say',
                speaker: 'Border Clerk',
                text: '"You must queue. You may not queue. You have no perm—" The clerk’s left eye files for leave. "MUST. MAY NOT. HAVE NO—" A thin administrative whine rises. "REBOOTING. PLEASE HOLD. YOUR CONTRADICTION IS IMPORTANT TO US."',
              },
              {
                type: 'say',
                text: 'The clerk reboots. During the 40-second downtime, the Queue — sensing weakness — surges forward politely, carrying you to the window like driftwood of destiny. You are now FIRST IN LINE. Legally. Section 4 is a myth, and you are its hero.',
              },
              { type: 'removeItem', item: 'permitBlue' },
              { type: 'removeItem', item: 'permitCrimson' },
              { type: 'removeItem', item: 'permitBeige' },
              { type: 'setFlag', flag: 'queueSkipped' },
              {
                type: 'say',
                speaker: 'Border Clerk',
                text: '"...restored. Ah. First in line. How did— no. NO. I do not want to know. Level Red requires one final formality: manifest verification. Your cargo declaration. Memorize it EXACTLY. Last month a typo sent 400 rafts to the wrong hemisphere. The penguins were unhelpful."',
              },
              {
                type: 'minigame',
                minigame: 'memoryTyping',
                config: {
                  code: '24 X RAFT, POOL, YELLOW, INFLATABLE (CIVILIAN)',
                  showMs: 6000,
                  title: 'MANIFEST VERIFICATION',
                  instructions:
                    'Reproduce the shipping manifest line EXACTLY. A typo re-routes the raft shipment — and you — considerably.',
                },
                onSuccess: [
                  {
                    type: 'say',
                    speaker: 'Border Clerk',
                    text: '"Manifest verified. Rafts en route to the correct ocean." A red stamp descends with ceremony. "STAMP CLEARANCE LEVEL RED. Approach the castle. May God and the filing system have mercy."',
                  },
                  { type: 'addItem', item: 'stampClearanceRed' },
                  { type: 'advanceChapter' },
                ],
                onFailure: [{ type: 'death', death: 'queue12h' }],
              },
            ],
            next: 'end',
          },
          {
            text: 'Nice window.',
            once: true,
            effects: [
              {
                type: 'say',
                speaker: 'Border Clerk',
                text: '"Thank you. It is bulletproof, complaint-proof, and — since the incident — soup-proof."',
              },
            ],
            next: 'hub',
          },
          {
            text: 'I will return with paperwork.',
            effects: [
              {
                type: 'say',
                speaker: 'Border Clerk',
                text: '"They always do," the clerk says, to no one, to everyone, to the queue eternal.',
              },
            ],
            next: 'end',
          },
        ],
      },
    },
  },

  {
    id: 'dlgLyudmila2',
    npcName: 'Lyudmila',
    start: 'hub',
    nodes: {
      hub: {
        choices: [
          {
            text: 'One crimson permit, please.',
            when: { allOf: [{ not: { hasItem: 'permitCrimson' } }, { flag: 'queueSkipped', is: false }] },
            effects: [
              {
                type: 'say',
                speaker: 'Lyudmila',
                text: '"Permit 9-Crimson. Novelty item. Legally binding." She does not blink. Boris would approve. "Price: one sincere compliment. I do not make the rules. I am the rules."',
              },
            ],
            next: 'compliment',
          },
          {
            text: 'How do you have a branch here?',
            once: true,
            effects: [
              {
                type: 'say',
                speaker: 'Lyudmila',
                text: '"Wherever there is a queue, there is a kiosk. This is not economics. It is physics."',
              },
            ],
            next: 'hub',
          },
          {
            text: 'Any tips for the Paperwork Olympics?',
            once: true,
            effects: [
              {
                type: 'say',
                speaker: 'Lyudmila',
                text: '"The stapler jams if you rush the red light. The stamp wants rhythm, not force. The folds are ▲◀▼▶▲▶ — " she stops. "I have said too much. Buy a postcard."',
              },
            ],
            next: 'hub',
          },
          {
            text: 'Goodbye, Lyudmila. Again.',
            effects: [
              { type: 'say', text: 'She is already looking at the next customer. There is no next customer. There is always a next customer.' },
            ],
            next: 'end',
          },
        ],
      },
      compliment: {
        npcLine: '"I am waiting. Sincerity is measured by instruments."',
        choices: [
          {
            text: 'Your kiosk empire is the only institution here that actually works.',
            effects: [
              {
                type: 'say',
                speaker: 'Lyudmila',
                text: 'A pause. Somewhere, an instrument confirms sincerity. "...Acceptable." The crimson permit appears on the counter, along with — unprompted — a complimentary pickle. You are now friends. This will never be spoken of.',
              },
              { type: 'addItem', item: 'permitCrimson' },
            ],
            next: 'hub',
          },
          {
            text: 'You have very... regulation eyes?',
            effects: [
              {
                type: 'say',
                speaker: 'Lyudmila',
                text: '"Insincere. The instruments are embarrassed for you." She files your attempt under R, for Rejected, subheading: Rightly.',
              },
            ],
            next: 'compliment',
          },
          {
            text: 'This gift shop smells like victory and laminate.',
            effects: [
              {
                type: 'say',
                speaker: 'Lyudmila',
                text: '"Flattery of the SHOP is not flattery of the PROPRIETOR. Read the sign." There is no sign. There has never been a sign.',
              },
            ],
            next: 'compliment',
          },
          {
            text: '(Retreat to gather sincerity.)',
            effects: [{ type: 'say', text: 'You withdraw. Sincerity, like all Grabovian resources, must be mined.' }],
            next: 'hub',
          },
        ],
      },
    },
  },

  {
    id: 'dlgOlympics',
    npcName: 'Olympics Official',
    start: 'hub',
    nodes: {
      hub: {
        choices: [
          {
            text: 'Enter: SPEED-STAPLING.',
            effects: [
              { type: 'setFlag', flag: 'olyTriedStaple' },
              {
                type: 'say',
                speaker: 'Olympics Official',
                text: '"Event one! Twenty staples! Zero jams! The stapler is a colleague, not a weapon! BEGIN!"',
              },
              {
                type: 'minigame',
                minigame: 'speedStapling',
                onSuccess: [
                  { type: 'setFlag', flag: 'olyStaplePerfect' },
                  {
                    type: 'say',
                    speaker: 'Olympics Official',
                    text: '"FLAWLESS! Twenty staples, zero jams! The stapler weeps with pride! It is against regulations for me to also weep, and yet!"',
                  },
                ],
                onFailure: [
                  {
                    type: 'say',
                    speaker: 'Olympics Official',
                    text: [
                      '"A jam. Or a shortfall. The pigeons saw everything." The judging pigeons make a note. "You may re-enter. The Olympics forgive. The pigeons merely remember."',
                      '"Again the stapler defeats you. It happens to the best. It happened to ME. Why do you think I hold a whistle now."',
                    ],
                  },
                ],
              },
            ],
            next: 'hub',
          },
          {
            text: 'Enter: SYNCHRONIZED RUBBER-STAMPING.',
            effects: [
              { type: 'setFlag', flag: 'olyTriedStamp' },
              {
                type: 'say',
                speaker: 'Olympics Official',
                text: '"Event two! Eight stamps, eight bullseyes! The stamp is an extension of the SOUL! BEGIN!"',
              },
              {
                type: 'minigame',
                minigame: 'stampRhythm',
                onSuccess: [
                  { type: 'setFlag', flag: 'olyStampPerfect' },
                  {
                    type: 'say',
                    speaker: 'Olympics Official',
                    text: '"EIGHT PERFECT STAMPS! The ink itself applauds! I have not seen such stamping since the legend of \'88, and she stamped with her eyes CLOSED!"',
                  },
                ],
                onFailure: [
                  {
                    type: 'say',
                    speaker: 'Olympics Official',
                    text: '"Smudged. The judges are heartbroken but fair. Rhythm, competitor! The stamp wants RHYTHM! Re-entry is permitted and, frankly, encouraged."',
                  },
                ],
              },
            ],
            next: 'hub',
          },
          {
            text: 'Enter: FREESTYLE FORM-FOLDING.',
            effects: [
              { type: 'setFlag', flag: 'olyTriedFold' },
              {
                type: 'say',
                speaker: 'Olympics Official',
                text: '"Event three! The official sequence, from memory! One wrong crease and the form becomes a swan — and swans, competitor, are OUT OF SCOPE! BEGIN!"',
              },
              {
                type: 'minigame',
                minigame: 'formFolding',
                onSuccess: [
                  { type: 'setFlag', flag: 'olyFoldPerfect' },
                  {
                    type: 'say',
                    speaker: 'Olympics Official',
                    text: '"PERFECT CREASES! The form has achieved its final and most bureaucratic shape: a smaller form! MAGNIFICENT!"',
                  },
                ],
                onFailure: [
                  {
                    type: 'say',
                    speaker: 'Olympics Official',
                    text: '"A swan. You have made a swan." The official holds it up. It is, honestly, a pretty good swan. "OUT OF SCOPE. Re-entry permitted."',
                  },
                ],
              },
            ],
            next: 'hub',
          },
          {
            text: 'I claim my prize.',
            when: { allOf: [ALL_PERFECT, { flag: 'medalClaimed', is: false }] },
            effects: [
              {
                type: 'say',
                speaker: 'Olympics Official',
                text: '"Three events. Three PERFECT performances." The whistle falls from trembling lips. "In the entire history of the Paperwork Olympics, this has been achieved four times. You are the fifth. Which means—" The official opens the case.',
              },
              { type: 'achievement', achievement: 'silverMedal' },
              { type: 'addItem', item: 'silverMedal' },
              { type: 'setFlag', flag: 'medalClaimed' },
              {
                type: 'say',
                text: 'The Silver Medal is placed around your neck with full honors. The judging pigeons perform a flyover. Lyudmila almost smiles; the instruments confirm it was close.',
              },
            ],
            next: 'hub',
          },
          {
            text: 'I accept a participation certificate.',
            when: {
              allOf: [
                { flag: 'olyTriedStaple' },
                { flag: 'olyTriedStamp' },
                { flag: 'olyTriedFold' },
                { flag: 'medalClaimed', is: false },
                { flag: 'participationClaimed', is: false },
                { not: ALL_PERFECT },
              ],
            },
            effects: [
              { type: 'achievement', achievement: 'participation' },
              { type: 'addItem', item: 'participationCert' },
              { type: 'setFlag', flag: 'participationClaimed' },
              {
                type: 'say',
                speaker: 'Olympics Official',
                text: '"You participated." The photocopier produces your certificate, slightly diagonal. "Should you ever achieve perfection in all three events, the Silver awaits. It is basically 5th place. But shinier. Shininess, competitor, is not nothing."',
              },
            ],
            next: 'hub',
          },
          {
            text: 'What is the Silver Medal, exactly?',
            once: true,
            effects: [
              {
                type: 'say',
                speaker: 'Olympics Official',
                text: '"Gold was reserved by the Ministry in 1974 — for whom, we may not ask. Bronze was stolen — by whom, we know EXACTLY, but he is a minister now. That leaves Silver. Basically 5th place, but shinier. It is the most honest object in Grabovia."',
              },
            ],
            next: 'hub',
          },
          {
            text: 'Farewell, keeper of the games.',
            effects: [
              {
                type: 'say',
                speaker: 'Olympics Official',
                text: '"Train hard! Fold true! The stapler dreams of you — try to be worthy of its dreams!"',
              },
            ],
            next: 'end',
          },
        ],
      },
    },
  },
];
