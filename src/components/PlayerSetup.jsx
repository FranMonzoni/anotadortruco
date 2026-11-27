import { useState } from 'react';

const defaultName = (index) => `Jugador ${index + 1}`;

export default function PlayerSetup({
  title,
  initialCount = 2,
  initialNames = [],
  initialMaxPoints,
  askMaxPoints = false,
  onStart,
}) {
  const [count, setCount] = useState(initialCount);
  const [names, setNames] = useState(() =>
    [0, 1, 2, 3].map((i) => initialNames[i] ?? ''),
  );
  const [maxPoints, setMaxPoints] = useState(initialMaxPoints ?? null);

  const canStart = !askMaxPoints || maxPoints !== null;

  const handleNameChange = (index, value) => {
    setNames((prev) => prev.map((name, i) => (i === index ? value.slice(0, 14) : name)));
  };

  const handleStart = (event) => {
    event.preventDefault();
    if (!canStart) return;
    const finalNames = names
      .slice(0, count)
      .map((name, i) => name.trim() || defaultName(i));
    onStart({ names: finalNames, maxPoints });
  };

  return (
    <form className="setup-screen" onSubmit={handleStart}>
      <h2 className="settings-title">{title}</h2>

      {askMaxPoints && (
        <div className="settings-option">
          <span className="settings-label">¿A cuántos puntos?</span>
          <div className="settings-buttons">
            {[15, 30].map((points) => (
              <button
                key={points}
                type="button"
                className={`btn-toggle ${maxPoints === points ? 'active' : ''}`}
                onClick={() => setMaxPoints(points)}
              >
                A {points} pts
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="settings-option">
        <span className="settings-label">Jugadores</span>
        <div className="settings-buttons">
          {[2, 3, 4].map((n) => (
            <button
              key={n}
              type="button"
              className={`btn-toggle ${count === n ? 'active' : ''}`}
              onClick={() => setCount(n)}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      <div className="settings-option">
        <span className="settings-label">Nombres</span>
        <div className="setup-names">
          {names.slice(0, count).map((name, i) => (
            <input
              key={i}
              className="setup-name-input"
              type="text"
              value={name}
              placeholder={defaultName(i)}
              onChange={(event) => handleNameChange(i, event.target.value)}
              autoComplete="off"
            />
          ))}
        </div>
      </div>

      <button type="submit" className="btn-primary setup-start" disabled={!canStart}>
        Empezar
      </button>
    </form>
  );
}
