import { readStored } from '../hooks/usePersistentState';

function hasGameInProgress(game) {
  if (game === 'truco') {
    const state = readStored('truco_score_board_state');
    return Boolean(state && (state.nosotros > 0 || state.ellos > 0));
  }
  const key = game === 'chinchon' ? 'chinchon_state' : 'escoba_state';
  const state = readStored(key);
  return Boolean(state && state.phase === 'play');
}

const GAMES = [
  {
    id: 'truco',
    name: 'Truco',
    detail: 'Nosotros vs Ellos · a 15 o 30',
    icon: (
      <div className="game-card-matches" aria-hidden="true">
        <span className="mini-match v" />
        <span className="mini-match v" />
        <span className="mini-match v" />
      </div>
    ),
  },
  {
    id: 'chinchon',
    name: 'Chinchón',
    detail: '2 a 4 jugadores · suma libre y −10',
    icon: <div className="game-card-glyph" aria-hidden="true">−10</div>,
  },
  {
    id: 'escoba',
    name: 'Escoba',
    detail: 'Escobas, velo, cartas, oro y setenta',
    icon: <div className="game-card-glyph" aria-hidden="true">15</div>,
  },
];

export default function HomeScreen({ onSelect }) {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">Anotador</h1>
      </header>

      <main className="home-screen">
        <p className="home-subtitle">Elegí el juego</p>

        <div className="home-games">
          {GAMES.map((game) => (
            <button
              key={game.id}
              type="button"
              className="game-card"
              onClick={() => onSelect(game.id)}
            >
              {game.icon}
              <span className="game-card-text">
                <span className="game-card-name">{game.name}</span>
                <span className="game-card-detail">{game.detail}</span>
              </span>
              {hasGameInProgress(game.id) && (
                <span className="game-card-badge">En curso</span>
              )}
              <span className="game-card-arrow" aria-hidden="true">›</span>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}
