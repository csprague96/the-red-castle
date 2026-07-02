import { useGame } from '../../engine/store';
import { loadFrom, newGame, toggleCrtFx } from '../../engine/effects';
import { AUTO_KEY, hasAnySave, readSave } from '../../engine/saves';

const TITLE_ART = String.raw`
                       |>
        _______________||______________
       |  _   _   _   _   _   _   _   _|
       | | | | | | | | | | | | | | | | |
    ___|_|_|_|_|_|_|_|_|_|_|_|_|_|_|_|_|___
   |#######################################|
   |##   T H E   R E D   C A S T L E    ##|
   |#######################################|
   |##   []   []    |###|    []   []    ##|
   |##   []   []    |###|    []   []    ##|
   |_______________ |###| _________________|
       a point-and-click misadventure
          in applied bureaucracy
`;

export function TitleScreen() {
  const crtFx = useGame((s) => s.ui.crtFx);
  const canContinue = hasAnySave() && readSave(AUTO_KEY) !== null;

  return (
    <div className="fullscreen-center">
      <pre className="title-logo" aria-hidden>
        {TITLE_ART}
      </pre>
      <p className="subtitle">
        The People&apos;s Republic of Grabovia requests your immediate, voluntary enthusiasm.
      </p>
      <div className="title-menu">
        <button className="big-button" onClick={newGame}>
          BEGIN ADVENTURE (Form NG-1)
        </button>
        <button className="big-button" disabled={!canContinue} onClick={() => loadFrom(AUTO_KEY)}>
          CONTINUE (Form C-2, pre-stamped)
        </button>
        <button onClick={toggleCrtFx}>CRT effects: {crtFx ? 'ON' : 'OFF'}</button>
      </div>
      <p className="subtitle">v0.1 · no rakes were harmed · some deputies were</p>
    </div>
  );
}
