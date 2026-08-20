import Icon from '../../icons/Icon';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../context/ToastContext';
import { PLANS } from '../../data/mockData';
import { fmtN } from '../../utils/format';

export default function Subscription() {
  const { billing, setBilling, selectedPlan, setSelectedPlan } = useApp();
  const toast = useToast();

  function choosePlan(id) {
    setSelectedPlan(id);
    const p = PLANS.find((x) => x.id === id);
    toast(`You're on the ${p.name} plan now`);
  }

  return (
    <>
      <div className="screen-head" style={{ alignItems: 'center' }}>
        <div>
          <h1>Subscription</h1>
          <p className="sh-sub">Pick the plan that matches how hands-off you want DIETIQ to be.</p>
        </div>
        <div className="billing-toggle">
          <button className={billing === 'monthly' ? 'active' : ''} onClick={() => setBilling('monthly')}>Monthly</button>
          <button className={billing === 'annual' ? 'active' : ''} onClick={() => setBilling('annual')}>
            Annual<span className="save-badge">Save up to 44%</span>
          </button>
        </div>
      </div>

      <div className="plans-grid">
        {PLANS.map((p) => {
          const annual = billing === 'annual';
          const price = annual ? Math.round(p.priceAnnual / 12) : p.price;
          const isSelected = selectedPlan === p.id;
          const savePct = p.price ? Math.round((1 - p.priceAnnual / (p.price * 12)) * 100) : 0;
          return (
            <div key={p.id} className={`card plan-card${p.badge ? ' featured' : ''}${isSelected ? ' plan-selected' : ''}`}>
              {p.badge && <span className="plan-badge"><Icon name="i-star" /> {p.badge}</span>}
              <div className="plan-name">{p.name}</div>
              <div className="plan-desc">{p.desc}</div>
              <div className="plan-price">
                <span className="pp-num tabular">{price ? `₹${price}` : '₹0'}</span>
                <span className="pp-per">/ month</span>
              </div>
              <div className="plan-price-note">
                {annual && p.price ? `billed ₹${fmtN(p.priceAnnual)}/yr · save ${savePct}%` : (p.price ? 'billed monthly' : 'free, forever')}
              </div>
              <div className="plan-feats">
                {p.feats.map((f) => (
                  <div className="plan-feat" key={f}><Icon name="i-check" /><span>{f}</span></div>
                ))}
                {p.notFeats.map((f) => (
                  <div className="plan-feat no" key={f}><Icon name="i-x" /><span>{f}</span></div>
                ))}
              </div>
              <button
                className={`btn ${isSelected ? 'btn-dark' : 'btn-outline'} btn-block`}
                onClick={() => choosePlan(p.id)}
              >
                {isSelected ? 'Current Plan' : `Choose ${p.name}`}
              </button>
            </div>
          );
        })}
      </div>
    </>
  );
}
