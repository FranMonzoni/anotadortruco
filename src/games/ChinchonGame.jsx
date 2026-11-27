import { useRef, useState } from 'react';
import { usePersistentState } from '../hooks/usePersistentState';
import { vibrate } from '../utils/vibrate';
import PlayerSetup from '../components/PlayerSetup';
import NumberPickerModal from '../components/NumberPickerModal';
import ConfirmModal from '../components/ConfirmModal';

// Quien llega a este puntaje queda afuera.
const LOSE_AT = 101;

const DEFAULT_STATE = {
  phase: 'setup',
  players: [],
  history: [],
};

const isValidState = (s) =>
  s && (s.phase === 'setup' || s.phase === 'play') && Array.isArray(s.players) && Array.isArray(s.history);

const isOut = (player) => player.score >= LOSE_AT;

export default function ChinchonGame({ onHome }) {
  const [state, setState] = usePersistentState('chinchon_state', DEFAULT_STATE, isValidState);
  const [pickerFor, setPickerFor] = useState(null);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);
  const [bubbles, setBubbles] = useState([]);
  const bubbleId = useRef(0);

  const players = state.players;
  const activePlayers = players.filter((p) => !isOut(p));
  // Puntaje con el que se cuela un eliminado: el del jugador en juego con más puntos.
  const reentryScore = activePlayers.length > 0 ? Math.max(...activePlayers.map((p) => p.score)) : null;
  const canReenter = (player) => isOut(player) && !player.reentered && reentryScore !== null;

  const isPlaying = state.phase === 'play';
  const winner = isPlaying && players.length > 1 && activePlayers.length === 1 ? activePlayers[0] : null;

  const showBubble = (playerIndex, text, negative) => {
    const id = bubbleId.current;
    bubbleId.current += 1;
    setBubbles((prev) => [...prev, { id, playerIndex, text, negative }]);
    setTimeout(() => setBubbles((prev) => prev.filter((b) => b.id !== id)), 600);
  };

  // Guarda una foto de los jugadores antes de cada cambio para poder deshacer.
  const updatePlayers = (updater) => {
    setState((prev) => ({
      ...prev,
      players: updater(prev.players),
      history: [...prev.history, prev.players],
    }));
  };

  const applyDelta = (playerIndex, delta) => {
    const player = players[playerIndex];
    const newScore = player.score + delta;
    updatePlayers((prev) =>
      prev.map((p, i) => (i === playerIndex ? { ...p, score: p.score + delta } : p)),
    );

    if (!isOut(player) && newScore >= LOSE_AT) {
      vibrate([200, 100, 200, 100, 300]);
    } else {
      vibrate(delta < 0 ? 80 : 40);
    }
  };

  const handleStart = ({ names }) => {
    setState({
      phase: 'play',
      players: names.map((name) => ({ name, score: 0, reentered: false })),
      history: [],
    });
    vibrate([100, 50, 100]);
  };

  const handleMinusTen = (playerIndex) => {
    applyDelta(playerIndex, -10);
    showBubble(playerIndex, '−10', true);
  };

  const handleAdd = (amount) => {
    const playerIndex = pickerFor;
    setPickerFor(null);
    if (amount <= 0) return;
    applyDelta(playerIndex, amount);
    showBubble(playerIndex, `+${amount}`, false);
  };

  const handleReenter = (playerIndex) => {
    if (!canReenter(players[playerIndex])) return;
    updatePlayers((prev) =>
      prev.map((p, i) => (i === playerIndex ? { ...p, score: reentryScore, reentered: true } : p)),
    );
    vibrate([60, 40, 60]);
  };

  const handleUndo = () => {
    setState((prev) => {
      const last = prev.history[prev.history.length - 1];
      if (!Array.isArray(last)) return prev;
      return {
        ...prev,
        players: last,
        history: prev.history.slice(0, -1),
      };
    });
    vibrate([40, 40]);
  };

  const handleConfirmReset = () => {
    setState((prev) => ({ ...prev, phase: 'setup', history: [] }));
    setIsResetConfirmOpen(false);
  };

  const canUndo = Array.isArray(state.history[state.history.length - 1]);

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-side">
          <button className="btn-icon" onClick={onHome} title="Inicio">
            ⌂
          </button>
        </div>

        <h1 className="app-title">Chinchón</h1>

        <div className="header-side right">
          {isPlaying && (
            <button
              className="btn-icon"
              onClick={handleUndo}
              disabled={!canUndo}
              title="Deshacer"
            >
              ↶
            </button>
          )}
        </div>
      </header>

      {!isPlaying && (
        <PlayerSetup
          title="Nueva partida"
          initialCount={players.length || 2}
          initialNames={players.map((p) => (/^Jugador \d$/.test(p.name) ? '' : p.name))}
          onStart={handleStart}
        />
      )}

      {isPlaying && (
        <>
          <div className="escoba-meta">
            <span>Pierde a {LOSE_AT}</span>
            <span>·</span>
            <span>Se cuela una vez</span>
          </div>

          <main className={`chinchon-board players-${players.length}`}>
            {players.map((player, i) => {
              const out = isOut(player);
              return (
                <section key={i} className={`chinchon-row ${out ? 'out' : ''}`}>
                  <div className="chinchon-info">
                    <h2 className="chinchon-name">
                      {player.name}
                      {player.reentered && !out && <span className="chinchon-tag">Colado</span>}
                      {out && <span className="chinchon-tag out">Afuera</span>}
                    </h2>
                    <div className="chinchon-score">{player.score}</div>
                    {!out && player.score >= LOSE_AT - 25 && (
                      <div className="chinchon-danger">Le faltan {LOSE_AT - player.score}</div>
                    )}
                  </div>

                  {!out && (
                    <div className="chinchon-actions">
                      <button
                        type="button"
                        className="round-btn minus"
                        onClick={() => handleMinusTen(i)}
                        aria-label={`Restar 10 a ${player.name}`}
                      >
                        −10
                      </button>
                      <button
                        type="button"
                        className="round-btn plus"
                        onClick={() => setPickerFor(i)}
                        aria-label={`Sumar a ${player.name}`}
                      >
                        +
                      </button>
                    </div>
                  )}

                  {out && canReenter(player) && !winner && (
                    <button
                      type="button"
                      className="btn-reenter"
                      onClick={() => handleReenter(i)}
                    >
                      Colarse
                      <span className="btn-reenter-pts">con {reentryScore}</span>
                    </button>
                  )}

                  {out && player.reentered && (
                    <span className="chinchon-no-reentry">Ya se coló</span>
                  )}

                  {bubbles
                    .filter((b) => b.playerIndex === i)
                    .map((b) => (
                      <span
                        key={b.id}
                        className={`point-bubble ${b.negative ? 'negative' : ''}`}
                        style={{ left: '35%', top: '50%' }}
                      >
                        {b.text}
                      </span>
                    ))}
                </section>
              );
            })}
          </main>

          <footer className="app-footer">
            <button className="btn-new-game" onClick={() => setIsResetConfirmOpen(true)}>
              Nuevo Partido
            </button>
          </footer>
        </>
      )}

      {pickerFor !== null && (
        <NumberPickerModal
          title={`Sumar a ${players[pickerFor].name}`}
          subtitle={`Total actual: ${players[pickerFor].score} · pierde a ${LOSE_AT}`}
          min={0}
          max={100}
          initialValue={0}
          confirmLabel={(value) => `Sumar +${value}`}
          onConfirm={handleAdd}
          onCancel={() => setPickerFor(null)}
        />
      )}

      {winner && (
        <div className="modal-overlay">
          <div className="modal-content">
            <span className="modal-trophy" role="img" aria-label="Trofeo">🏆</span>
            <h2 className="modal-winner-title">¡Ganó {winner.name}!</h2>
            <div className="winner-standings">
              {[...players]
                .sort((a, b) => a.score - b.score)
                .map((p, i) => (
                  <div key={i} className="hand-result-row">
                    <span className="hand-result-name">{p.name}</span>
                    <span className={`hand-result-pts ${isOut(p) ? 'out' : ''}`}>{p.score}</span>
                  </div>
                ))}
            </div>
            <div className="modal-actions">
              {players.map((p, i) =>
                canReenter(p) ? (
                  <button key={i} className="btn-toggle btn-reenter-modal" onClick={() => handleReenter(i)}>
                    Se cuela {p.name} con {reentryScore}
                  </button>
                ) : null,
              )}
              <button className="btn-primary" onClick={handleConfirmReset}>
                Nueva Partida
              </button>
              <button className="btn-toggle" onClick={handleUndo}>
                Deshacer último
              </button>
            </div>
          </div>
        </div>
      )}

      {isResetConfirmOpen && (
        <ConfirmModal
          title="¿Nuevo partido?"
          message="Se borran los tantos de todos los jugadores."
          onConfirm={handleConfirmReset}
          onCancel={() => setIsResetConfirmOpen(false)}
        />
      )}
    </div>
  );
}
