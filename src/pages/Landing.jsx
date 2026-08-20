import { useNavigate } from 'react-router-dom';
import Icon from '../icons/Icon';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <section className="landing">
      <nav className="landing-nav">
        <div className="logo">
          <span className="mark">
            <Icon name="i-target" style={{ width: 19, height: 19 }} />
          </span>
          DIET<span className="accent-word">IQ</span>
        </div>
        <div className="links">
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#" onClick={(e) => { e.preventDefault(); navigate('/app'); }}>Log In</a>
          <button className="btn btn-primary btn-sm" onClick={() => navigate('/onboarding/1')}>Get Started</button>
        </div>
      </nav>

      <div className="hero">
        <div className="hero-copy">
          <span className="eyebrow">
            <Icon name="i-spark" style={{ width: 14, height: 14 }} />
            AI Nutrition &amp; Fitness Coach
          </span>
          <h1>Your body. Your budget.<br />One smart <em>plan</em>.</h1>
          <p className="sub">
            DIETIQ turns your goals, allergies, and grocery budget into a daily meal plan you'll actually follow — with
            automatic swaps when something doesn't fit, and a shopping list ready before you are.
          </p>
          <div className="hero-cta">
            <button className="btn btn-primary" onClick={() => navigate('/onboarding/1')}>
              Get Started Free
              <Icon name="i-chevron-r" style={{ width: 17, height: 17 }} />
            </button>
            <button className="btn btn-outline" onClick={() => navigate('/app')}>Log In</button>
          </div>
          <p className="hero-note">No card required · Plan ready in under 2 minutes</p>
          <div className="proof-row">
            <div>
              <div className="p-num tabular">±3%</div>
              <div className="p-label">avg. variance from your kcal target</div>
            </div>
            <div>
              <div className="p-num tabular">₹295</div>
              <div className="p-label">avg. saved per week</div>
            </div>
            <div>
              <div className="p-num tabular">100%</div>
              <div className="p-label">allergy-safe substitutions</div>
            </div>
          </div>
        </div>
        <div className="hero-preview">
          <div className="preview-card">
            <div className="pc-top">
              <div>
                <div className="pc-user">Good morning, Ananya</div>
                <div className="pc-sub">Monday, 12 May</div>
              </div>
              <div className="preview-avatar">AR</div>
            </div>
            <div className="preview-stats">
              <div className="ps"><div className="v tabular">25.6</div><div className="l">BMI</div></div>
              <div className="ps"><div className="v tabular">2,175</div><div className="l">TDEE kcal</div></div>
              <div className="ps"><div className="v tabular">1,850</div><div className="l">Target kcal</div></div>
            </div>
            <div className="preview-ring-row">
              <svg width="52" height="52" viewBox="0 0 52 52">
                <circle cx="26" cy="26" r="22" fill="none" stroke="rgba(255,255,255,.15)" strokeWidth="5" />
                <circle
                  cx="26" cy="26" r="22" fill="none" stroke="#AEE034" strokeWidth="5" strokeLinecap="round"
                  strokeDasharray="138" strokeDashoffset="26" transform="rotate(-90 26 26)"
                />
              </svg>
              <div>
                <div style={{ font: '700 .875rem "Unbounded"' }}>1,690 / 1,850 kcal</div>
                <div style={{ fontSize: '.75rem', color: '#AEB9D4', marginTop: 2 }}>91% of today's target logged</div>
              </div>
            </div>
            <div className="preview-meal-row">
              <span>Grilled Paneer Tikka &amp; Roti</span>
              <span className="tabular">560 kcal</span>
            </div>
          </div>
          <div className="preview-badge">
            <Icon name="i-shield" style={{ width: 20, height: 20 }} />
            <div>
              <div className="t1">Peanut-free, verified</div>
              <div className="t2">swapped automatically</div>
            </div>
          </div>
        </div>
      </div>

      <div className="value-section" id="features">
        <div className="value-head">
          <h2>Nutrition science, without the guesswork.</h2>
          <p>Three rules run under every plan DIETIQ builds — so what you see is never a generic template.</p>
        </div>
        <div className="value-grid">
          <div className="value-card">
            <span className="vi"><Icon name="i-target" style={{ width: 22, height: 22, stroke: 'var(--accent)' }} /></span>
            <h3>Personalized Plans</h3>
            <p>Calories and macros calculated from your body, goal, and activity level — recalculated the moment anything changes.</p>
          </div>
          <div className="value-card">
            <span className="vi"><Icon name="i-wallet" style={{ width: 22, height: 22, stroke: 'var(--accent)' }} /></span>
            <h3>Budget-Smart</h3>
            <p>Every plan is optimized to your daily budget, with itemized grocery costs shown down to the rupee.</p>
          </div>
          <div className="value-card">
            <span className="vi"><Icon name="i-shield" style={{ width: 22, height: 22, stroke: 'var(--accent)' }} /></span>
            <h3>Safe by Design</h3>
            <p>Allergies and dislikes are hard rules, not suggestions. When a food is excluded, we substitute it — and tell you why.</p>
          </div>
        </div>
      </div>

      <div className="cta-band" id="pricing">
        <div className="cta-inner">
          <div>
            <h2>Ready to stop guessing what to eat?</h2>
            <p>Build your first plan free — no credit card, cancel anytime.</p>
          </div>
          <button className="btn btn-primary" onClick={() => navigate('/onboarding/1')}>
            Get Started Free
            <Icon name="i-chevron-r" style={{ width: 17, height: 17 }} />
          </button>
        </div>
      </div>

      <footer className="landing-footer">
        <div className="logo" style={{ fontSize: '.9375rem' }}>
          <span className="mark" style={{ width: 26, height: 26, borderRadius: 8 }}>
            <Icon name="i-target" style={{ width: 14, height: 14 }} />
          </span>
          DIET<span className="accent-word">IQ</span>
        </div>
        <span className="fl-tag">Gym · Diet · Better You</span>
        <div className="fl-links"><span>Privacy</span><span>Terms</span><span>Contact</span></div>
      </footer>
    </section>
  );
}
