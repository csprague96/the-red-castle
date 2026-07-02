import type { Cutscene } from '../../../engine/types';
import { ART_CH3_INTRO } from './art';

export const cutscenes: Cutscene[] = [
  {
    id: 'csCh3Intro',
    skippable: true,
    beats: [
      {
        art: ART_CH3_INTRO,
        text: 'The 09:40 departs at 09:40. Everyone aboard checks their watches, deeply unsettled.',
        waitForClick: true,
      },
      {
        text: 'Boris spends the journey whispering encouragement at the engine. Losya reviews your quest permit and adds marginalia. The margins now contain a better plan. You are using the margins.',
        waitForClick: true,
      },
      {
        text: 'At the border of the Castle District, the train stops before a wall of humanity: the Queue. 4,000 strong. To pass, you will need Stamp Clearance Level Red — issued only at the window at the queue’s distant, theoretical end.',
        waitForClick: true,
      },
    ],
  },
];
