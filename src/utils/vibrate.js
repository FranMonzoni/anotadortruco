import { readStored } from '../hooks/usePersistentState';

// Usa la misma preferencia de vibración que se configura en el Truco.
export function vibrate(pattern) {
  const trucoState = readStored('truco_score_board_state');
  if (trucoState && trucoState.vibrateEnabled === false) return;
  if (typeof navigator !== 'undefined' && navigator.vibrate) {
    try {
      navigator.vibrate(pattern);
    } catch {
      /* vibración no disponible */
    }
  }
}
