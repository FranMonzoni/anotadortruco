import { usePersistentState } from './hooks/usePersistentState';
import HomeScreen from './components/HomeScreen';
import TrucoGame from './games/TrucoGame';
import ChinchonGame from './games/ChinchonGame';
import EscobaGame from './games/EscobaGame';

const SCREENS = ['home', 'truco', 'chinchon', 'escoba'];

export default function App() {
  const [screen, setScreen] = usePersistentState(
    'anotador_screen',
    'home',
    (value) => SCREENS.includes(value),
  );

  const goHome = () => setScreen('home');

  if (screen === 'truco') return <TrucoGame onHome={goHome} />;
  if (screen === 'chinchon') return <ChinchonGame onHome={goHome} />;
  if (screen === 'escoba') return <EscobaGame onHome={goHome} />;

  return <HomeScreen onSelect={setScreen} />;
}
