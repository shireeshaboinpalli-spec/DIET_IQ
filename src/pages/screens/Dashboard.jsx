import { useNavigate } from 'react-router-dom';
import Icon from '../../icons/Icon';
import RingChart from '../../components/RingChart';
import { useApp } from '../../context/AppContext';
import { PERSONA, TARGETS } from '../../data/mockData';
import { clamp, fmtN } from '../../utils/format';

const MEAL_SLOTS = [
  { slot: 'breakfast', label: 'Breakfast' },
  { slot: 'snack1', label: 'Morning Snack' },
  { slot: 'lunch', label: 'Lunch' },
  { slot: 'snack2', label: 'Evening Snack' },
  { slot: 'dinner', label: 'Dinner' },
];

function MacroRow({ name, val, target, unit }) {
  const pct = clamp(Math.round((val / target) * 100), 0, 120);
  const short = val / target < 0.9;
  return (
    <div className="macro-row">
      <div className="mr-top">
        <span className="mr-name">{name}</span>
        <span className="mr-val tabular">{val} / {target} {unit}</span>
      </div>
      <div className={`meter${short ? ' short' : ''}`}>
        <i style={{ width: `${clamp(pct, 0, 100)}%` }} />
      </div>
    </div>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();
  const { dayTotals, mealForSlot, mealsDone, toggleMealDone, water, setGlass } = useApp();

  const t = dayTotals(0);
  const pct = clamp(Math.round((t.kcal / TARGETS.kcal) * 100), 0, 100);
  const bmiStatus =
    PERSONA.bmi < 18.5 ? ['Underweight', 'pill-warn']
    : PERSONA.bmi < 25 ? ['Normal', 'pill-good']
    : PERSONA.bmi < 30 ? ['Overweight', 'pill-warn']
    : ['Obese', 'pill-bad'];

  return (
    <>
      <div className="screen-head">
        <div>
          <h1>Good morning, Ananya</h1>
          <p className="sh-sub">Monday, 12 May · Day 12 of your plan</p>
        </div>
      </div>

      <div className="dash-grid">
        <div className="stat-row">
          <div className="card stat-card">
            <div className="st-top">
              <span className="st-icon"><Icon name="i-scale" /></span>
              <span className={`pill-status ${bmiStatus[1]}`}>{bmiStatus[0]}</span>
            </div>
            <div className="st-val tabular">{PERSONA.bmi}</div>
            <div className="st-label">Body Mass Index</div>
          </div>
          <div className="card stat-card">
            <div className="st-top"><span className="st-icon"><Icon name="i-flame" /></span></div>
            <div className="st-val tabular">{fmtN(PERSONA.bmr)}</div>
            <div className="st-label">BMR · kcal at rest</div>
          </div>
          <div className="card stat-card">
            <div className="st-top"><span className="st-icon"><Icon name="i-dumbbell" /></span></div>
            <div className="st-val tabular">{fmtN(PERSONA.tdee)}</div>
            <div className="st-label">TDEE · kcal with activity</div>
          </div>
        </div>

        <div className="card cal-card">
          <div className="cal-top">
            <div><span className="eyebrow">Today's Calories</span></div>
            <span className="pill-status pill-good">On track</span>
          </div>
          <div className="cal-hero">
            <div>
              <div className="cal-num tabular">{fmtN(t.kcal)}<span>/ {fmtN(TARGETS.kcal)} kcal</span></div>
              <div className="cal-target">{TARGETS.kcal - t.kcal} kcal remaining today</div>
            </div>
          </div>
          <div className="macro-list">
            <MacroRow name="Protein" val={t.p} target={TARGETS.p} unit="g" />
            <MacroRow name="Carbs" val={t.c} target={TARGETS.c} unit="g" />
            <MacroRow name="Fat" val={t.f} target={TARGETS.f} unit="g" />
          </div>
        </div>

        <div className="card ring-card">
          <span className="eyebrow">Daily Goal</span>
          <div className="ring-wrap">
            <RingChart pct={pct} size={158} stroke={10} />
            <div className="ring-center">
              <div className="rc-num tabular">{pct}%</div>
              <div className="rc-sub">of plan logged</div>
            </div>
          </div>
          <div className="streak-strip"><Icon name="i-flame" />{fmtN(PERSONA.streak)}-day streak</div>
        </div>

        <div className="card today-card">
          <div className="flex between center" style={{ marginBottom: 6 }}>
            <span className="panel-title">Today's Meals</span>
            <a
              href="#"
              className="btn-ghost"
              style={{ font: '600 .8125rem' }}
              onClick={(e) => { e.preventDefault(); navigate('/app/meal-plan'); }}
            >
              Full plan <Icon name="i-chevron-r" />
            </a>
          </div>
          {MEAL_SLOTS.map((mm) => {
            const meal = mealForSlot(0, mm.slot);
            const key = `0-${mm.slot}`;
            const done = !!mealsDone[key];
            return (
              <div className="meal-mini" key={mm.slot}>
                <div className="mm-icon"><Icon name={meal.icon} /></div>
                <div className="grow">
                  <div className="mm-name">{meal.name}</div>
                  <div className="mm-time">{mm.label} · {meal.time}</div>
                </div>
                <div className="mm-kcal tabular">{meal.kcal} kcal</div>
                <button
                  className={`mm-check${done ? ' on' : ''}`}
                  aria-label={`Mark ${meal.name} as eaten`}
                  onClick={() => toggleMealDone(key)}
                >
                  <Icon name="i-check" />
                </button>
              </div>
            );
          })}
        </div>

        <div className="card water-card">
          <span className="panel-title">Water Intake</span>
          <div className="glass-row">
            {Array.from({ length: 8 }).map((_, g) => (
              <button
                key={g}
                className={`glass${g < water ? ' filled' : ''}`}
                aria-label={`Glass ${g + 1} of 8, ${g < water ? 'filled' : 'empty'}`}
                onClick={() => setGlass(g)}
              >
                <i />
              </button>
            ))}
          </div>
          <div style={{ fontSize: '.8125rem', color: 'var(--ink-soft)' }}>
            <span className="tabular" style={{ fontWeight: 700, color: 'var(--ink)' }}>{water} of 8</span> glasses today · tap to log
          </div>
        </div>

        <div className="card ai-card">
          <span className="ai-icon"><Icon name="i-spark" /></span>
          <div className="grow">
            <h3>You're 33g under your protein target today</h3>
            <p>Add a bowl of moong dal or 100g of paneer to your evening snack to close the gap before dinner.</p>
          </div>
          <button className="btn btn-outline btn-sm" style={{ flex: 'none' }} onClick={() => navigate('/app/coach')}>
            View AI Coach
          </button>
        </div>
      </div>
    </>
  );
}
