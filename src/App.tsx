import { useGame } from './engine/store';
import { CrtFrame } from './components/layout/CrtFrame';
import { GameScreen } from './components/layout/GameScreen';
import { TitleScreen } from './components/layout/TitleScreen';
import { CreditsScreen } from './components/layout/CreditsScreen';
import { CutscenePlayer } from './components/overlays/CutscenePlayer';
import { MinigameHost } from './components/overlays/MinigameHost';
import { SaveMenu } from './components/overlays/SaveMenu';
import { AchievementToast } from './components/overlays/AchievementToast';

export default function App() {
  const mode = useGame((s) => s.ui.mode);

  return (
    <CrtFrame variant={mode.kind === 'death' ? 'death' : 'normal'}>
      {mode.kind === 'title' && <TitleScreen />}
      {(mode.kind === 'explore' || mode.kind === 'dialogue') && <GameScreen />}
      {mode.kind === 'cutscene' && <CutscenePlayer kind="cutscene" id={mode.cutscene} />}
      {mode.kind === 'death' && <CutscenePlayer kind="death" id={mode.death} />}
      {mode.kind === 'minigame' && <MinigameHost />}
      {mode.kind === 'menu' && <SaveMenu />}
      {mode.kind === 'credits' && <CreditsScreen />}
      <AchievementToast />
    </CrtFrame>
  );
}
