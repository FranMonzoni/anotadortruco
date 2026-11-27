export default function ConfirmModal({ title, message, onConfirm, onCancel }) {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2 className="modal-winner-title">{title}</h2>
        <p className="modal-winner-subtitle">{message}</p>
        <div className="modal-actions">
          <button className="btn-primary" onClick={onConfirm}>
            Aceptar
          </button>
          <button className="btn-toggle" onClick={onCancel}>
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}
