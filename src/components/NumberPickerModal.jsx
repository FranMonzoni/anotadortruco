import { useState } from 'react';
import NumberWheel from './NumberWheel';

// Modal con ruleta + campo para escribir el número.
export default function NumberPickerModal({
  title,
  subtitle,
  min,
  max,
  initialValue,
  confirmLabel,
  onConfirm,
  onCancel,
}) {
  const [value, setValue] = useState(initialValue);
  const [text, setText] = useState(String(initialValue));

  const handleWheelChange = (next) => {
    setValue(next);
    setText(String(next));
  };

  const handleTextChange = (event) => {
    const raw = event.target.value.replace(/[^0-9]/g, '').slice(0, 3);
    setText(raw);
    if (raw === '') return;
    const parsed = Math.min(max, Math.max(min, Number(raw)));
    setValue(parsed);
  };

  const handleTextBlur = () => setText(String(value));

  const handleSubmit = (event) => {
    event.preventDefault();
    onConfirm(value);
  };

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <form
        className="modal-content picker-modal"
        onClick={(event) => event.stopPropagation()}
        onSubmit={handleSubmit}
      >
        <h2 className="picker-title">{title}</h2>
        {subtitle && <p className="picker-subtitle">{subtitle}</p>}

        <div className="picker-body">
          <NumberWheel min={min} max={max} value={value} onChange={handleWheelChange} />

          <label className="picker-input-wrap">
            <span className="settings-label">Escribir</span>
            <input
              className="picker-input"
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              value={text}
              onChange={handleTextChange}
              onBlur={handleTextBlur}
              onFocus={(event) => event.target.select()}
            />
          </label>
        </div>

        <div className="modal-actions">
          <button type="submit" className="btn-primary">
            {confirmLabel ? confirmLabel(value) : 'Aceptar'}
          </button>
          <button type="button" className="btn-toggle" onClick={onCancel}>
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}
