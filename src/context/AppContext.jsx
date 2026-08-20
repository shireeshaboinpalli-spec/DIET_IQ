import { createContext, useContext, useMemo, useState } from 'react';
import { WEEK, NOTIFS_INITIAL } from '../data/mockData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [day, setDay] = useState(0);
  const [overrides, setOverrides] = useState({}); // "dayIdx-slot" -> meal object
  const [cycle, setCycle] = useState({}); // "dayIdx-slot" -> integer cycle counter
  const [mealsDone, setMealsDone] = useState({
    '0-breakfast': true,
    '0-snack1': true,
    '0-lunch': true,
    '0-snack2': false,
    '0-dinner': false,
  });
  const [water, setWater] = useState(4);
  const [groceryChecked, setGroceryChecked] = useState({});
  const [groceryView, setGroceryView] = useState('category'); // category | flat
  const [billing, setBilling] = useState('monthly');
  const [selectedPlan, setSelectedPlan] = useState('premium');
  const [progressRange, setProgressRange] = useState('weekly');
  const [chatLog, setChatLog] = useState([]);
  const [notifs, setNotifs] = useState(NOTIFS_INITIAL);

  function mealForSlot(dayIdx, slot) {
    const key = `${dayIdx}-${slot}`;
    if (overrides[key]) return overrides[key];
    return WEEK[dayIdx][slot];
  }

  function dayTotals(dayIdx) {
    const slots = ['breakfast', 'snack1', 'lunch', 'snack2', 'dinner'];
    const t = { kcal: 0, p: 0, c: 0, f: 0 };
    slots.forEach((s) => {
      const meal = mealForSlot(dayIdx, s);
      t.kcal += meal.kcal;
      t.p += meal.p;
      t.c += meal.c;
      t.f += meal.f;
    });
    return t;
  }

  function toggleMealDone(key) {
    setMealsDone((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  function toggleGroceryItem(key) {
    setGroceryChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  function setGlass(i) {
    setWater((prev) => (i + 1 === prev ? i : i + 1));
  }

  function replaceMeal(dayIdx, slot) {
    const key = `${dayIdx}-${slot}`;
    const cyc = (cycle[key] || 0) + 1;
    const pool = WEEK.map((w) => w[slot]);
    const newMeal = pool[cyc % pool.length];
    setCycle((prev) => ({ ...prev, [key]: cyc }));
    setOverrides((prev) => ({ ...prev, [key]: newMeal }));
    return newMeal;
  }

  function sendChatMessage(text, reply) {
    setChatLog((prev) => [...prev, { role: 'user', text }, { role: 'ai', text: reply }]);
  }

  function toggleNotif(key) {
    setNotifs((prev) => prev.map((n) => (n.key === key ? { ...n, on: !n.on } : n)));
  }

  const value = useMemo(
    () => ({
      day, setDay,
      overrides,
      mealsDone, toggleMealDone,
      water, setGlass,
      groceryChecked, toggleGroceryItem,
      groceryView, setGroceryView,
      billing, setBilling,
      selectedPlan, setSelectedPlan,
      progressRange, setProgressRange,
      chatLog, sendChatMessage,
      notifs, toggleNotif,
      mealForSlot, dayTotals, replaceMeal,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [day, overrides, mealsDone, water, groceryChecked, groceryView, billing, selectedPlan, progressRange, chatLog, notifs]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
