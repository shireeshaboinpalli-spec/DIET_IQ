import { useEffect, useRef } from 'react';
import Icon from '../icons/Icon';

function DetailStat({ label, val }) {
  return (
    <div className="modal-stat">
      <div className="tabular ms-val">{val}</div>
      <div className="ms-label">{label}</div>
    </div>
  );
}

export default function MealModal({ meal, onClose, onReplace }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    closeBtnRef.current?.focus();
    document.body.style.overflow = 'hidden';
    function onKey(e) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div
      className="modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="card modal-card" role="dialog" aria-modal="true" aria-label={`${meal.name} details`}>
        <div className="modal-head">
          <div className="tile tile-sm">
            <Icon name={meal.icon} />
          </div>
          <button ref={closeBtnRef} className="btn-icon" aria-label="Close" onClick={onClose}>
            <Icon name="i-x" />
          </button>
        </div>
        <div className="modal-body">
          <h3 className="font-display modal-title">{meal.name}</h3>
          <div className="modal-sub">{meal.time} · {meal.portion}</div>
          <div className="modal-stats">
            <DetailStat label="Kcal" val={meal.kcal} />
            <DetailStat label="Protein" val={`${meal.p}g`} />
            <DetailStat label="Carbs" val={`${meal.c}g`} />
            <DetailStat label="Fat" val={`${meal.f}g`} />
            <DetailStat label="Fiber" val={`${meal.fiber}g`} />
          </div>
          <button
            className="btn btn-dark btn-block"
            style={{ marginTop: 22 }}
            onClick={() => {
              onClose();
              onReplace();
            }}
          >
            <Icon name="i-swap" /> Replace This Meal
          </button>
        </div>
      </div>
    </div>
  );
}
