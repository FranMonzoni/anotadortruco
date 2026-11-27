// Ilustraciones de las tarjetas de inicio, con la paleta de la app
// (madera del fósforo, tiza y dorado).

const Coin = ({ cx, cy, r }) => (
  <g>
    <circle cx={cx} cy={cy} r={r} fill="url(#gi-gold)" stroke="#8a6410" strokeWidth="0.8" />
    <circle cx={cx} cy={cy} r={r * 0.62} fill="none" stroke="#8a6410" strokeWidth="0.7" />
    <circle cx={cx} cy={cy} r={r * 0.22} fill="#8a6410" />
  </g>
);

const GoldGradient = () => (
  <radialGradient id="gi-gold" cx="35%" cy="30%" r="75%">
    <stop offset="0%" stopColor="#fff1a8" />
    <stop offset="45%" stopColor="#d4af37" />
    <stop offset="100%" stopColor="#8a6410" />
  </radialGradient>
);

const Card = ({ rotate, children }) => (
  <g transform={`rotate(${rotate} 22 40)`}>
    <rect x="12" y="8" width="20" height="30" rx="2.5" fill="#fcfaf2" stroke="#d4af37" strokeWidth="1" />
    <rect x="14.5" y="10.5" width="15" height="25" rx="1.5" fill="none" stroke="#b22222" strokeWidth="0.6" opacity="0.7" />
    {children}
  </g>
);

// Chinchón: abanico de naipes españoles con el oro al frente.
export function ChinchonIcon() {
  return (
    <svg className="game-card-svg" viewBox="0 0 44 44" aria-hidden="true">
      <defs>
        <GoldGradient />
      </defs>
      <Card rotate={-24}>
        <path d="M22 16 l3 5 -3 5 -3 -5z" fill="#b22222" opacity="0.8" />
      </Card>
      <Card rotate={-8}>
        <path d="M22 15 v13 M19 18 h6" stroke="#4a2f1b" strokeWidth="1.6" strokeLinecap="round" />
      </Card>
      <Card rotate={10}>
        <Coin cx={22} cy={23} r={6.5} />
      </Card>
    </svg>
  );
}

// Escoba: una escoba de paja con mango de madera y un oro a sus pies.
export function EscobaIcon() {
  return (
    <svg className="game-card-svg" viewBox="0 0 44 44" aria-hidden="true">
      <defs>
        <GoldGradient />
        <linearGradient id="gi-wood" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#f7e1ba" />
          <stop offset="40%" stopColor="#d7a86f" />
          <stop offset="100%" stopColor="#5f3521" />
        </linearGradient>
        <linearGradient id="gi-straw" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e9c46a" />
          <stop offset="100%" stopColor="#b8860b" />
        </linearGradient>
      </defs>
      <g transform="rotate(-30 22 22)">
        {/* mango */}
        <rect x="20.3" y="0" width="3.4" height="22" rx="1.7" fill="url(#gi-wood)" />
        {/* atadura */}
        <rect x="16" y="20.5" width="12" height="4" rx="1.2" fill="#b22222" />
        {/* paja */}
        <path d="M16 24.5 L28 24.5 L35 42 Q22 45.5 9 42 Z" fill="url(#gi-straw)" stroke="#8a6410" strokeWidth="0.7" />
        <path
          d="M18 26.5 L13.5 42 M20.5 26.5 L18.5 43 M23.5 26.5 L25.5 43 M26 26.5 L30.5 42"
          stroke="#8a6410"
          strokeWidth="0.7"
          opacity="0.7"
        />
      </g>
      <Coin cx={36} cy={8} r={5.5} />
    </svg>
  );
}
