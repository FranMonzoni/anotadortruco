import { useState } from 'react';
import NumberPickerModal from './NumberPickerModal';

const ESCOBA_ITEMS = [
  { key: 'velo', label: 'Velo', hint: '7 de oro', allowTie: false },
  { key: 'cartas', label: 'Cartas', hint: 'Más cartas', allowTie: true },
  { key: 'oro', label: 'Oro', hint: 'Más oros', allowTie: true },
  { key: 'setenta', label: 'Setenta', hint: 'Mejor setenta', allowTie: true },
];

const TIE = 'tie';

function computeHandPoints(hand, playerCount) {
  return Array.from({ length: playerCount }, (_, i) => {
    let points = hand.escobas[i] ?? 0;
    ESCOBA_ITEMS.forEach(({ key }) => {
      if (hand[key] === i) points += 1;
    });
    return points;
  });
}

const emptyHand = (playerCount) => ({
  escobas: Array(playerCount).fill(0),
  velo: null,
  cartas: null,
  oro: null,
  setenta: null,
});

export default function EscobaHandSheet({ open, handNumber, players, onConfirm, onClose }) {
  const [hand, setHand] = useState(() => emptyHand(players.length));
  const [escobaPickerFor, setEscobaPickerFor] = useState(null);

  const missing = ESCOBA_ITEMS.filter(({ key }) => hand[key] === null);
  const isComplete = missing.length === 0;
  const points = computeHandPoints(hand, players.length);

  const assign = (key, value) => {
    setHand((prev) => ({ ...prev, [key]: prev[key] === value ? null : value }));
  };

  const setEscobas = (playerIndex, value) => {
    setHand((prev) => ({
      ...prev,
      escobas: prev.escobas.map((n, i) => (i === playerIndex ? value : n)),
    }));
    setEscobaPickerFor(null);
  };

  const handleConfirm = () => {
    if (!isComplete) return;
    onConfirm(points);
    setHand(emptyHand(players.length));
  };

  const handleClose = () => {
    setHand(emptyHand(players.length));
    onClose();
  };

  return (
    <div className={`hand-sheet ${open ? 'open' : ''}`}>
      <div className="hand-sheet-inner">
        <h2 className="settings-title hand-title">Mano {handNumber}</h2>

        <section className="hand-item">
          <div className="hand-item-head">
            <span className="hand-item-label">Escobas</span>
            <span className="hand-item-hint">Cada una suma 1</span>
            <span className="hand-item-check done">✓</span>
          </div>
          <div className={`escobas-grid players-${players.length}`}>
            {players.map((player, i) => (
              <button
                key={i}
                type="button"
                className={`escoba-count ${hand.escobas[i] > 0 ? 'has-value' : ''}`}
                onClick={() => setEscobaPickerFor(i)}
              >
                <span className="escoba-count-name">{player.name}</span>
                <span className="escoba-count-num">{hand.escobas[i]}</span>
              </button>
            ))}
          </div>
        </section>

        {ESCOBA_ITEMS.map((item) => (
          <section key={item.key} className="hand-item">
            <div className="hand-item-head">
              <span className="hand-item-label">{item.label}</span>
              <span className="hand-item-hint">{item.hint}</span>
              <span className={`hand-item-check ${hand[item.key] !== null ? 'done' : ''}`}>✓</span>
            </div>
            <div className="hand-choices">
              {players.map((player, i) => (
                <button
                  key={i}
                  type="button"
                  className={`btn-toggle hand-choice ${hand[item.key] === i ? 'active' : ''}`}
                  onClick={() => assign(item.key, i)}
                >
                  {player.name}
                </button>
              ))}
              {item.allowTie && (
                <button
                  type="button"
                  className={`btn-toggle hand-choice tie ${hand[item.key] === TIE ? 'active' : ''}`}
                  onClick={() => assign(item.key, TIE)}
                >
                  Empate
                </button>
              )}
            </div>
          </section>
        ))}

        <section className={`hand-result ${isComplete ? 'visible' : ''}`}>
          {isComplete ? (
            <>
              <span className="settings-label">Tantos de la mano</span>
              <div className="hand-result-list">
                {players.map((player, i) => (
                  <div key={i} className="hand-result-row">
                    <span className="hand-result-name">{player.name}</span>
                    <span className="hand-result-pts">{points[i]} pt{points[i] === 1 ? '' : 's'}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <span className="hand-missing">
              Falta: {missing.map((m) => m.label).join(', ')}
            </span>
          )}
        </section>

        <div className="hand-actions">
          <button
            type="button"
            className="btn-primary"
            disabled={!isComplete}
            onClick={handleConfirm}
          >
            Anotar mano
          </button>
          <button type="button" className="btn-toggle" onClick={handleClose}>
            Cancelar
          </button>
        </div>
      </div>

      {escobaPickerFor !== null && (
        <NumberPickerModal
          title={`Escobas de ${players[escobaPickerFor].name}`}
          min={0}
          max={10}
          initialValue={hand.escobas[escobaPickerFor]}
          confirmLabel={(value) => `${value} escoba${value === 1 ? '' : 's'}`}
          onConfirm={(value) => setEscobas(escobaPickerFor, value)}
          onCancel={() => setEscobaPickerFor(null)}
        />
      )}
    </div>
  );
}
