import { useEffect, useRef } from 'react';

const ITEM_HEIGHT = 48;
const VISIBLE_ITEMS = 5;

// Ruleta vertical con scroll-snap. Controlada: `value` / `onChange`.
export default function NumberWheel({ min, max, value, onChange }) {
  const listRef = useRef(null);
  const numbers = [];
  for (let n = min; n <= max; n += 1) numbers.push(n);

  // Si el valor cambia desde afuera (input o tap), centramos la ruleta en él.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const currentIndex = Math.round(list.scrollTop / ITEM_HEIGHT);
    const targetIndex = Math.min(max, Math.max(min, value)) - min;
    if (currentIndex !== targetIndex) {
      list.scrollTop = targetIndex * ITEM_HEIGHT;
    }
  }, [value, min, max]);

  const handleScroll = () => {
    const list = listRef.current;
    if (!list) return;
    const index = Math.round(list.scrollTop / ITEM_HEIGHT);
    const next = Math.min(max, Math.max(min, min + index));
    if (next !== value) onChange(next);
  };

  const padding = ((VISIBLE_ITEMS - 1) / 2) * ITEM_HEIGHT;

  return (
    <div className="wheel" style={{ height: ITEM_HEIGHT * VISIBLE_ITEMS }}>
      <div className="wheel-highlight" style={{ height: ITEM_HEIGHT, top: padding }} />
      <div
        ref={listRef}
        className="wheel-list"
        onScroll={handleScroll}
        style={{ paddingTop: padding, paddingBottom: padding }}
      >
        {numbers.map((n) => {
          const distance = Math.abs(n - value);
          return (
            <button
              key={n}
              type="button"
              className={`wheel-item ${n === value ? 'selected' : ''}`}
              style={{
                height: ITEM_HEIGHT,
                opacity: Math.max(0.15, 1 - distance * 0.3),
              }}
              onClick={() => onChange(n)}
            >
              {n}
            </button>
          );
        })}
      </div>
    </div>
  );
}
