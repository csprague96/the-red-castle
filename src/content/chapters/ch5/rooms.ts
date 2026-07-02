import type { Room } from '../../../engine/types';
import { ART_CATHEDRAL, ART_HALL, ART_OFFICE_SB } from './art';

export const rooms: Room[] = [
  {
    id: 'castleHall',
    chapter: 5,
    name: 'Grand Hall of Corridors',
    isCheckpoint: true,
    art: ART_HALL,
    description:
      'Inside the Red Castle at last. Corridors radiate in all directions, each {corridors|pending verification}. ' +
      'Your {crateRemains|crate} lies opened with archival care. On the wall hangs an {exhibit|exhibit}: ' +
      '"THE PERFECT FORM (TOP THIRD)". A {hallTube|pneumatic tube} breathes in the corner — do not lean close. ' +
      'One door leads to the {filingDoor|Hall of Filing Cabinets}, another climbs to the {summitDoor|Summit Office}.',
    hotspots: [
      {
        id: 'corridors',
        name: 'corridors',
        lookAt:
          'Eight corridors. Each has a sign: "VERIFIED CORRIDOR (PENDING)." Walking down an unverified corridor is how new filing clerks are made.',
      },
      {
        id: 'crateRemains',
        name: 'crate remains',
        lookAt:
          'Your crate, unpacked by castle staff with terrifying gentleness. The FRAGILE stamp has been graded: "9.2 — sincere."',
      },
      { id: 'exhibit', name: 'exhibit' },
      { id: 'hallTube', name: 'pneumatic tube' },
      { id: 'filingDoor', name: 'door to the Filing Hall' },
      { id: 'summitDoor', name: 'stairs to the Summit Office' },
    ],
    onEnter: [
      {
        id: 'hall-first',
        once: true,
        effects: [
          {
            type: 'say',
            text: 'The castle interior smells of ink, dust, and absolute procedure. Somewhere far above, a rubber stamp falls like a heartbeat.',
          },
        ],
      },
    ],
    interactions: [
      {
        verb: 'lookAt',
        target: 'exhibit',
        effects: [
          {
            type: 'say',
            text: 'Under glass: the TOP THIRD of Form 000-A, "REQUEST FOR THE CASTLE TO CEASE EXISTING." Displayed as a curiosity — the way a dragon might display a sword.',
          },
        ],
      },
      {
        id: 'take-top',
        verb: ['pickUp', 'open', 'use'],
        target: 'exhibit',
        once: true,
        effects: [
          {
            type: 'say',
            text: 'The case is locked with a latch marked "DO NOT OPEN (LATCH OPENS OUTWARD)." You open it outward. Grabovian security is a philosophy, not a practice.',
          },
          { type: 'addItem', item: 'formHalfTop' },
        ],
      },
      {
        verb: ['use', 'open', 'push'],
        target: 'hallTube',
        effects: [
          { type: 'say', text: 'You lean toward the tube. The tube has been waiting all day for this.' },
          { type: 'death', death: 'filedUnderM' },
        ],
      },
      {
        verb: 'complain',
        target: 'hallTube',
        effects: [
          {
            type: 'say',
            text: 'You complain INTO the tube, from a safe distance. Minutes later, a receipt arrives: "COMPLAINT RECEIVED. FILED UNDER C. THE TUBE THANKS YOU FOR YOUR BUSINESS."',
          },
        ],
      },
      {
        verb: ['open', 'use'],
        target: 'filingDoor',
        effects: [{ type: 'goToRoom', room: 'filingCathedral' }],
      },
      {
        verb: ['open', 'use'],
        target: 'summitDoor',
        effects: [{ type: 'goToRoom', room: 'summitOffice' }],
      },
    ],
  },

  {
    id: 'filingCathedral',
    chapter: 5,
    name: 'Hall of Filing Cabinets',
    art: ART_CATHEDRAL,
    description:
      'A cathedral of drawers. Cabinets rise like organ pipes: {cabinetsAF|A through F}, {cabinetsGL|G through L}, ' +
      'and — alone, structurally reinforced — {cabinetM|the M cabinet}. A {guestbook|guestbook} on a podium ' +
      'says "SIGN HERE" with a helpful, hungry arrow. The {echoTube|Complaints Department} (one echoing tube) ' +
      'gapes near the exit. The {hallDoor|door} returns to the Grand Hall.',
    hotspots: [
      { id: 'cabinetsAF', name: 'cabinets A–F' },
      {
        id: 'cabinetsGL',
        name: 'cabinets G–L',
        lookAt:
          'G through L. Contents include GRIEVANCES (see also: everything), HOPE (empty, cross-referenced to DENIED), and LUNCH (confiscated).',
      },
      { id: 'cabinetM', name: 'the M cabinet' },
      { id: 'guestbook', name: 'guestbook' },
      { id: 'echoTube', name: 'Complaints Department' },
      { id: 'hallDoor', name: 'door to the Grand Hall' },
    ],
    interactions: [
      {
        verb: ['open', 'use'],
        target: 'hallDoor',
        effects: [{ type: 'goToRoom', room: 'castleHall' }],
      },
      {
        id: 'take-middle',
        verb: ['open', 'use'],
        target: 'cabinetsAF',
        once: true,
        effects: [
          {
            type: 'say',
            text: 'You open drawer F. Inside: FORMS, INCOMPLETE (MUSEUM QUALITY). Between two folders, the MIDDLE THIRD of Form 000-A — filed here decades ago by someone who lost their nerve.',
          },
          { type: 'addItem', item: 'formHalfMiddle' },
        ],
      },
      {
        verb: ['open', 'use'],
        target: 'cabinetsAF',
        effects: [
          {
            type: 'say',
            text: 'Drawer F again. The remaining incomplete forms rustle jealously. One of them is a wedding invitation missing the venue. Grabovia.',
          },
        ],
      },
      {
        verb: 'lookAt',
        target: 'cabinetM',
        effects: [
          {
            type: 'say',
            text: 'The M cabinet: MAMMALS (MISC.), MINISTERS (FORMER), MISTAKES, MUSTARD (CONFISCATED). One drawer is labeled simply "M?" — even the system has questions.',
          },
        ],
      },
      {
        verb: ['open', 'use', 'push'],
        target: 'cabinetM',
        effects: [
          { type: 'say', text: 'You reach for the M drawer. The M drawer, historically, reaches back.' },
          { type: 'death', death: 'filedUnderM' },
        ],
      },
      {
        verb: 'lookAt',
        target: 'guestbook',
        effects: [
          {
            type: 'say',
            text: 'A guestbook with a velvet pen and a line that says SIGN HERE. The previous signatures trail off mid-name, which you elect not to think about.',
          },
        ],
      },
      {
        verb: ['use', 'open'],
        target: 'guestbook',
        effects: [{ type: 'death', death: 'signedWrong' }],
      },
      {
        verb: 'complain',
        target: 'echoTube',
        effects: [
          {
            type: 'say',
            text: [
              'You complain into the Complaints Department. Your complaint echoes back, but formatted, with a case number and better grammar. Efficient. Insulting. Both.',
              'You complain about the echo. The echo complains about you. It is now a matter for the courts.',
            ],
          },
        ],
      },
      {
        verb: 'lookAt',
        target: 'echoTube',
        effects: [
          {
            type: 'say',
            text: 'The entire Complaints Department: one pneumatic tube, echoing. Budget cuts turned a ministry into a hole. The hole works weekends.',
          },
        ],
      },
    ],
  },

  {
    id: 'summitOffice',
    chapter: 5,
    name: 'The Summit Office',
    art: ART_OFFICE_SB,
    description:
      'The top of the Red Castle. Behind {desk|an enormous desk} sits {bureaucrat|the Supreme Bureaucrat} — ' +
      'smaller than expected, mightier than feared, armed with a rubber stamp worn smooth by decades of NO. ' +
      'His {nameplate|nameplate} gleams. An {outTray|OUT tray} holds the day’s denials. ' +
      'The {stairsDown|stairs} lead back down to the Grand Hall.',
    hotspots: [
      { id: 'bureaucrat', name: 'Supreme Bureaucrat' },
      { id: 'desk', name: 'enormous desk' },
      { id: 'nameplate', name: 'nameplate' },
      { id: 'outTray', name: 'OUT tray' },
      { id: 'stairsDown', name: 'stairs' },
    ],
    onEnter: [
      {
        id: 'office-first',
        once: true,
        effects: [
          {
            type: 'say',
            text: 'The Supreme Bureaucrat looks up. He does not ask how you got in. Deliveries happen. Procedure has already absorbed you.',
          },
        ],
      },
    ],
    interactions: [
      {
        verb: ['open', 'use'],
        target: 'stairsDown',
        effects: [{ type: 'goToRoom', room: 'castleHall' }],
      },
      {
        verb: 'talkTo',
        target: 'bureaucrat',
        effects: [
          {
            type: 'say',
            speaker: 'Supreme Bureaucrat',
            text: [
              '"You are not on my schedule." He checks the schedule. The schedule is blank, and has been for 31 years. "The schedule is FULL."',
              '"Again. State your form number or begone. Preferably both."',
            ],
          },
          { type: 'dialogue', dialogue: 'dlgBureaucrat' },
        ],
      },
      {
        verb: 'lookAt',
        target: 'bureaucrat',
        effects: [
          {
            type: 'say',
            text: 'A tiny man in an immaculate suit, seated at an altitude of pure authority. He has denied hurricanes. Two of them apologized.',
          },
        ],
      },
      {
        verb: 'lookAt',
        target: 'desk',
        effects: [
          {
            type: 'say',
            text: 'The desk is the size of a modest border dispute. Its surface holds one (1) rubber stamp, one (1) ink pad, and zero (0) doubts.',
          },
        ],
      },
      {
        verb: 'lookAt',
        target: 'nameplate',
        effects: [
          {
            type: 'say',
            text: 'SUPREME BUREAUCRAT — OFFICE FILE CODE: — he flips the nameplate face-down before you can read it. "The code is need-to-know. You will need to know it EXACTLY once, and then briefly."',
          },
        ],
      },
      {
        verb: 'lookAt',
        target: 'outTray',
        effects: [
          {
            type: 'if',
            when: { hasItem: 'formHalfBottom' },
            then: [{ type: 'say', text: 'The OUT tray, minus one bottom third. It has not noticed. Trays rarely do.' }],
            else: [
              {
                type: 'say',
                text: 'The OUT tray: today’s denials, crisp and gleaming. On top — the BOTTOM THIRD of a Form 000-A, denied so hard in 1993 it was torn to pieces. He keeps it as a trophy. He is watching you look at it.',
              },
            ],
          },
        ],
      },
      {
        verb: ['pickUp', 'open', 'use'],
        target: 'outTray',
        when: { allOf: [{ flag: 'deskDistracted', is: false }, { not: { hasItem: 'formHalfBottom' } }] },
        effects: [
          {
            type: 'say',
            speaker: 'Supreme Bureaucrat',
            text: '"TOUCHING THE OUT TRAY REQUIRES FORM T-1." His eyes have not moved. His eyes never move. "You do not have Form T-1. I discontinued it in 1988. Personally. With relish."',
          },
        ],
      },
      {
        id: 'take-bottom',
        verb: ['pickUp', 'open', 'use'],
        target: 'outTray',
        when: { not: { hasItem: 'formHalfBottom' } },
        effects: [
          {
            type: 'say',
            text: 'While the Bureaucrat inspects the desk corner with a jeweler’s loupe, you liberate the bottom third of Form 000-A. Your heart files a complaint about the excitement.',
          },
          { type: 'addItem', item: 'formHalfBottom' },
          { type: 'setFlag', flag: 'deskDistracted', value: false },
        ],
      },
      {
        id: 'distract-desk',
        verb: 'complain',
        target: 'desk',
        when: { flag: 'deskDistracted', is: false },
        effects: [
          {
            type: 'say',
            text: 'You lodge a formal complaint about the desk: "asymmetrical relative to the meridian of authority." The Bureaucrat goes pale.',
          },
          {
            type: 'say',
            speaker: 'Supreme Bureaucrat',
            text: '"ASYMMETRICAL?" He produces a spirit level from a holster. "This desk was calibrated by the 1971 Commission! If there is deviation, heads will— hold. HOLD. I must inspect."',
          },
          { type: 'setFlag', flag: 'deskDistracted' },
          { type: 'say', text: 'He is now deeply, cosmically absorbed in the desk corner. The OUT tray sits unguarded.' },
        ],
      },
      {
        verb: 'complain',
        target: 'desk',
        effects: [
          {
            type: 'say',
            text: 'He is still inspecting. "The MERIDIAN," he mutters, "of AUTHORITY." You may have broken something in him. The tray, meanwhile, remains available.',
          },
        ],
      },
      // --- Form assembly ---
      {
        id: 'assemble-form',
        verb: 'use',
        target: 'formHalfTop',
        with: 'formHalfMiddle',
        when: { allOf: [{ hasItem: 'formHalfTop' }, { hasItem: 'formHalfMiddle' }, { hasItem: 'formHalfBottom' }] },
        once: true,
        effects: [
          { type: 'removeItem', item: 'formHalfTop' },
          { type: 'removeItem', item: 'formHalfMiddle' },
          { type: 'removeItem', item: 'formHalfBottom' },
          { type: 'addItem', item: 'form000A' },
          {
            type: 'say',
            text: 'Top, middle, bottom — the thirds align like an eclipse of paperwork. FORM 000-A LIVES. Somewhere in the castle, a filing cabinet shudders.',
          },
        ],
      },
      {
        verb: 'use',
        target: 'formHalfTop',
        with: 'formHalfMiddle',
        effects: [
          { type: 'say', text: 'You hold the pieces together. A third is missing. The form mocks you in installments.' },
        ],
      },
      {
        verb: 'use',
        target: 'formHalfTop',
        with: 'formHalfBottom',
        effects: [
          { type: 'say', text: 'Top and bottom, no middle. It reads: "REQUEST FOR THE CASTLE TO — signature." Even for Grabovia, too abstract.' },
        ],
      },
      {
        verb: 'use',
        target: 'formHalfMiddle',
        with: 'formHalfBottom',
        effects: [
          { type: 'say', text: 'All checkboxes and a signature line. Powerful, but headless. Forms need titles the way castles need doors. Wait—' },
        ],
      },
      // --- The gambit: file Form 000-A ---
      {
        id: 'file-form',
        verb: 'give',
        target: 'form000A',
        with: 'bureaucrat',
        effects: [
          {
            type: 'say',
            speaker: 'Supreme Bureaucrat',
            text: '"Form 000-A." His voice drops to something between horror and appetite. "REQUEST FOR THE CASTLE TO CEASE EXISTING. I have waited THIRTY-ONE YEARS for someone to file this correctly, so that I may deny it MAGNIFICENTLY."',
          },
          {
            type: 'say',
            speaker: 'Supreme Bureaucrat',
            text: '"But." A finger rises. "The routing field is blank. It requires MY office file code. I will display it once. Officials do not repeat themselves. Except twice, and I am not officials. I am THE official."',
          },
          {
            type: 'minigame',
            minigame: 'memoryTyping',
            config: {
              code: 'SB-000/RED-31',
              showMs: 4000,
              title: 'ROUTING FIELD: OFFICE FILE CODE',
              instructions:
                'The nameplate flips face-up. Memorize the code. Misrouting Form 000-A files it — and its bearer — under M.',
            },
            onSuccess: [
              { type: 'removeItem', item: 'form000A' },
              {
                type: 'say',
                speaker: 'Supreme Bureaucrat',
                text: '"Routed. Received. Registered." He rises to his full height, which changes little. "Form 000-A may only be denied at the DENIAL WINDOW, in the courtyard, in PERSON. Protocol." He straightens his suit. "I have not been outside since 1994. Fetch my walking stamp."',
              },
              { type: 'cutscene', cutscene: 'csCastleFalls' },
            ],
            onFailure: [{ type: 'death', death: 'filedUnderM' }],
          },
        ],
      },
      {
        verb: 'give',
        target: 'formHalfTop',
        with: 'bureaucrat',
        effects: [
          {
            type: 'say',
            speaker: 'Supreme Bureaucrat',
            text: '"A THIRD of a form?" He recoils. "What is next, half a stamp? A verbal agreement? Assemble your paperwork like an adult."',
          },
        ],
      },
      {
        verb: 'bribe',
        target: 'bureaucrat',
        effects: [
          {
            type: 'say',
            speaker: 'Supreme Bureaucrat',
            text: '"Bribery." He almost smiles. "The last person to bribe me received exactly what they paid for: Form BR-1, in triplicate, and a lifetime of follow-up correspondence. They live in the woods now. Happier, they write."',
          },
        ],
      },
    ],
  },
];
