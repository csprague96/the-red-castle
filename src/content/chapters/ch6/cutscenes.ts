import type { Cutscene } from '../../../engine/types';
import { ART_CH6_INTRO, ART_ENDING } from './art';

export const cutscenes: Cutscene[] = [
  {
    id: 'csCh6Intro',
    skippable: true,
    beats: [
      {
        art: ART_CH6_INTRO,
        text: 'North. Then more north. Then the pier at the edge of everything, where the state road gives up and becomes a suggestion.',
        waitForClick: true,
      },
      {
        text: 'The convoy: one deputy, one intense man, one moose (window seat), one Supreme Bureaucrat traveling under a blanket labeled DIGNITY (OFFICIAL), and — circling overhead the whole way — one benevolent stork with a cargo manifest reading "DRINK, UMBRELLA, 1x."',
        waitForClick: true,
      },
      {
        text: 'All that remains: inflate the raft, certify it seaworthy, and complete the most humane villain relocation in recorded history. The Bureaucrat has thoughts about the word "villain." He has filed them.',
        waitForClick: true,
      },
    ],
  },
  {
    id: 'csEnding',
    skippable: false,
    beats: [
      {
        text: 'The Supreme Bureaucrat steps aboard the yellow raft and sits with the posture of a man assuming office. Losya steadies the raft with one antler. Boris unties the mooring rope and whispers his rehearsed farewell: "Bon voyage." Perfect. A week well spent.',
        waitForClick: true,
      },
      {
        text: 'The Stork descends in full ceremony and delivers the umbrella drink — chilled, garnish regulation — into the Bureaucrat’s hand. For the second time in history, a delivery of his is accepted without inspection. The Stork pretends this is normal. His feathers know otherwise.',
        waitForClick: true,
      },
      {
        art: ART_ENDING,
        text: 'The raft drifts serenely into the Arctic Sea. The Bureaucrat inspects the raft’s registration one last time, finds every stamp in order, and — for the first time in living memory — is happy. Purely, procedurally happy.',
        waitForClick: true,
      },
      {
        text: 'As the yellow speck reaches the horizon, you see him produce a small notebook and begin numbering the waves. The Arctic will be organized within the year. The walruses have already unionized in anticipation.',
        waitForClick: true,
      },
      {
        text: 'Behind you, the sunrise pours over a castle-free Grabovia. President Haha is live on every channel, doing his sunrise material at last. It is, everyone agrees, worth the wait. He is interrupted eleven times. His approval reaches 99%. The last 1% is the Bureaucrat, voting by post, on principle.',
        waitForClick: true,
      },
    ],
    onComplete: [{ type: 'achievement', achievement: 'raftLaunched' }, { type: 'credits' }],
  },
];
