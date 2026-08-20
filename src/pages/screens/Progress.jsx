import { useState } from 'react';
import RingChart from '../../components/RingChart';
import WeightChart from '../../components/WeightChart';
import CalorieChart from '../../components/CalorieChart';
import { useApp } from '../../context/AppContext';
import { PERSONA, TARGETS, WEIGHT_SERIES, CAL_WEEK, CAL_MONTH } from '../../data/mockData';
import { fmtN } from '../../utils/format';

function PairCard({ val, label }) {
  return (
    <div className="card pair-card">
      <div className="pc-val tabular">{val}</div>
      <div className="pc-lbl">{label}</div>
    </div>
  );
}

export default function Progress() {
  const { progressRange, setProgressRange } = useApp();
  const [weightAsTable, setWeightAsTable] = useState(false);
  const [calAsTable, setCalAsTable] = useState(false);

  const lost = (PERSONA.startWeight - PERSONA.weight).toFixed(1);
  const completionPct = progressRange === 'weekly' ? 82 : 76;
  const calData = progressRange === 'weekly' ? CAL_WEEK : CAL_MONTH;
  const calRangeLabel = progressRange === 'weekly' ? 'Last 7 days' : 'Last 4 weeks';

  return (
    <>
      <div className="screen-head">
        <div>
          <h1>Progress</h1>
          <p className="sh-sub">Tracking your journey toward {PERSONA.targetWeight} kg.</p>
        </div>
        <div className="segmented" style={{ width: 200 }}>
          <button className={progressRange === 'weekly' ? 'active' : ''} onClick={() => setProgressRange('weekly')}>Weekly</button>
          <button className={progressRange === 'monthly' ? 'active' : ''} onClick={() => setProgressRange('monthly')}>Monthly</button>
        </div>
      </div>

      <div className="prog-grid">
        <PairCard val={`${PERSONA.weight} kg`} label="Current weight" />
        <PairCard val={`${PERSONA.targetWeight} kg`} label="Goal weight" />
        <PairCard val={`${lost} kg`} label="Weight lost so far" />
        <PairCard val={`${PERSONA.streak} days`} label="Logging streak" />

        <div className="card chart-card">
          <div className="chart-head">
            <div>
              <h3>Weight Trend</h3>
              <div className="ch-sub">Weekly average, last 8 weeks</div>
            </div>
            <button className="chart-toggle" onClick={() => setWeightAsTable((v) => !v)}>
              {weightAsTable ? 'View as chart' : 'View as table'}
            </button>
          </div>
          {weightAsTable ? (
            <table className="data-table">
              <thead><tr><th scope="col">Week</th><th scope="col">Date</th><th scope="col">Weight</th></tr></thead>
              <tbody>
                {WEIGHT_SERIES.map((w) => (
                  <tr key={w.label}><td>{w.label}</td><td>{w.date}</td><td className="tabular">{w.kg} kg</td></tr>
                ))}
              </tbody>
            </table>
          ) : (
            <WeightChart />
          )}
          <div className="legend-row">
            <span className="legend-item"><span className="legend-swatch line" />Your weight</span>
            <span className="legend-item"><span className="legend-swatch dash" />Goal · {PERSONA.targetWeight} kg</span>
          </div>
        </div>

        <div className="card completion-card">
          <span className="eyebrow">Goal Completion</span>
          <div className="ring-wrap">
            <RingChart pct={completionPct} size={150} stroke={10} />
            <div className="ring-center">
              <div className="rc-num tabular">{completionPct}%</div>
              <div className="rc-sub">{progressRange === 'weekly' ? 'this week' : 'this month'}</div>
            </div>
          </div>
          <p style={{ fontSize: '.8125rem', color: 'var(--ink-soft)', lineHeight: 1.5 }}>
            Based on meals logged, water intake and protein targets hit.
          </p>
        </div>

        <div className="card chart-card full">
          <div className="chart-head">
            <div>
              <h3>Calories Logged</h3>
              <div className="ch-sub">{calRangeLabel} vs. your {fmtN(TARGETS.kcal)} kcal target</div>
            </div>
            <button className="chart-toggle" onClick={() => setCalAsTable((v) => !v)}>
              {calAsTable ? 'View as chart' : 'View as table'}
            </button>
          </div>
          {calAsTable ? (
            <table className="data-table">
              <thead><tr><th scope="col">{progressRange === 'weekly' ? 'Day' : 'Week'}</th><th scope="col">Date</th><th scope="col">Calories</th></tr></thead>
              <tbody>
                {calData.map((c) => (
                  <tr key={c.label}><td>{c.label}</td><td>{c.date}</td><td className="tabular">{fmtN(c.kcal)} kcal</td></tr>
                ))}
              </tbody>
            </table>
          ) : (
            <CalorieChart range={progressRange} />
          )}
        </div>
      </div>
    </>
  );
}
