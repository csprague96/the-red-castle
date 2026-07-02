import { useGame } from '../../engine/store';
import { quitToTitle } from '../../engine/effects';

const END_ART = String.raw`
              ~        ~         ~
        ~          _______            ~
     ~            |       |    ~
          ________|_______|________
    ~    ~                    ~
      ____
     (    )  <- one (1) Supreme Bureaucrat,
    ~~~~~~~~    relocated. happy. bureaucratizing
   ~~~~~~~~~~   the horizon as we speak.
     (yellow raft, certified seaworthy, class "Optimistic")
`;

export function CreditsScreen() {
  const game = useGame((s) => s.game);

  const count = (id: string) => game.deaths.filter((d) => d.death === id).length;
  const rakes = count('rake');
  const anvils = count('anvil');
  const hoursQueued = count('queue12h') * 12;
  const other = game.deaths.length - rakes - anvils - count('queue12h');
  const hasMedal = game.achievements.includes('silverMedal');

  return (
    <div className="fullscreen-center">
      <pre className="ascii-art" aria-hidden>
        {END_ART}
      </pre>
      <h2 className="scene-title">THE END — SUNRISE RESTORED</h2>
      <div className="injury-report">
        <div>FINAL INJURY REPORT (notarized)</div>
        <div>Rakes stepped on: {rakes}</div>
        <div>Anvils survived: {anvils}</div>
        <div>Hours queued: {hoursQueued}</div>
        <div>Miscellaneous incidents: {other}</div>
        <div>
          Medals earned:{' '}
          {hasMedal
            ? '1 (Silver. Basically 5th place, but shinier.)'
            : '0 (there was a medal. nobody told you.)'}
        </div>
      </div>
      <p className="subtitle">
        starring PRESIDENT VOLODYMYR HAHA · BORIS THE INTENSE · LOSYA THE MOOSE
        <br />
        THE BENEVOLENT STORK · and THE SUPREME BUREAUCRAT as himself
        <br />
        <br />
        written, directed, and stamped in triplicate by the
        <br />
        SUB-COMMITTEE FOR CASTLE REMOVAL
      </p>
      <button className="big-button" onClick={quitToTitle}>
        RETURN TO TITLE
      </button>
    </div>
  );
}
