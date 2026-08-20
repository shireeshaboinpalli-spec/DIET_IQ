import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../icons/Icon';

const STEPS = [
  'Calculating BMR & TDEE',
  'Setting calorie & macro targets',
  'Matching dishes to your cuisine',
  'Removing peanuts, optimizing cost',
  'Finalizing your 7-day plan',
];

export default function Generating() {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(-1);
  const [doneCount, setDoneCount] = useState(0);

  useEffect(() => {
    let i = 0;
    let cancelled = false;

    function step() {
      if (cancelled) return;
      if (i > 0) setDoneCount(i);
      if (i >= STEPS.length) {
        setActiveIndex(-1);
        setTimeout(() => {
          if (!cancelled) navigate('/app', { replace: true });
        }, 500);
        return;
      }
      setActiveIndex(i);
      i++;
      setTimeout(step, 620);
    }
    step();

    return () => {
      cancelled = true;
    };
  }, [navigate]);

  return (
    <section className="gen-wrap">
      <div className="gen-card">
        <div className="gen-orb"><Icon name="i-spark" /></div>
        <h2>Building your plan…</h2>
        <p>Matching foods to your goal, cuisine and ₹350 daily budget.</p>
        <div className="gen-list">
          {STEPS.map((label, i) => {
            const done = i < doneCount;
            const active = i === activeIndex;
            return (
              <div key={label} className={`gen-item${done ? ' done' : ''}${active ? ' active' : ''}`}>
                <span className="gi-dot">
                  {done && <Icon name="i-check" />}
                  {active && <span className="gi-pulse" />}
                </span>
                {label}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
