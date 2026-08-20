import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../icons/Icon';

const ACTIVITY_LEVELS = [
  { key: 'sedentary', title: 'Sedentary', sub: 'Little to no exercise' },
  { key: 'moderate', title: 'Moderate', sub: 'Exercise 3–5 days / week' },
  { key: 'active', title: 'Very Active', sub: 'Exercise 6–7 days / week' },
];

export default function Onboarding1() {
  const navigate = useNavigate();
  const [activity, setActivity] = useState('moderate');
  const [goal, setGoal] = useState('Lose');

  return (
    <section className="ob-wrap">
      <div className="ob-top">
        <div className="logo" style={{ fontSize: '1rem' }}>
          <span className="mark" style={{ width: 28, height: 28, borderRadius: 8 }}>
            <Icon name="i-target" style={{ width: 15, height: 15 }} />
          </span>
          DIET<span className="accent-word">IQ</span>
        </div>
        <button className="btn-ghost" style={{ font: '600 .8125rem', color: 'var(--ink-soft)' }}>Save &amp; exit</button>
      </div>
      <div className="ob-main">
        <div className="ob-card">
          <div className="stepper" style={{ marginBottom: 26 }}>
            <span className="dot active" /><span className="dot" />
          </div>
          <div className="ob-head">
            <span className="eyebrow">Step 1 of 2</span>
            <h2>Tell us about you</h2>
            <p>This grounds every calorie and macro calculation DIETIQ makes.</p>
          </div>

          <div className="ob-section">
            <span className="lbl">Full name</span>
            <div className="field"><input type="text" defaultValue="Ananya Rao" placeholder="Your name" /></div>
          </div>

          <div className="ob-section ob-grid2">
            <div className="field"><label>Age</label><input type="number" defaultValue={27} /></div>
            <div className="field">
              <label>Gender</label>
              <div className="select-wrap">
                <select defaultValue="Female">
                  <option>Female</option>
                  <option>Male</option>
                  <option>Other</option>
                </select>
                <Icon name="i-chevron-d" />
              </div>
            </div>
          </div>

          <div className="ob-section ob-grid2">
            <div className="field">
              <label>Height</label>
              <div className="unit-input"><input type="number" defaultValue={163} /><span className="unit">cm</span></div>
            </div>
            <div className="field">
              <label>Weight</label>
              <div className="unit-input"><input type="number" defaultValue={68} /><span className="unit">kg</span></div>
            </div>
          </div>

          <div className="ob-section">
            <span className="lbl">Activity level</span>
            <div className="col" style={{ gap: 10 }}>
              {ACTIVITY_LEVELS.map((lvl) => (
                <div
                  key={lvl.key}
                  className={`radio-card${activity === lvl.key ? ' active' : ''}`}
                  onClick={() => setActivity(lvl.key)}
                >
                  <span className="radio-dot" />
                  <div>
                    <div className="rc-title">{lvl.title}</div>
                    <div className="rc-sub">{lvl.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="ob-section ob-grid2">
            <div className="field">
              <label>Fitness goal</label>
              <div className="segmented" style={{ height: 48 }}>
                {['Lose', 'Maintain', 'Gain'].map((g) => (
                  <button key={g} className={goal === g ? 'active' : ''} onClick={() => setGoal(g)}>{g}</button>
                ))}
              </div>
            </div>
            <div className="field">
              <label>Target weight</label>
              <div className="unit-input"><input type="number" defaultValue={60} /><span className="unit">kg</span></div>
            </div>
          </div>

          <div className="ob-foot">
            <span />
            <button className="btn btn-primary" onClick={() => navigate('/onboarding/2')}>
              Continue
              <Icon name="i-chevron-r" style={{ width: 17, height: 17 }} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
