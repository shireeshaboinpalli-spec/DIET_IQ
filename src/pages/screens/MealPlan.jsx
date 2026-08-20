import { useState } from 'react';
import Icon from '../../icons/Icon';
import MealModal from '../../components/MealModal';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../context/ToastContext';
import { WEEK, TARGETS } from '../../data/mockData';
import { fmtN } from '../../utils/format';

function NbItem({ label, val }) {
  return (
    <div className="nb-item">
      <span className="nb-label">{label}</span>
      <span className="nb-val tabular">{val}</span>
    </div>
  );
}

function MealCard({ slot, label, meal, onReplace, onViewDetail }) {
  return (
    <div className="card meal-card">
      <div className="mc-top">
        <div className="tile tile-sm"><Icon name={meal.icon} /></div>
        <div className="grow">
          <span className="mc-slot">{label}<span className="mc-time">{meal.time}</span></span>
          <h3 className="mc-name">{meal.name}</h3>
          <div className="mc-portion">{meal.portion}</div>
        </div>
      </div>
      <div className="mc-body">
        <div className="flex between center">
          <div className="mc-kcal tabular">
            {meal.kcal} <span style={{ fontSize: '.75rem', color: 'var(--ink-soft)', fontFamily: "'Plus Jakarta Sans'", fontWeight: 600 }}>kcal</span>
          </div>
          <div className="mc-macros">
            <span className="macro-chip">P {meal.p}g</span>
            <span className="macro-chip">C {meal.c}g</span>
            <span className="macro-chip">F {meal.f}g</span>
          </div>
        </div>
        <div className="mc-actions">
          <button className="btn btn-outline btn-sm" onClick={() => onViewDetail(slot)}>View Details</button>
          <button className="btn btn-dark btn-sm" onClick={() => onReplace(slot)}><Icon name="i-swap" /> Replace</button>
        </div>
      </div>
    </div>
  );
}

function SnackRow({ slot, meal, onReplace }) {
  return (
    <div className="flex center between" style={{ gap: 12, padding: '10px 0', borderTop: '1px solid var(--border)' }}>
      <div className="mm-icon" style={{ width: 36, height: 36 }}><Icon name={meal.icon} /></div>
      <div className="grow" style={{ minWidth: 0 }}>
        <div className="mm-name" style={{ fontSize: '.8125rem' }}>{meal.name}</div>
        <div className="mm-time">{meal.time} · {meal.portion}</div>
      </div>
      <div className="mc-kcal tabular" style={{ fontSize: '1rem' }}>{meal.kcal}</div>
      <button className="btn-icon" aria-label="Replace" style={{ width: 34, height: 34 }} onClick={() => onReplace(slot)}>
        <Icon name="i-swap" />
      </button>
    </div>
  );
}

function SnackCard({ s1, s2, onReplace }) {
  const total = s1.kcal + s2.kcal;
  return (
    <div className="card meal-card">
      <div className="mc-top">
        <div className="tile tile-sm"><Icon name="i-food-fruit" /></div>
        <div className="grow">
          <span className="mc-slot">Snacks<span className="mc-time">total</span></span>
          <h3 className="mc-name">{total} kcal across 2 snacks</h3>
          <div className="mc-portion">Morning &amp; evening</div>
        </div>
      </div>
      <div className="mc-body" style={{ gap: 12 }}>
        <SnackRow slot="snack1" meal={s1} onReplace={onReplace} />
        <SnackRow slot="snack2" meal={s2} onReplace={onReplace} />
      </div>
    </div>
  );
}

export default function MealPlan() {
  const { day, setDay, mealForSlot, dayTotals, replaceMeal } = useApp();
  const toast = useToast();
  const [detailSlot, setDetailSlot] = useState(null);

  const b = mealForSlot(day, 'breakfast');
  const l = mealForSlot(day, 'lunch');
  const dn = mealForSlot(day, 'dinner');
  const s1 = mealForSlot(day, 'snack1');
  const s2 = mealForSlot(day, 'snack2');

  const t = dayTotals(day);
  const delta = TARGETS.kcal - t.kcal;

  function handleReplace(slot) {
    const newMeal = replaceMeal(day, slot);
    toast(`Swapped to ${newMeal.name}`);
  }

  const detailMeal = detailSlot ? mealForSlot(day, detailSlot) : null;

  return (
    <>
      <div className="screen-head">
        <div>
          <h1>Meal Plan</h1>
          <p className="sh-sub">A day at a time, matched to your budget &amp; cuisine.</p>
        </div>
      </div>

      <div className="scroll-x">
        <div className="day-tabs">
          {WEEK.map((w, i) => (
            <button
              key={w.day}
              className={`day-tab${i === day ? ' active' : ''}${w.today ? ' today' : ''}`}
              onClick={() => setDay(i)}
            >
              <div className="dt-d">{w.day}</div>
              <div className="dt-n">{w.date.split(' ')[0]}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="meal-grid">
        <MealCard slot="breakfast" label="Breakfast" meal={b} onReplace={handleReplace} onViewDetail={setDetailSlot} />
        <MealCard slot="lunch" label="Lunch" meal={l} onReplace={handleReplace} onViewDetail={setDetailSlot} />
        <SnackCard s1={s1} s2={s2} onReplace={handleReplace} />
        <MealCard slot="dinner" label="Dinner" meal={dn} onReplace={handleReplace} onViewDetail={setDetailSlot} />
      </div>

      <div className="card nutrition-bar">
        <NbItem label="Planned total" val={`${fmtN(t.kcal)} kcal`} />
        <NbItem label="Daily target" val={`${fmtN(TARGETS.kcal)} kcal`} />
        <NbItem label={delta >= 0 ? 'Remaining' : 'Over target'} val={`${delta >= 0 ? '' : '+'}${Math.abs(delta)} kcal`} />
        <NbItem label="Protein" val={`${t.p} / ${TARGETS.p} g`} />
        <NbItem label="Carbs" val={`${t.c} / ${TARGETS.c} g`} />
        <NbItem label="Fat" val={`${t.f} / ${TARGETS.f} g`} />
      </div>

      {detailMeal && (
        <MealModal
          meal={detailMeal}
          onClose={() => setDetailSlot(null)}
          onReplace={() => handleReplace(detailSlot)}
        />
      )}
    </>
  );
}
