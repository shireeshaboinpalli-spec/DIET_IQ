import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import Icon from '../icons/Icon';
import { PERSONA } from '../data/mockData';

const NAV_ITEMS = [
  { to: '/app', end: true, icon: 'i-home', label: 'Home' },
  { to: '/app/meal-plan', icon: 'i-fork', label: 'Meal Plan' },
  { to: '/app/coach', icon: 'i-spark', label: 'AI Coach' },
  { to: '/app/grocery', icon: 'i-cart', label: 'Grocery' },
  { to: '/app/progress', icon: 'i-chart', label: 'Progress' },
  { to: '/app/profile', icon: 'i-user', label: 'Profile' },
];

const BOTTOM_ITEMS = [
  { to: '/app', end: true, icon: 'i-home', label: 'Home' },
  { to: '/app/meal-plan', icon: 'i-fork', label: 'Meals' },
  { to: '/app/coach', icon: 'i-spark', label: 'Coach' },
  { to: '/app/grocery', icon: 'i-cart', label: 'Grocery' },
  { to: '/app/progress', icon: 'i-chart', label: 'Progress' },
  { to: '/app/profile', icon: 'i-user', label: 'Profile' },
];

export default function AppShell() {
  const navigate = useNavigate();

  return (
    <div className="shell">
      <aside className="rail">
        <div className="rail-logo">
          <div className="logo">
            <span className="mark"><Icon name="i-target" style={{ width: 19, height: 19 }} /></span>
            DIET<span className="accent-word">IQ</span>
          </div>
        </div>
        <nav className="rail-nav">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `rail-link${isActive ? ' active' : ''}`}
            >
              <Icon name={item.icon} />
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="rail-upgrade">
          <h4>Go Premium</h4>
          <p>Unlock unlimited AI meal swaps &amp; grocery automation.</p>
          <button className="btn btn-primary btn-sm btn-block" onClick={() => navigate('/app/subscription')}>Upgrade</button>
        </div>
        <div className="rail-user" style={{ cursor: 'pointer' }} onClick={() => navigate('/app/profile')}>
          <div className="avatar">{PERSONA.initials}</div>
          <div className="ru-info">
            <div className="ru-name">{PERSONA.name}</div>
            <div className="ru-plan">Free Plan</div>
          </div>
        </div>
      </aside>

      <div className="topbar">
        <div className="logo" style={{ fontSize: '.9375rem' }}>
          <span className="mark" style={{ width: 28, height: 28, borderRadius: 8 }}>
            <Icon name="i-target" style={{ width: 15, height: 15 }} />
          </span>
          DIET<span className="accent-word">IQ</span>
        </div>
        <div
          className="avatar"
          style={{ width: 32, height: 32, fontSize: '.6875rem', cursor: 'pointer' }}
          onClick={() => navigate('/app/profile')}
        >
          {PERSONA.initials}
        </div>
      </div>

      <main className="main">
        <Outlet />
      </main>

      <nav className="bottom-tabs">
        {BOTTOM_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) => `bt-link${isActive ? ' active' : ''}`}
          >
            <Icon name={item.icon} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
