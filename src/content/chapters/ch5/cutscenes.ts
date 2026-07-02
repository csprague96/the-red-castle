import type { Cutscene } from '../../../engine/types';
import {
  ART_CASTLE_FALLS_1,
  ART_CASTLE_FALLS_2,
  ART_CASTLE_FALLS_3,
} from './art';

export const cutscenes: Cutscene[] = [
  {
    id: 'csCh5Intro',
    skippable: true,
    beats: [
      {
        text: 'You are unpacked in the Grand Hall of Corridors by staff who grade your crate ("9.2 — sincere") and vanish into procedure.',
        waitForClick: true,
      },
      {
        text: 'Somewhere above sits the Supreme Bureaucrat. You cannot fight him. You cannot persuade him. But Losya’s margin notes are clear: OUT-BUREAUCRAT HIM. File the one form he cannot resist denying in person.',
        waitForClick: true,
      },
      {
        text: 'Form 000-A: "REQUEST FOR THE CASTLE TO CEASE EXISTING." Torn to thirds decades ago and scattered through the castle. Time to go filing.',
        waitForClick: true,
      },
    ],
  },
  {
    id: 'csCastleFalls',
    skippable: true,
    beats: [
      {
        text: 'The Supreme Bureaucrat descends the castle stairs with the gravity of a state funeral and the excitement of a child. The staff line the corridors. One of them faints into a filing cabinet, which accepts her.',
        waitForClick: true,
      },
      {
        text: 'At the courtyard’s Denial Window — used today for the first time in 31 years — he raises his stamp over Form 000-A. "DENIED," he whispers, radiant. It is the happiest moment of his life. It is also the first time he has stood outside his office since 1994.',
        waitForClick: true,
      },
      {
        art: ART_CASTLE_FALLS_1,
        text: 'Which is when Boris finishes whispering at the load-bearing wall, and Losya — gently, with the shoulder of a professional — leans.',
        waitForClick: true,
      },
      {
        art: ART_CASTLE_FALLS_2,
        text: 'The Red Castle folds down floor by floor, like a filing cabinet accepting retirement. Every document lands pre-sorted. The pneumatic tubes sigh once, in unison, and are still.',
        waitForClick: true,
      },
      {
        art: ART_CASTLE_FALLS_3,
        text: 'And then — light. The nation’s sunrise, unblocked for the first time in decades, spills across Grabovia. In the capital, President Haha goes live and does two minutes on it. The crowd interrupts him constantly. His approval hits 96%.',
        waitForClick: true,
      },
      {
        text: 'The Supreme Bureaucrat stares at the neat pile of pre-sorted rubble. At the little flag on top. At the denied form in his hand. "The paperwork," he says at last, "was in order." From him, a eulogy. From him, a blessing.',
        waitForClick: true,
      },
    ],
    onComplete: [
      { type: 'achievement', achievement: 'castleRemoved' },
      { type: 'advanceChapter' },
    ],
  },
];
