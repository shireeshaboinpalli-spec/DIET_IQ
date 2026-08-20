import { useRef, useState } from 'react';
import { CAL_WEEK, CAL_MONTH, TARGETS } from '../data/mockData';
import { fmtN } from '../utils/format';

const W = 900, H = 230, padL = 10, padR = 10, padT = 18, padB = 30;

export default function CalorieChart({ range }) {
  const hostRef = useRef(null);
  const [tip, setTip] = useState(null);
  const data = range === 'weekly' ? CAL_WEEK : CAL_MONTH;

  const innerW = W - padL - padR, innerH = H - padT - padB;
  const n = data.length;
  const gap = 18;
  const barW = (innerW - gap * (n - 1)) / n;
  const target = TARGETS.kcal;
  const maxV = Math.max(...data.map((d) => d.kcal), target) * 1.12;

  const yAt = (v) => padT + (1 - v / maxV) * innerH;
  const targetY = yAt(target);

  const bars = data.map((d, i) => {
    const x = padL + i * (barW + gap);
    const y = yAt(d.kcal);
    const h = H - padB - y;
    const isToday = range === 'weekly' && d.label === 'Mon';
    const fill = isToday ? 'var(--accent-mark)' : 'var(--border-strong)';

    function activate() {
      const scaleX = hostRef.current ? hostRef.current.clientWidth / W : 1;
      setTip({ x: (x + barW / 2) * scaleX, y: y * scaleX, kcal: d.kcal, label: d.label, date: d.date });
    }

    return (
      <g key={i}>
        <rect
          x={x}
          y={y}
          width={barW}
          height={Math.max(h, 3)}
          rx="4"
          fill={fill}
          tabIndex={0}
          role="img"
          aria-label={`${d.label}, ${d.date}, ${d.kcal} kilocalories`}
          style={{ cursor: 'pointer' }}
          onMouseEnter={activate}
          onFocus={activate}
          onMouseLeave={() => setTip(null)}
          onBlur={() => setTip(null)}
        />
        {isToday && (
          <text x={x + barW / 2} y={y - 8} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink)" fontFamily="Unbounded">
            {fmtN(d.kcal)}
          </text>
        )}
        <text x={x + barW / 2} y={H - 8} textAnchor="middle" fontSize="10" fill="var(--ink-faint)" fontFamily="Plus Jakarta Sans">
          {d.label}
        </text>
      </g>
    );
  });

  return (
    <div className="chart-svg-wrap" ref={hostRef}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto' }} role="img" aria-label={`Calories logged bar chart, target ${target} kilocalories`}>
        <line x1={padL} y1={targetY} x2={W - padR} y2={targetY} stroke="var(--ink-faint)" strokeWidth="1.5" strokeDasharray="4 4" />
        <text x={W - padR} y={targetY - 7} textAnchor="end" fontSize="10" fill="var(--ink-faint)" fontFamily="Plus Jakarta Sans" fontWeight="600">
          Target {fmtN(target)} kcal
        </text>
        {bars}
      </svg>
      <div className={`chart-tooltip${tip ? ' show' : ''}`} style={tip ? { left: tip.x, top: tip.y } : undefined}>
        {tip && (
          <>
            <span className="tt-val">{fmtN(tip.kcal)} kcal</span> · {tip.label}, {tip.date}
          </>
        )}
      </div>
    </div>
  );
}
