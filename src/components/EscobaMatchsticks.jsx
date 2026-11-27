import { MatchBox } from './Matchsticks';

// Fósforos para Escoba: hasta 15 puntos (3 casitas) punta roja;
// pasados los 15, las casitas siguientes llevan la punta verde.
export default function EscobaMatchsticks({ score, maxPoints }) {
  const shown = Math.min(score, maxPoints);
  const totalBoxes = maxPoints / 5;

  const boxes = [];
  for (let i = 0; i < totalBoxes; i += 1) {
    const boxScore = Math.max(0, Math.min(5, shown - i * 5));
    const isLatestBox = shown > i * 5 && shown <= (i + 1) * 5;
    boxes.push(
      <MatchBox
        key={i}
        count={boxScore}
        green={i >= 3}
        activeAnimation={isLatestBox && boxScore > 0}
      />,
    );
  }

  return (
    <div className="matchsticks-stage">
      <div className="matchsticks-column">{boxes.slice(0, 3)}</div>
      {totalBoxes > 3 && (
        <>
          <div className="stage-divider" />
          <div className="matchsticks-column">{boxes.slice(3)}</div>
        </>
      )}
    </div>
  );
}
