import { useEffect, useState } from 'react';
import {
  canPromptInstall,
  detectPlatform,
  isRunningAsApp,
  onInstallAvailabilityChange,
  promptInstall,
} from '../utils/install';

const ShareIcon = () => (
  <svg className="install-inline-icon" viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M12 3v12M7.5 7.5 12 3l4.5 4.5M8 10H6.5A1.5 1.5 0 0 0 5 11.5v8A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5v-8a1.5 1.5 0 0 0-1.5-1.5H16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const STEPS = {
  ios: [
    <>Abrí esta página en <b>Safari</b>.</>,
    <>
      Tocá el botón <b>Compartir</b> <ShareIcon /> (abajo, o dentro del menú <b className="install-dots">•••</b>).
    </>,
    <>Deslizá hacia abajo y elegí <b>“Agregar a inicio”</b>.</>,
    <>Tocá <b>Agregar</b>. Va a aparecer el ícono de Fosforitos en tu pantalla.</>,
  ],
  android: [
    <>Abrí esta página en <b>Chrome</b>.</>,
    <>Tocá el menú <b>⋮</b> arriba a la derecha.</>,
    <>
      Elegí <b>“Instalar app”</b> o <b>“Agregar a la pantalla principal”</b>.
    </>,
    <>Confirmá con <b>Instalar</b>. Va a aparecer el ícono de Fosforitos en tu pantalla.</>,
  ],
};

export default function InstallGuide({ open, onClose }) {
  const [platform, setPlatform] = useState(detectPlatform);
  const [canInstall, setCanInstall] = useState(canPromptInstall);
  const installed = isRunningAsApp();

  useEffect(() => onInstallAvailabilityChange(() => setCanInstall(canPromptInstall())), []);

  return (
    <div className={`settings-drawer install-drawer ${open ? 'open' : ''}`}>
      <div className="install-inner">
        <h2 className="settings-title">Usar como app</h2>

        {installed ? (
          <p className="install-done">✓ Ya estás usando Fosforitos instalado.</p>
        ) : (
          <p className="install-intro">
            Guardalo en la pantalla de inicio y se abre a pantalla completa, como una app, y funciona sin internet.
          </p>
        )}

        <div className="settings-buttons install-tabs">
          <button
            type="button"
            className={`btn-toggle ${platform === 'ios' ? 'active' : ''}`}
            onClick={() => setPlatform('ios')}
          >
            iPhone
          </button>
          <button
            type="button"
            className={`btn-toggle ${platform === 'android' ? 'active' : ''}`}
            onClick={() => setPlatform('android')}
          >
            Android
          </button>
        </div>

        {platform === 'android' && canInstall && !installed && (
          <button type="button" className="btn-primary install-now" onClick={promptInstall}>
            Instalar ahora
          </button>
        )}

        <ol className="install-steps">
          {STEPS[platform].map((step, i) => (
            <li key={i} className="install-step">
              <span className="install-step-num">{i + 1}</span>
              <span className="install-step-text">{step}</span>
            </li>
          ))}
        </ol>

        <button className="close-settings-btn" onClick={onClose}>
          Listo
        </button>
      </div>
    </div>
  );
}
