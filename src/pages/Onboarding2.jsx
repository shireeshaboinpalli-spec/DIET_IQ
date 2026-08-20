import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../icons/Icon';

const CUISINES = ['North Indian', 'South Indian', 'Continental', 'Asian'];

export default function Onboarding2() {
  const navigate = useNavigate();
  const [diet, setDiet] = useState('Vegetarian');
  const [cuisines, setCuisines] = useState(['North Indian', 'South Indian']);
  const [freq, setFreq] = useState('3 meals + 2 snacks');
  const [allergies, setAllergies] = useState(['Peanuts']);

  function toggleCuisine(c) {
    setCuisines((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]));
  }

  function removeAllergy(a) {
    setAllergies((prev) => prev.filter((x) => x !== a));
  }

  return (
    <section className="ob-wrap">
      <div className="ob-top">
        <div className="logo" style={{ fontSize: '1rem' }}>
          <span className="mark" style={{ width: 28, height: 28, borderRadius: 8 }}>
            <Icon name="i-target" style={{ width: 15, height: 15 }} />
          </span>
          DIET<span className="accent-word">IQ</span>
        </div>
        <button className="btn-ghost" style={{ font: '600 .8125rem', color: 'var(--ink-soft)' }} onClick={() => navigate('/onboarding/1')}>
          Back
        </button>
      </div>
      <div className="ob-main">
        <div className="ob-card">
          <div className="stepper" style={{ marginBottom: 26 }}>
            <span className="dot done" /><span className="dot active" />
          </div>
          <div className="ob-head">
            <span className="eyebrow">Step 2 of 2</span>
            <h2>Diet preferences</h2>
            <p>We'll match dishes and swaps to what you actually eat.</p>
          </div>

          <div className="ob-section">
            <span className="lbl">Diet type</span>
            <div className="segmented" style={{ height: 48 }}>
              {['Vegetarian', 'Eggetarian', 'Non-Veg', 'Vegan'].map((d) => (
                <button key={d} className={diet === d ? 'active' : ''} onClick={() => setDiet(d)}>{d}</button>
              ))}
            </div>
          </div>

          <div className="ob-section">
            <span className="lbl">Cuisine preference</span>
            <div className="tag-input-row">
              {CUISINES.map((c) => (
                <button key={c} className={`chip${cuisines.includes(c) ? ' active' : ''}`} onClick={() => toggleCuisine(c)}>
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="ob-section">
            <span className="lbl">Meal frequency</span>
            <div className="segmented" style={{ height: 48 }}>
              {['3 meals', '3 meals + 2 snacks', 'OMAD'].map((f) => (
                <button key={f} className={freq === f ? 'active' : ''} onClick={() => setFreq(f)}>{f}</button>
              ))}
            </div>
          </div>

          <div className="ob-section">
            <span className="lbl">Allergies &amp; intolerances</span>
            <div className="tag-input-row">
              {allergies.map((a) => (
                <span key={a} className="chip chip-tag">
                  {a}
                  <button aria-label={`Remove ${a}`} onClick={() => removeAllergy(a)}>
                    <Icon name="i-x" style={{ width: 13, height: 13 }} />
                  </button>
                </span>
              ))}
              <button className="chip chip-add">
                <Icon name="i-plus" style={{ width: 13, height: 13 }} />
                Add allergy
              </button>
            </div>
          </div>

          <div className="ob-section">
            <span className="lbl">Daily budget</span>
            <div className="field">
              <div className="unit-input">
                <input type="number" defaultValue={350} style={{ paddingLeft: 16 }} />
                <span className="unit" style={{ left: 16, right: 'auto' }}>₹</span>
              </div>
            </div>
          </div>

          <div className="ob-foot">
            <span />
            <button className="btn btn-primary" onClick={() => navigate('/generating')}>
              Generate My Plan
              <Icon name="i-spark" style={{ width: 17, height: 17 }} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
