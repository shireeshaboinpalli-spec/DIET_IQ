import { useRef, useState } from 'react';
import { WEIGHT_SERIES, PERSONA } from '../data/mockData';

const W = 640, H = 230, padL = 38, padR = 18, padT = 18, padB = 30;

export default function WeightChart() {
  const hostRef = useRef(null);
  const [tip, setTip] = useState(null);

  const vals = WEIGHT_SERIES.map((d) => d.kg).concat([PERSONA.targetWeight]);
  const min = Math.floor(Math.min(...vals)) - 0.6;
  const max = Math.ceil(Math.max(...vals)) + 0.6;
  const innerW = W - padL - padR, innerH = H - padT - padB;
  const xAt = (i) => padL + (i / (WEIGHT_SERIES.length - 1)) * innerW;
  const yAt = (v) => padT + (1 - (v - min) / (max - min)) * innerH;

  const pts = WEIGHT_SERIES.map((d, i) => [xAt(i), yAt(d.kg)]);
  const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
  const areaPath = `${linePath} L${pts[pts.length - 1][0].toFixed(1)} ${H - padB} L${pts[0][0].toFixed(1)} ${H - padB} Z`;
  const goalY = yAt(PERSONA.targetWeight);

  const grid = [0, 1, 2].map((gi) => {
    const gy = padT + (gi / 2) * innerH;
    return <line key={gi} x1={padL} y1={gy} x2={W - padR} y2={gy} stroke="var(--border)" strokeWidth="1" />;
  });

  const xlabels = WEIGHT_SERIES.map((d, i) => {
    if (i % 2 !== 0 && i !== WEIGHT_SERIES.length - 1) return null;
    return (
      <text key={i} x={xAt(i)} y={H - 8} textAnchor="middle" fontSize="10" fill="var(--ink-faint)" fontFamily="Plus Jakarta Sans">
        {d.label}
      </text>
    );
  });

  function activate(i) {
    const d = WEIGHT_SERIES[i];
    const pt = pts[i];
    const scaleX = hostRef.current ? hostRef.current.clientWidth / W : 1;
    setTip({ x: pt[0] * scaleX, y: pt[1] * scaleX, kg: d.kg, label: d.label, date: d.date });
  }

  return (
    <div className="chart-svg-wrap" ref={hostRef}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        style={{ width: '100%', height: 'auto' }}
        role="img"
        aria-label={`Weight trend line chart, from ${WEIGHT_SERIES[0].kg} to ${WEIGHT_SERIES[WEIGHT_SERIES.length - 1].kg} kilograms over 8 weeks`}
      >
        <defs>
          <linearGradient id="wfill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent-mark)" stopOpacity="0.16" />
            <stop offset="100%" stopColor="var(--accent-mark)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {grid}
        <line x1={padL} y1={goalY} x2={W - padR} y2={goalY} stroke="var(--ink-faint)" strokeWidth="1.5" strokeDasharray="4 4" />
        <text x={W - padR} y={goalY - 6} textAnchor="end" fontSize="10" fill="var(--ink-faint)" fontFamily="Plus Jakarta Sans" fontWeight="600">
          Goal {PERSONA.targetWeight} kg
        </text>
        <path d={areaPath} fill="url(#wfill)" />
        <path d={linePath} fill="none" stroke="var(--accent-mark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        {pts.map((p, i) => {
          const last = i === pts.length - 1;
          const d = WEIGHT_SERIES[i];
          return (
            <g key={i}>
              <circle
                cx={p[0]}
                cy={p[1]}
                r={last ? 5 : 4}
                fill={last ? 'var(--accent-mark)' : 'var(--surface)'}
                stroke="var(--accent-mark)"
                strokeWidth="2"
              />
              <circle
                cx={p[0]}
                cy={p[1]}
                r="12"
                fill="transparent"
                style={{ cursor: 'pointer' }}
                tabIndex={0}
                role="img"
                aria-label={`${d.label}, ${d.date}, ${d.kg} kilograms`}
                onMouseEnter={() => activate(i)}
                onFocus={() => activate(i)}
                onMouseLeave={() => setTip(null)}
                onBlur={() => setTip(null)}
              />
            </g>
          );
        })}
        <text x={pts[pts.length - 1][0]} y={pts[pts.length - 1][1] - 13} textAnchor="end" fontSize="12" fontWeight="700" fill="var(--ink)" fontFamily="Unbounded">
          {PERSONA.weight} kg
        </text>
        {xlabels}
      </svg>
      <div className={`chart-tooltip${tip ? ' show' : ''}`} style={tip ? { left: tip.x, top: tip.y } : undefined}>
        {tip && (
          <>
            <span className="tt-val">{tip.kg} kg</span> · {tip.label}, {tip.date}
          </>
        )}
      </div>
    </div>
  );
}
