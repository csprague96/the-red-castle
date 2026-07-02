import type { DialogueTree } from '../../../engine/types';

export const dialogues: DialogueTree[] = [
  {
    id: 'dlgStork',
    npcName: 'The Benevolent Stork',
    start: 'hub',
    nodes: {
      hub: {
        choices: [
          {
            text: 'I need to get into the castle.',
            effects: [
              {
                type: 'say',
                speaker: 'The Benevolent Stork',
                text: '"Everyone does, eventually. The castle holds all the paperwork, and all paperwork longs for its return." He preens one feather into regulation position. "I am the only courier with castle airspace clearance. I deliver anything. ANYTHING — provided it is properly packaged, labeled, and certified. Benevolence has standards. That is what separates it from mere kindness."',
              },
            ],
            next: 'hub',
          },
          {
            text: 'Could you deliver... me?',
            effects: [
              {
                type: 'say',
                speaker: 'The Benevolent Stork',
                text: '"I have delivered heavier and I have delivered stranger. I once delivered a piano to a lighthouse, C.O.D." A long, kind look. "Yes, small deputy. But you must be a PARCEL. Crate. Air-holes — certified. Customs declaration. FRAGILE stamp. In the lawful order. The kiosk stocks everything; the regulations board explains everything; the regulations board also contradicts itself, so bring judgment."',
              },
              { type: 'setFlag', flag: 'storkBriefed' },
            ],
            next: 'hub',
          },
          {
            text: 'Why do you and the Bureaucrat have history?',
            once: true,
            effects: [
              {
                type: 'say',
                speaker: 'The Benevolent Stork',
                text: '"In 1994 he rejected a delivery of mine for improper labeling. It was a baby. THE LABEL WAS FINE." The feathers settle slowly. "We have been professionally cordial ever since. Storks forgive. Storks do not forget. Storks keep records."',
              },
            ],
            next: 'hub',
          },
          {
            text: 'The parcel is certified. Deliver me.',
            when: { flag: 'stampStep', is: 3 },
            effects: [
              {
                type: 'say',
                speaker: 'The Benevolent Stork',
                text: '"Sequence verified. Weight class: acceptable. Contents: gently used." He bows, formally, beautifully. "It is an honor to deliver you, Deputy Assistant. Please keep limbs inside the crate. The sky is full of regulations."',
              },
              { type: 'cutscene', cutscene: 'csStorkFlight' },
            ],
            next: 'end',
          },
          {
            text: 'Is that nest... filed?',
            once: true,
            effects: [
              {
                type: 'say',
                speaker: 'The Benevolent Stork',
                text: '"Alphabetically. By twig." He is not joking. Storks do not joke. Storks are witty, which is different, and takes longer.',
              },
            ],
            next: 'hub',
          },
          {
            text: 'Farewell, noble courier.',
            effects: [
              {
                type: 'say',
                speaker: 'The Benevolent Stork',
                text: '"Fly well, walker." It is both a blessing and, from a stork, gentle trash talk.',
              },
            ],
            next: 'end',
          },
        ],
      },
    },
  },

  {
    id: 'dlgLyudmila3',
    npcName: 'Lyudmila',
    start: 'hub',
    nodes: {
      hub: {
        choices: [
          {
            text: 'One person-sized crate, please.',
            when: { allOf: [{ not: { hasItem: 'crate' } }, { flag: 'crateReady', is: false }] },
            effects: [
              {
                type: 'say',
                speaker: 'Lyudmila',
                text: '"Flat-packed. Some assembly. All regret." The crate appears against the counter. "No refunds on splinters. Splinters are complimentary."',
              },
              { type: 'addItem', item: 'crate' },
            ],
            next: 'hub',
          },
          {
            text: 'I need a FRAGILE stamp.',
            when: { allOf: [{ not: { hasItem: 'fragileStamp' } }, { not: { flag: 'stampStep', is: 3 } }] },
            effects: [
              {
                type: 'say',
                speaker: 'Lyudmila',
                text: '"FRAGILE — emotionally and otherwise. Our best seller." She sets it down gently, which from Lyudmila is a eulogy. "It knows what it says. Handle accordingly."',
              },
              { type: 'addItem', item: 'fragileStamp' },
            ],
            next: 'hub',
          },
          {
            text: 'An air-holes permit, if you have one.',
            when: { allOf: [{ not: { hasItem: 'airHolesPermit' } }, { not: { flag: 'stampStep', is: 3 } }] },
            effects: [
              {
                type: 'say',
                speaker: 'Lyudmila',
                text: '"Twelve holes, recreational, certified." She stamps it herself, with terrifying rhythm. The Olympics official would weep. "Breathing is a privilege. Now it is also a document."',
              },
              { type: 'addItem', item: 'airHolesPermit' },
            ],
            next: 'hub',
          },
          {
            text: 'And a customs declaration.',
            when: { allOf: [{ not: { hasItem: 'customsDeclaration' } }, { not: { flag: 'stampStep', is: 3 } }] },
            effects: [
              {
                type: 'say',
                speaker: 'Lyudmila',
                text: '"Contents?" You open your mouth. "No. I will write it." She writes: ONE DEPUTY ASSISTANT, GENTLY USED. You start to object, review your life to date, and sign.',
              },
              { type: 'addItem', item: 'customsDeclaration' },
            ],
            next: 'hub',
          },
          {
            text: 'Do you follow me, or do I follow you?',
            once: true,
            effects: [
              {
                type: 'say',
                speaker: 'Lyudmila',
                text: '"The kiosk was here first. The kiosk is always here first." She restocks a shelf that was already stocked. "You are, at best, foot traffic."',
              },
            ],
            next: 'hub',
          },
          {
            text: 'Goodbye. See you at the next impossible place.',
            effects: [
              { type: 'say', text: 'She neither confirms nor denies. The kiosk hums with the quiet confidence of inevitability.' },
            ],
            next: 'end',
          },
        ],
      },
    },
  },
];
