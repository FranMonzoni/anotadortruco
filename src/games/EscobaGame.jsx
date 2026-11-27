import { useState } from 'react';
import { usePersistentState } from '../hooks/usePersistentState';
import { vibrate } from '../utils/vibrate';
import PlayerSetup from '../components/PlayerSetup';
import ConfirmModal from '../components/ConfirmModal';
import EscobaMatchsticks from '../components/EscobaMatchsticks';
import EscobaHandSheet from '../components/EscobaHandSheet';

const DEFAULT_STATE = {
  phase: 'setup',
  maxPoints: null,
  players: [],
  hands: [],
};

const isValidState = (s) =>
  s &&
  (s.phase === 'setup' || s.phase === 'play') &&
  Array.isArray(s.players) &&
  Array.isArray(s.hands) &&
  (s.phase === 'setup' || s.maxPoints === 15 || s.maxPoints === 30);

function getWinner(players, maxPoints) {
  const top = Math.max(...players.map((p) => p.score));
  if (top < maxPoints) return null;
  const leaders = players.filter((p) => p.score === top);
  return leaders.length === 1 ? leaders[0] : null;
}

export default function EscobaGame({ onHome }) {
  const [state, setState] = usePersistentState('escoba_state', DEFAULT_STATE, isValidState);
  const [isHandOpen, setIsHandOpen] = useState(false);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);

  const isPlaying = state.phase === 'play';
  const winner = isPlaying ? getWinner(state.players, state.maxPoints) : null;
  const tiedAtTop =
    isPlaying &&
    !winner &&
    state.players.some((p) => p.score >= state.maxPoints);

  const handleStart = ({ names, maxPoints }) => {
    setState({
      phase: 'play',
      maxPoints,
      players: names.map((name) => ({ name, score: 0 })),
      hands: [],
    });
    vibrate([100, 50, 100]);
  };

  const handleHandConfirm = (points) => {
    setIsHandOpen(false);
    const players = state.players.map((p, i) => ({ ...p, score: p.score + points[i] }));
    vibrate(getWinner(players, state.maxPoints) ? [200, 100, 200, 100, 300] : [40, 50, 40]);
    setState((prev) => ({ ...prev, players, hands: [...prev.hands, points] }));
  };

  const handleUndo = () => {
    setState((prev) => {
      if (prev.hands.length === 0) return prev;
      const last = prev.hands[prev.hands.length - 1];
      return {
        ...prev,
        players: prev.players.map((p, i) => ({ ...p, score: p.score - (last[i] ?? 0) })),
        hands: prev.hands.slice(0, -1),
      };
    });
    vibrate([40, 40]);
  };

  const handleNewGame = () => {
    setState((prev) => ({ ...prev, phase: 'setup', hands: [] }));
    setIsResetConfirmOpen(false);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-side">
          <button className="btn-icon" onClick={onHome} title="Inicio">
            ⌂
          </button>
        </div>

        <h1 className="app-title">Escoba</h1>

        <div className="header-side right">
          {isPlaying && (
            <button
              className="btn-icon"
              onClick={handleUndo}
              disabled={state.hands.length === 0}
              title="Deshacer última mano"
            >
              ↶
            </button>
          )}
        </div>
      </header>

      {!isPlaying && (
        <PlayerSetup
          title="Nueva partida"
          askMaxPoints
          initialCount={state.players.length || 2}
          initialNames={state.players.map((p) => (/^Jugador \d$/.test(p.name) ? '' : p.name))}
          initialMaxPoints={state.maxPoints}
          onStart={handleStart}
        />
      )}

      {isPlaying && (
        <>
          <div className="escoba-meta">
            <span>A {state.maxPoints} pts</span>
            <span>·</span>
            <span>Mano {state.hands.length + 1}</span>
          </div>

          <main className={`playboard escoba-board players-${state.players.length}`}>
            {state.players.map((player, i) => (
              <div key={i} className="team-panel escoba-panel">
                <div className="team-header">
                  <h2 className="team-name escoba-name">{player.name}</h2>
                  <div className="team-score-num">{player.score} pts</div>
                </div>
                <div className="team-header-divider" />
                <div className="score-area escoba-score-area">
                  <EscobaMatchsticks score={player.score} maxPoints={state.maxPoints} />
                </div>
              </div>
            ))}
          </main>

          {tiedAtTop && (
            <div className="escoba-tie-note">Empate en la punta: se juega otra mano</div>
          )}

          <footer className="app-footer escoba-footer">
            <button className="btn-new-game" onClick={() => setIsResetConfirmOpen(true)}>
              Nuevo
            </button>
            <button className="btn-primary escoba-hand-btn" onClick={() => setIsHandOpen(true)}>
              Anotar mano
            </button>
          </footer>

          <EscobaHandSheet
            key={state.hands.length}
            open={isHandOpen}
            handNumber={state.hands.length + 1}
            players={state.players}
            onConfirm={handleHandConfirm}
            onClose={() => setIsHandOpen(false)}
          />
        </>
      )}

      {winner && (
        <div className="modal-overlay">
          <div className="modal-content">
            <span className="modal-trophy" role="img" aria-label="Trofeo">🏆</span>
            <h2 className="modal-winner-title">¡Ganó {winner.name}!</h2>
            <div className="winner-standings">
              {[...state.players]
                .sort((a, b) => b.score - a.score)
                .map((p, i) => (
                  <div key={i} className="hand-result-row">
                    <span className="hand-result-name">{p.name}</span>
                    <span className="hand-result-pts">{p.score} pts</span>
                  </div>
                ))}
            </div>
            <div className="modal-actions">
              <button className="btn-primary" onClick={handleNewGame}>
                Nueva Partida
              </button>
              <button className="btn-toggle" onClick={handleUndo}>
                Deshacer última mano
              </button>
            </div>
          </div>
        </div>
      )}

      {isResetConfirmOpen && (
        <ConfirmModal
          title="¿Nuevo partido?"
          message="Se borran los puntos de todos los jugadores."
          onConfirm={handleNewGame}
          onCancel={() => setIsResetConfirmOpen(false)}
        />
      )}
    </div>
  );
}
