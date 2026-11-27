import { useState } from 'react';
import { readStored } from '../hooks/usePersistentState';
import InstallGuide from './InstallGuide';
import { ChinchonIcon, EscobaIcon } from './GameIcons';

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
    icon: (
      <div className="game-card-glyph" aria-hidden="true">
        <ChinchonIcon />
      </div>
    ),
  },
  {
    id: 'escoba',
    name: 'Escoba',
    detail: 'Escobas, velo, cartas, oro y setenta',
    icon: (
      <div className="game-card-glyph" aria-hidden="true">
        <EscobaIcon />
      </div>
    ),
  },
];

export default function HomeScreen({ onSelect }) {
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-side" />
        <h1 className="app-title">Fosforitos</h1>
        <div className="header-side right">
          <button
            className="btn-icon"
            onClick={() => setIsGuideOpen(true)}
            title="Usar como app"
          >
            ☰
          </button>
        </div>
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

      <InstallGuide open={isGuideOpen} onClose={() => setIsGuideOpen(false)} />
    </div>
  );
}
