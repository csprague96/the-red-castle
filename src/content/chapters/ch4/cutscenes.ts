import type { Cutscene } from '../../../engine/types';
import { ART_CH4_INTRO, ART_STORK_FLIGHT } from './art';

export const cutscenes: Cutscene[] = [
  {
    id: 'csCh4Intro',
    skippable: true,
    beats: [
      {
        art: ART_CH4_INTRO,
        text: 'Stamp Clearance Level Red carries you to the cliffs beneath the castle. Up close, the walls are redder, taller, and somehow smug.',
        waitForClick: true,
      },
      {
        text: 'The walls cannot be climbed. The gate cannot be reasoned with. But high above, in the reserved airspace, something circles — white, punctual, benevolent.',
        waitForClick: true,
      },
      {
        text: 'Losya points one antler upward. "Grunt." [translated: "Even the Supreme Bureaucrat cannot refuse a delivery. Think about what that makes YOU, small deputy."]',
        waitForClick: true,
      },
    ],
  },
  {
    id: 'csStorkFlight',
    skippable: true,
    beats: [
      {
        art: ART_STORK_FLIGHT,
        text: 'The Stork lifts the crate — and you — with the ease of a signature on a Friday.',
        waitForClick: true,
      },
      {
        text: 'Below, Boris salutes and begins whispering at the load-bearing wall, warming it up. Losya stretches his leaning shoulder. The plan is in motion. All of Grabovia is, briefly, looking up.',
        waitForClick: true,
      },
      {
        text: 'Through an air-hole (certified), you watch the castle battlements pass. A guard inspects the manifest, finds it flawless, and waves the Stork through with visible despair.',
        waitForClick: true,
      },
      {
        text: '"DELIVERY," announces the Stork, in a voice that has never once been refused. The Grand Hall accepts you the way all bureaucracies accept parcels: reluctantly, and forever.',
        waitForClick: true,
      },
    ],
    onComplete: [{ type: 'advanceChapter' }],
  },
];
