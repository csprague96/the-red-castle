import type { Item } from '../engine/types';

// Global item catalog. Items travel across chapters; interactions here are
// item-level defaults that work in ANY room (room interactions beat them).

export const ITEMS: Item[] = [
  // --- Chapter 1 ---
  {
    id: 'complaintForm',
    name: 'blank complaint form',
    icon: '▤',
    lookAt: [
      'Form K-40: "Complaint (General Purpose)." The national pastime, in triplicate.',
      'Still blank. It hums with potential energy.',
    ],
    interactions: [
      {
        verb: 'use',
        target: 'complaintForm',
        with: '*',
        effects: [
          {
            type: 'say',
            text: [
              'You hold the complaint form up to it, threateningly. It is unmoved. For now.',
              'You wave the form again. Somewhere, a clerk shivers and does not know why.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'filledComplaint',
    name: 'filled complaint form',
    icon: '▥',
    lookAt:
      'Form K-40, completed. Grievance: "WHACK." Supporting evidence: forehead. It radiates bureaucratic legitimacy.',
  },
  {
    id: 'questPermit',
    name: 'Quest Permit',
    icon: '◈',
    lookAt:
      'Permit Q-1: "Authorization to Undertake a Narrative." Signed, stamped, and laminated. You feel official.',
  },
  {
    id: 'sunflowerSeeds',
    name: 'bag of sunflower seeds',
    icon: '❁',
    lookAt: 'State-brand sunflower seeds. The bag says "VICTORY FLAVOR." The flavor is salt.',
  },
  // --- Chapter 2 ---
  {
    id: 'cabinKey',
    name: 'suspiciously large key',
    icon: '⚿',
    lookAt: 'A key the size of a forearm. Subtlety was invented after this key.',
  },
  {
    id: 'trainTickets',
    name: 'three train tickets',
    icon: '⌸',
    lookAt:
      'Three tickets to the Castle District: one adult, one intense, one "livestock, antlered, dignified."',
  },
  // --- Chapter 3 ---
  {
    id: 'permitBlue',
    name: 'blue permit',
    icon: '▰',
    lookAt: 'Permit 7-Blue: authorizes you to stand in line. Mandatory. Existed before lines did.',
  },
  {
    id: 'permitCrimson',
    name: 'crimson permit',
    icon: '▰',
    lookAt: 'Permit 9-Crimson: forbids you to stand in line. Also mandatory. Do not think about it.',
  },
  {
    id: 'permitBeige',
    name: 'beige permit',
    icon: '▰',
    lookAt:
      'Permit 0-Beige: certifies that you possess no other permits. Grows less accurate by the hour.',
  },
  {
    id: 'stampClearanceRed',
    name: 'Stamp Clearance Level Red',
    icon: '◉',
    lookAt: 'The highest clearance a civilian can hold without becoming furniture. It smells of power and ink.',
  },
  {
    id: 'silverMedal',
    name: 'Silver Medal',
    icon: '✹',
    lookAt:
      'Awarded for perfection in the Paperwork Olympics. It is basically just 5th place, but shinier. You treasure it.',
  },
  {
    id: 'participationCert',
    name: 'Certificate of Participation (photocopy)',
    icon: '▭',
    lookAt: 'A photocopy of a photocopy. The word "PARTICIPATION" is slightly diagonal. So were you.',
  },
  // --- Chapter 4 ---
  {
    id: 'crate',
    name: 'flat-packed crate',
    icon: '▣',
    lookAt: 'A self-assembly crate, person-sized. The instructions are in four languages, all of them wrong.',
  },
  {
    id: 'fragileStamp',
    name: 'FRAGILE stamp',
    icon: '⌺',
    lookAt: 'A rubber stamp reading "FRAGILE — EMOTIONALLY AND OTHERWISE."',
  },
  {
    id: 'airHolesPermit',
    name: 'air-holes permit',
    icon: '⌻',
    lookAt: 'Permit V-2: "Authorization for Twelve (12) Holes, Breathing, Recreational."',
  },
  {
    id: 'customsDeclaration',
    name: 'customs declaration',
    icon: '⎘',
    lookAt: 'Declares the contents as "1 × DEPUTY ASSISTANT, GENTLY USED." Insultingly accurate.',
  },
  // --- Chapter 5 ---
  {
    id: 'formHalfTop',
    name: 'top third of Form 000-A',
    icon: '⌐',
    lookAt: 'The header of Form 000-A: "REQUEST FOR THE CASTLE TO CEASE EXISTING." Bold choice of font.',
  },
  {
    id: 'formHalfMiddle',
    name: 'middle third of Form 000-A',
    icon: '─',
    lookAt: 'The middle of Form 000-A. It is entirely checkboxes. One of them is labeled "why?"',
  },
  {
    id: 'formHalfBottom',
    name: 'bottom third of Form 000-A',
    icon: '¬',
    lookAt: 'The signature block of Form 000-A. There is a line for your name and a line for your regrets.',
  },
  {
    id: 'form000A',
    name: 'Form 000-A (assembled)',
    icon: '≡',
    lookAt:
      'REQUEST FOR THE CASTLE TO CEASE EXISTING — complete, crisp, and faintly glowing with administrative menace.',
  },
  // --- Chapter 6 ---
  {
    id: 'seaworthyCert',
    name: 'Certificate of Seaworthiness',
    icon: '⚓',
    lookAt: 'Certifies one (1) yellow inflatable pool raft as an ocean-going vessel, class "Optimistic."',
  },
];
