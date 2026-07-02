import type { Effect, Room } from '../../../engine/types';
import { ART_CLIFFS } from './art';

// Wrong-order stamping: comedic misdelivery, progress resets, try again.
const WRONG_ORDER: Effect[] = [
  {
    type: 'say',
    text: 'The Parcel Station buzzes: "LABEL SEQUENCE INVALID. RE-ROUTING TO DEFAULT ADDRESS." That sounds fine, until you remember what the default address is.',
  },
  { type: 'setFlag', flag: 'stampStep', value: 0 },
  { type: 'death', death: 'walrusDelivery' },
];

export const rooms: Room[] = [
  {
    id: 'cliffBase',
    chapter: 4,
    name: 'Cliffs Beneath the Castle',
    isCheckpoint: true,
    art: ART_CLIFFS,
    description:
      'The Red Castle rears overhead, redder at close range, like a filing cabinet with ambitions. Its {walls|walls} are ' +
      'certified unclimbable. Its {gate|Gate of Forms} requires a form that requires a form. High on a crag, ' +
      'a {stork|stork} of visible benevolence tends a nest of excellent paperwork. There is a {kiosk4|kiosk} ' +
      '(you already know who), a self-service {parcelStation|Parcel Station}, a {regBoard|regulations board}, ' +
      'and — coastal edition — a {rake4|rake}. {crew4|Boris and Losya} study the walls professionally.',
    hotspots: [
      { id: 'walls', name: 'castle walls' },
      { id: 'gate', name: 'Gate of Forms' },
      { id: 'stork', name: 'the Benevolent Stork' },
      { id: 'kiosk4', name: 'Lyudmila' },
      { id: 'parcelStation', name: 'Parcel Station' },
      { id: 'regBoard', name: 'regulations board' },
      {
        id: 'rake4',
        name: 'coastal rake',
        lookAt:
          'A rake, weathered by sea air, tempered by tradition, positioned by malice. The plaque is just an arrow pointing at the teeth.',
      },
      {
        id: 'crew4',
        name: 'Boris and Losya',
        lookAt:
          'Boris is whispering at the wall to soften it up for later. Losya measures the load-bearing sections by leaning gently. They have a system. The system is ominous.',
      },
    ],
    onEnter: [
      {
        id: 'cliffs-first',
        once: true,
        effects: [
          {
            type: 'say',
            text: 'Sea wind. Castle shadow. Somewhere above, wings the size of official doors fold themselves with precision.',
          },
        ],
      },
    ],
    interactions: [
      {
        verb: ['use', 'push', 'pickUp'],
        target: 'rake4',
        effects: [{ type: 'death', death: 'rake' }],
      },
      {
        verb: ['use', 'push'],
        target: 'walls',
        effects: [
          {
            type: 'say',
            text: 'You climb four meters before castle security responds. Castle security is gravity, plus office supplies.',
          },
          { type: 'death', death: 'anvil' },
        ],
      },
      {
        verb: 'lookAt',
        target: 'walls',
        effects: [
          {
            type: 'say',
            text: 'Certified unclimbable by the Ministry of Verticality. The certificate is bolted to the wall at 40 meters, as proof and taunt.',
          },
        ],
      },
      {
        verb: ['open', 'use'],
        target: 'gate',
        effects: [
          {
            type: 'say',
            text: [
              'The Gate of Forms requires Form E-1 (Entry). Form E-1 is issued inside. To get inside, use the gate. The gate requires Form E-1. The architecture is the paperwork.',
              'You try again. The gate produces a smaller gate, which requires a smaller form. It is gates all the way down.',
            ],
          },
        ],
      },
      {
        verb: 'complain',
        target: 'gate',
        effects: [
          {
            type: 'say',
            text: 'A slot opens. Your complaint is accepted, stamped, and returned as a souvenir. The gate remains a gate.',
          },
        ],
      },
      {
        verb: 'lookAt',
        target: 'regBoard',
        effects: [
          {
            type: 'say',
            text:
              'PARCEL LABELING REGULATIONS: ' +
              '(1) FRAGILE is always applied LAST. ' +
              '(2) Air-holes must be certified BEFORE customs. ' +
              '(3) Customs PRECEDE fragile. ' +
              '(4) FRAGILE is always applied FIRST (see Reg. 1). ' +
              'FOOTNOTE: In case of contradiction, the lower-numbered regulation prevails. It always comes to this.',
          },
        ],
      },
      {
        verb: 'talkTo',
        target: 'kiosk4',
        effects: [
          {
            type: 'say',
            speaker: 'Lyudmila',
            text: [
              '"Branch 4051. Cliffside. We serve climbers." A pause. "We have never served a climber. They are all dead. Postcard?"',
              'Lyudmila nods at you — a full nod. Witnesses gasp. The pickle friendship holds.',
            ],
          },
          { type: 'dialogue', dialogue: 'dlgLyudmila3' },
        ],
      },
      {
        verb: 'talkTo',
        target: 'stork',
        effects: [
          {
            type: 'say',
            text: 'The Stork descends in one impossible motion — wings like treaties, eyes like a notary with a soul.',
          },
          { type: 'dialogue', dialogue: 'dlgStork' },
        ],
      },
      {
        verb: 'lookAt',
        target: 'stork',
        effects: [
          {
            type: 'say',
            text: 'THE BENEVOLENT STORK. The only courier with castle airspace clearance, because even the Supreme Bureaucrat cannot legally refuse a delivery. He has delivered babies, treaties, and — once, regretfully — a summons. He still sends that family cards.',
          },
        ],
      },
      // --- Parcel assembly & labeling ---
      {
        id: 'assemble-crate',
        verb: 'use',
        target: 'crate',
        with: 'parcelStation',
        when: { flag: 'crateReady', is: false },
        effects: [
          { type: 'removeItem', item: 'crate' },
          { type: 'setFlag', flag: 'crateReady' },
          {
            type: 'say',
            text: 'Forty minutes, four languages, one splinter. The crate stands assembled: person-sized, judgment-free. The Parcel Station lights up: "AWAITING LABEL SEQUENCE."',
          },
        ],
      },
      {
        verb: 'use',
        target: 'airHolesPermit',
        with: 'parcelStation',
        when: { allOf: [{ flag: 'crateReady' }, { flag: 'stampStep', is: 0 }] },
        effects: [
          { type: 'setFlag', flag: 'stampStep', value: 1 },
          {
            type: 'say',
            text: 'You certify twelve (12) recreational breathing holes. The station chimes approvingly: "SEQUENCE 1 of 3 ACCEPTED."',
          },
        ],
      },
      {
        verb: 'use',
        target: 'customsDeclaration',
        with: 'parcelStation',
        when: { allOf: [{ flag: 'crateReady' }, { flag: 'stampStep', is: 1 }] },
        effects: [
          { type: 'setFlag', flag: 'stampStep', value: 2 },
          {
            type: 'say',
            text: 'Customs accepts the declaration of "1 × DEPUTY ASSISTANT, GENTLY USED" without comment, which hurts more than commentary. "SEQUENCE 2 of 3 ACCEPTED."',
          },
        ],
      },
      {
        verb: 'use',
        target: 'fragileStamp',
        with: 'parcelStation',
        when: { allOf: [{ flag: 'crateReady' }, { flag: 'stampStep', is: 2 }] },
        effects: [
          { type: 'setFlag', flag: 'stampStep', value: 3 },
          { type: 'removeItem', item: 'airHolesPermit' },
          { type: 'removeItem', item: 'customsDeclaration' },
          { type: 'removeItem', item: 'fragileStamp' },
          {
            type: 'say',
            text: 'FRAGILE — EMOTIONALLY AND OTHERWISE. The stamp lands true. The station plays a small fanfare in C bureaucratic: "PARCEL CERTIFIED. AWAITING COURIER."',
          },
        ],
      },
      // Wrong-order attempts (any labeled item at the wrong step) → walrus colony.
      {
        verb: 'use',
        target: 'airHolesPermit',
        with: 'parcelStation',
        when: { flag: 'crateReady' },
        effects: WRONG_ORDER,
      },
      {
        verb: 'use',
        target: 'customsDeclaration',
        with: 'parcelStation',
        when: { flag: 'crateReady' },
        effects: WRONG_ORDER,
      },
      {
        verb: 'use',
        target: 'fragileStamp',
        with: 'parcelStation',
        when: { flag: 'crateReady' },
        effects: WRONG_ORDER,
      },
      {
        verb: 'use',
        target: 'parcelStation',
        when: { flag: 'crateReady', is: false },
        effects: [
          {
            type: 'say',
            text: 'The Parcel Station awaits a parcel. You are technically parcel-shaped, but the machine requires a crate. Standards.',
          },
        ],
      },
      {
        verb: 'use',
        target: 'parcelStation',
        when: { flag: 'stampStep', is: 3 },
        effects: [
          {
            type: 'say',
            text: 'The crate is certified and ready. All that remains is a courier with clearance, benevolence, and wings. You know a guy.',
          },
        ],
      },
      {
        verb: 'use',
        target: 'parcelStation',
        effects: [
          {
            type: 'say',
            text: 'The station display reads: "LABEL SEQUENCE IN PROGRESS. CONSULT REGULATIONS. RESOLVE CONTRADICTIONS. BELIEVE IN YOURSELF (FORM B-9)."',
          },
        ],
      },
      // Premature boarding → the stork tries anyway.
      {
        verb: ['open', 'push'],
        target: 'parcelStation',
        when: { allOf: [{ flag: 'crateReady' }, { not: { flag: 'stampStep', is: 3 } }] },
        effects: [
          {
            type: 'say',
            text: 'You climb into the uncertified crate. The Stork, benevolent but lawful, attempts the delivery anyway. The paperwork does not support your weight.',
          },
          { type: 'death', death: 'storkDrop' },
        ],
      },
      {
        verb: 'talkTo',
        target: 'crew4',
        effects: [
          {
            type: 'say',
            speaker: 'Losya',
            text: [
              '"Grunt." [translated: "The stork is the way in. Even the Bureaucrat cannot refuse a delivery — refusal requires Form R-0, and he has never let anyone else touch it. Get packaged. Do it properly. The walruses are NOT a myth."]',
              '"Grunt." [translated: "Regulation four is a lie. The footnote is the truth. It always comes to this."]',
            ],
          },
        ],
      },
    ],
  },
];
