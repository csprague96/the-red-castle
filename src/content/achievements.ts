import type { Achievement } from '../engine/types';

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'silverMedal',
    title: 'Congratulations! You have been awarded a Silver Medal.',
    description: '(Which is basically just 5th place, but shinier)',
    icon: '✹',
  },
  {
    id: 'participation',
    title: 'Certificate of Participation (photocopy)',
    description: 'You participated. The photocopier participated harder.',
    icon: '▭',
  },
  {
    id: 'firstRake',
    title: 'National Tradition',
    description: 'You stepped on your first rake. There will be others.',
    icon: '⸮',
  },
  {
    id: 'castleRemoved',
    title: 'Sunrise Restored',
    description: 'The Red Castle has been humanely decommissioned.',
    icon: '☀',
  },
  {
    id: 'raftLaunched',
    title: 'Bon Voyage',
    description: 'One (1) Supreme Bureaucrat, relocated safely. Umbrella drink included.',
    icon: '⛵',
  },
];
