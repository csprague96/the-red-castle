import type { Cutscene } from '../../../engine/types';
import { ART_CASTLE_INTRO } from './art';

export const cutscenes: Cutscene[] = [
  {
    id: 'csGameIntro',
    skippable: true,
    beats: [
      {
        art: ART_CASTLE_INTRO,
        text: 'The People’s Republic of Grabovia. Present day. Approximately.',
        waitForClick: true,
      },
      {
        text: 'Grabovia owns exactly one sunrise, nationalized in 1987. The Red Castle has been blocking it ever since. The nation wakes, daily, to the color of wet cement.',
        waitForClick: true,
      },
      {
        text: 'Inside the castle lives the Supreme Bureaucrat. He has never been evicted. He has never been outside. He once denied his own birth certificate for incorrect font usage.',
        waitForClick: true,
      },
      {
        text: 'You are the Deputy Assistant to the Sub-Committee for Castle Removal. You got the job through a clerical error. You keep it out of spite.',
        waitForClick: true,
      },
      {
        text: 'Today there is a press conference. Attendance is voluntary and mandatory.',
        waitForClick: true,
      },
    ],
  },
];
