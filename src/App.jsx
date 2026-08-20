import { Routes, Route } from 'react-router-dom';
import IconSprite from './icons/IconSprite';
import { AppProvider } from './context/AppContext';
import { ToastProvider } from './context/ToastContext';
import Landing from './pages/Landing';
import Onboarding1 from './pages/Onboarding1';
import Onboarding2 from './pages/Onboarding2';
import Generating from './pages/Generating';
import AppShell from './pages/AppShell';
import Dashboard from './pages/screens/Dashboard';
import MealPlan from './pages/screens/MealPlan';
import Coach from './pages/screens/Coach';
import Grocery from './pages/screens/Grocery';
import Progress from './pages/screens/Progress';
import Subscription from './pages/screens/Subscription';
import Profile from './pages/screens/Profile';

export default function App() {
  return (
    <AppProvider>
      <ToastProvider>
        <IconSprite />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/onboarding/1" element={<Onboarding1 />} />
          <Route path="/onboarding/2" element={<Onboarding2 />} />
          <Route path="/generating" element={<Generating />} />
          <Route path="/app" element={<AppShell />}>
            <Route index element={<Dashboard />} />
            <Route path="meal-plan" element={<MealPlan />} />
            <Route path="coach" element={<Coach />} />
            <Route path="grocery" element={<Grocery />} />
            <Route path="progress" element={<Progress />} />
            <Route path="subscription" element={<Subscription />} />
            <Route path="profile" element={<Profile />} />
          </Route>
        </Routes>
      </ToastProvider>
    </AppProvider>
  );
}
