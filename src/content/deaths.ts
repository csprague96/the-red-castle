import type { Death } from '../engine/types';

// Looney Tunes rules: frequent, telegraphed-but-tempting, instantly recovered.
// A death is a fullscreen gag card + a dry line, then back to the checkpoint.

const RAKE_ART = String.raw`
                 ______________________
                |||||||||||||||||||||||
                ||
                ||       W H A C K .
                ||
               _||_
              (>_<)   <- you
               /||\
               / \\
      ________/___\_________________
         (the rake is fine)
`;

const ANVIL_ART = String.raw`
              _________________
              \               /
               \    ANVIL    /
                |___________|
                    |  |
                   \|  |/
                    \  /
                     \/
                    (ow)
              _______||_______
             you, briefly wider
`;

const QUEUE_ART = String.raw`
   o  o  o  o  o  o  o  o  o  o  o  o  o
  /|\/|\/|\/|\/|\/|\/|\/|\/|\/|\/|\/|\
  / \/ \/ \/ \/ \/ \/ \/ \/ \/ \/ \/ \

   YOU ARE HERE -----------------------^

   ESTIMATED WAIT: 12 HOURS
   SEASONS OBSERVED THROUGH WINDOW: 4
   BEARD STATUS: MAGNIFICENT
`;

const WALRUS_ART = String.raw`
        ________________________
       |  DELIVERED TO:         |
       |  WALRUS COLONY No. 7   |
       |  (NOT YOUR ADDRESS)    |
       |________________________|

         _..---.._      _..---.._
        (  o   o  )    (  o   o  )
         \  ~~~  /      \  ~~~  /
          '-. .-'        '-. .-'
        (polite, but territorial)
`;

const STORK_DROP_ART = String.raw`
                    __
                   /  \__________
                   \____________ \
                        ||    \__\
                        ||
        "PARCEL EXCEEDS WEIGHT CLASS."

                  \ o /  <- you
                    |        (descending)
                   / \
              . . . . . . . .
`;

const FILED_ART = String.raw`
      ______________________________
     | M |  Mammals, Misc.          |
     |___|___________________________
     | M |  Ministers, Former       |
     |___|___________________________
     | M |  MISTAKE (1)   <- you    |
     |___|___________________________
     | M |  Mustard, Confiscated    |
     |___|___________________________
`;

const SALT_ART = String.raw`
        \ o /
          |     <- you, airborne
         / \

        \____/
        (Losya)   "Grunt."
                  [translated: "That was
                   MY salt lick."]
`;

const STARE_ART = String.raw`
        (o)   (o)      <- Boris's eyes
         |     |          (unblinking)

          you
        (x)   (x)      <- your eyes
                          (very blinked)

        ELAPSED: 4 minutes, 12 seconds
        WINNER: Boris (still going)
`;

const SIGNED_ART = String.raw`
     ________________________________
    |                                |
    |   [X] I hereby volunteer for   |
    |       ARCTIC ICE INSPECTION    |
    |       (UNPAID) (SOLO) (NOW)    |
    |                                |
    |   signed: ______you______      |
    |________________________________|
`;

export const DEATHS: Death[] = [
  {
    id: 'rake',
    cause: 'Rake (garden-variety, ceremonial)',
    beats: [
      { art: RAKE_ART, text: 'You step on the rake.', holdMs: 1200 },
      {
        text: 'Of course you step on the rake. The rake, historically, has never once been stepped over in this country.',
        waitForClick: true,
      },
    ],
    recoveryLine: 'You get up. The rake settles back into position, patient as bureaucracy.',
  },
  {
    id: 'anvil',
    cause: 'Anvil (airborne, humanitarian)',
    beats: [
      { text: 'You hear a faint whistling from above.', holdMs: 1300 },
      { art: ANVIL_ART, text: 'It is an aid package. It is also an anvil. These are not mutually exclusive.', waitForClick: true },
    ],
    recoveryLine: 'You crawl out from under the anvil. It is stamped "HANDLE WITH CARE." Someone did not.',
  },
  {
    id: 'queue12h',
    cause: 'Queue (12 hours, typo-induced)',
    beats: [
      { text: 'A single typo. That is all it takes.', holdMs: 1500 },
      { art: QUEUE_ART, text: 'You are re-filed to the back of the 12-Hour Queue. Time passes. So do several holidays.', waitForClick: true },
    ],
    recoveryLine: 'Twelve hours later, you emerge — older, wiser, and with strong opinions about folding chairs.',
  },
  {
    id: 'saltLick',
    cause: 'Salt lick (moose-adjacent, disputed)',
    beats: [
      { text: 'You reach for the salt lick.', holdMs: 1200 },
      { art: SALT_ART, text: 'A gentle, one-antler correction sends you into a spruce tree.', waitForClick: true },
    ],
    recoveryLine: 'Losya helps you up, then repositions the salt lick two centimeters to the left. Justice.',
  },
  {
    id: 'staredAtBoris',
    cause: 'Eye contact (Boris, prolonged)',
    beats: [
      { art: STARE_ART, text: 'You hold Boris’s gaze. This is a mistake visible from space.', holdMs: 1600 },
      { text: 'Your eyes dry out. Your knees buckle. Boris whispers: "good effort."', waitForClick: true },
    ],
    recoveryLine: 'You regain consciousness. Boris has not moved. Or blinked. Possibly ever.',
  },
  {
    id: 'walrusDelivery',
    cause: 'Misdelivery (walrus colony, populated)',
    beats: [
      { text: 'The label was almost correct. Almost.', holdMs: 1300 },
      { art: WALRUS_ART, text: 'You are delivered, with full postal honors, to Walrus Colony No. 7.', waitForClick: true },
    ],
    recoveryLine: 'The walruses return you marked "REFUSED — NOT FISH." Fair.',
  },
  {
    id: 'storkDrop',
    cause: 'Gravity (parcel, overweight)',
    beats: [
      { art: STORK_DROP_ART, text: 'The Stork releases you with genuine regret and impeccable paperwork.', waitForClick: true },
    ],
    recoveryLine: 'You land in the one snowdrift with a permit for cushioning. Lucky.',
  },
  {
    id: 'filedUnderM',
    cause: 'Filing (under M, for Mistake)',
    beats: [
      { text: 'You lean too close to the pneumatic tube. It inhales.', holdMs: 1400 },
      { art: FILED_ART, text: 'You are filed under M. The drawer closes with terrible satisfaction.', waitForClick: true },
    ],
    recoveryLine: 'A clerk un-files you, but only because you were creasing the mustard paperwork.',
  },
  {
    id: 'signedWrong',
    cause: 'Signature (misplaced, binding)',
    beats: [
      { art: SIGNED_ART, text: 'You signed where the nice line was. The nice line was a trap.', waitForClick: true },
    ],
    recoveryLine: 'Your solo Arctic inspection is annulled on a technicality: you used blue ink. Blessed blue ink.',
  },
];
