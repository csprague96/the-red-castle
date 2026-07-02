import type { Cutscene } from '../../../engine/types';
import { ART_CH2_INTRO } from './art';

export const cutscenes: Cutscene[] = [
  {
    id: 'csCh2Intro',
    skippable: true,
    beats: [
      {
        art: ART_CH2_INTRO,
        text: 'The hinterland. Where the pines are counted annually and the census always says: enough.',
        waitForClick: true,
      },
      {
        text: 'The Quest Permit lists your first requirement: MUSCLE (INTENSE, 1x) and JUDGMENT (ANTLERED, 1x). The Bureau, for once, knows exactly what it is doing.',
        waitForClick: true,
      },
      {
        text: 'Somewhere down this road lives Boris the Intense — and Losya, the moose who does his thinking. You will need them both. Nobody removes a castle alone. It has been tried. There is a memorial.',
        waitForClick: true,
      },
    ],
  },
];
