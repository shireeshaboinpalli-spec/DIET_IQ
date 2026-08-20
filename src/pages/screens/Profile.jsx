import { useNavigate } from 'react-router-dom';
import Icon from '../../icons/Icon';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../context/ToastContext';
import { PERSONA, PLANS } from '../../data/mockData';

function SettingsRow({ icon, title, sub }) {
  return (
    <div className="settings-row">
      <div className="sr-left">
        <span className="sr-icon"><Icon name={icon} /></span>
        <div>
          <div className="sr-title">{title}</div>
          <div className="sr-sub">{sub}</div>
        </div>
      </div>
      <Icon name="i-chevron-r" />
    </div>
  );
}

export default function Profile() {
  const navigate = useNavigate();
  const toast = useToast();
  const { selectedPlan, notifs, toggleNotif } = useApp();
  const plan = PLANS.find((p) => p.id === selectedPlan);

  return (
    <>
      <div className="screen-head">
        <div>
          <h1>Profile</h1>
          <p className="sh-sub">Your details, goals and account settings.</p>
        </div>
      </div>

      <div className="profile-layout">
        <div className="col" style={{ gap: 22 }}>
          <div className="card profile-card">
            <div className="profile-avatar">{PERSONA.initials}</div>
            <h3>{PERSONA.name}</h3>
            <div className="pc-email">{PERSONA.email}</div>
            <div className="profile-tags">
              <span className="chip" style={{ cursor: 'default' }}>Lose weight</span>
              <span className="chip" style={{ cursor: 'default' }}>Vegetarian</span>
              <span className="chip" style={{ cursor: 'default' }}>₹350/day</span>
            </div>
            <button className="btn btn-outline btn-sm btn-block" style={{ marginTop: 18 }}>
              <Icon name="i-edit" /> Edit Profile
            </button>
          </div>

          <div className="card card-pad">
            <div className="flex between center">
              <span className="panel-title" style={{ fontSize: '.9375rem' }}>Subscription</span>
              <span className="pill-status pill-good">Active</span>
            </div>
            <div style={{ marginTop: 12 }}>
              <div style={{ font: "700 1.125rem 'Unbounded'" }}>{plan.name} Plan</div>
              <div style={{ fontSize: '.8125rem', color: 'var(--ink-soft)', marginTop: 2 }}>
                {plan.price ? `₹${plan.price}/month` : 'Free, forever'}
              </div>
            </div>
            <button className="btn btn-dark btn-sm btn-block" style={{ marginTop: 16 }} onClick={() => navigate('/app/subscription')}>
              Manage Plan
            </button>
          </div>
        </div>

        <div className="col" style={{ gap: 22 }}>
          <div className="card">
            <div className="settings-section">
              <h4>Goals &amp; Diet Preferences</h4>
              <SettingsRow icon="i-target" title="Fitness goal" sub="Lose weight · target 60 kg" />
              <SettingsRow icon="i-fork" title="Diet type" sub="Vegetarian · North & South Indian" />
              <SettingsRow icon="i-shield" title="Allergies" sub="Peanuts" />
              <SettingsRow icon="i-wallet" title="Daily budget" sub="₹350 / day" />
            </div>
          </div>

          <div className="card">
            <div className="settings-section">
              <h4>Notifications</h4>
              {notifs.map((n) => (
                <div className="settings-row" key={n.key}>
                  <div className="sr-left">
                    <span className="sr-icon"><Icon name={n.icon} /></span>
                    <div>
                      <div className="sr-title">{n.title}</div>
                      <div className="sr-sub">{n.sub}</div>
                    </div>
                  </div>
                  <button
                    className={`switch${n.on ? ' on' : ''}`}
                    aria-pressed={n.on}
                    aria-label={n.title}
                    onClick={() => toggleNotif(n.key)}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="settings-section">
              <h4>Settings</h4>
              <SettingsRow icon="i-scale" title="Units" sub="Metric · cm, kg" />
              <SettingsRow icon="i-info" title="Appearance" sub="Matches your device" />
              <SettingsRow icon="i-bell" title="Help & Support" sub="FAQs, contact us" />
            </div>
            <div className="settings-section" style={{ paddingTop: 0 }}>
              <div
                className="settings-row logout-row"
                style={{ cursor: 'pointer' }}
                onClick={() => { navigate('/'); toast('Logged out'); }}
              >
                <div className="sr-left">
                  <span className="sr-icon"><Icon name="i-logout" /></span>
                  <div className="sr-title">Log Out</div>
                </div>
                <Icon name="i-chevron-r" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
