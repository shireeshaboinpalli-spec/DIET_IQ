export const PERSONA = {
  name: 'Ananya Rao',
  initials: 'AR',
  email: 'ananya.rao@gmail.com',
  age: 27,
  gender: 'Female',
  height: 163,
  weight: 65.1,
  startWeight: 68,
  targetWeight: 60,
  bmi: 25.6,
  bmr: 1403,
  tdee: 2175,
  kcalTarget: 1850,
  proteinTarget: 100,
  carbTarget: 230,
  fatTarget: 58,
  streak: 12,
  budget: 350,
};

export const TARGETS = { kcal: 1850, p: 100, c: 230, f: 58 };

function m(name, time, kcal, p, c, f, fiber, portion, icon) {
  return { name, time, kcal, p, c, f, fiber, portion, icon };
}

export const WEEK = [
  {
    day: 'Mon', date: '12 May', today: true,
    breakfast: m('Vegetable Poha with Sprouts & Roasted Chana', '7:30 am', 320, 9, 58, 6, 4, '1.5 cups', 'i-food-poha'),
    snack1: m('Buttermilk with Roasted Chana', '10:30 am', 150, 6, 10, 9, 2, '1 glass + small bowl', 'i-drop'),
    lunch: m('Dal Tadka, Brown Rice, Mixed Veg Sabzi & Cucumber Raita', '1:00 pm', 520, 18, 78, 14, 9, '1 bowl each', 'i-food-dal'),
    snack2: m('Roasted Makhana & Green Tea', '4:30 pm', 140, 4, 18, 6, 2, '1 cup', 'i-food-dal'),
    dinner: m('Grilled Paneer Tikka, Roti (2) & Sautéed Spinach', '8:00 pm', 560, 30, 58, 20, 7, '1 plate', 'i-food-paneer'),
  },
  {
    day: 'Tue', date: '13 May', today: false,
    breakfast: m('Moong Dal Cheela with Mint Chutney', '7:30 am', 310, 14, 40, 9, 5, '2 cheelas', 'i-food-chilla'),
    snack1: m('Sliced Papaya Bowl', '10:30 am', 90, 1, 22, 0, 3, '1 bowl', 'i-food-fruit'),
    lunch: m('Rajma, Steamed Rice & Beetroot Salad', '1:00 pm', 540, 16, 88, 10, 11, '1 bowl each', 'i-food-dal'),
    snack2: m('Sprouts Chaat', '4:30 pm', 160, 8, 24, 3, 6, '1 cup', 'i-food-dal'),
    dinner: m('Vegetable Khichdi with Ghee & Curd', '8:00 pm', 480, 14, 72, 14, 6, '1.5 cups', 'i-food-khichdi'),
  },
  {
    day: 'Wed', date: '14 May', today: false,
    breakfast: m('Vegetable Upma with Coconut Chutney', '7:30 am', 300, 8, 50, 8, 4, '1.5 cups', 'i-food-khichdi'),
    snack1: m('Roasted Chana (peanut-free)', '10:30 am', 130, 7, 16, 4, 4, 'small bowl', 'i-food-dal'),
    lunch: m('Chole, Jeera Rice & Onion Salad', '1:00 pm', 560, 17, 90, 12, 10, '1 bowl each', 'i-food-dal'),
    snack2: m('Buttermilk with Roasted Cumin', '4:30 pm', 60, 3, 6, 2, 0, '1 glass', 'i-drop'),
    dinner: m('Paneer Bhurji, Roti (2) & Salad', '8:00 pm', 540, 28, 50, 22, 6, '1 plate', 'i-food-paneer'),
  },
  {
    day: 'Thu', date: '15 May', today: false,
    breakfast: m('Idli (4) with Sambar & Coconut Chutney', '7:30 am', 340, 11, 60, 7, 5, '4 pieces', 'i-food-idli'),
    snack1: m('Mixed Fruit Bowl', '10:30 am', 110, 1, 27, 0, 4, '1 bowl', 'i-food-fruit'),
    lunch: m('Moong Dal, Brown Rice & Lauki Sabzi', '1:00 pm', 500, 19, 80, 9, 10, '1 bowl each', 'i-food-dal'),
    snack2: m('Roasted Makhana', '4:30 pm', 120, 4, 16, 5, 2, '1 cup', 'i-food-dal'),
    dinner: m('Vegetable Dalia with Curd', '8:00 pm', 460, 14, 74, 10, 7, '1.5 cups', 'i-food-khichdi'),
  },
  {
    day: 'Fri', date: '16 May', today: false,
    breakfast: m('Besan Chilla with Tomato Chutney', '7:30 am', 320, 15, 36, 12, 5, '2 chillas', 'i-food-chilla'),
    snack1: m('Buttermilk', '10:30 am', 60, 3, 6, 2, 0, '1 glass', 'i-drop'),
    lunch: m('Kadhi Pakora, Steamed Rice & Bhindi Sabzi', '1:00 pm', 560, 16, 86, 16, 8, '1 bowl each', 'i-food-dal'),
    snack2: m('Roasted Chana & Green Tea', '4:30 pm', 130, 7, 16, 4, 4, 'small bowl', 'i-food-dal'),
    dinner: m('Paneer Tikka Wrap (Whole Wheat) & Salad', '8:00 pm', 540, 26, 56, 20, 8, '1 wrap', 'i-food-wrap'),
  },
  {
    day: 'Sat', date: '17 May', today: false,
    breakfast: m('Vegetable Dosa with Sambar', '7:30 am', 350, 10, 58, 9, 5, '1 dosa', 'i-food-dosa'),
    snack1: m('Sliced Guava', '10:30 am', 70, 1, 17, 0, 5, '1 medium', 'i-food-fruit'),
    lunch: m('Dal Makhani (light), Roti (2) & Salad', '1:00 pm', 560, 20, 68, 18, 9, '1 plate', 'i-food-dal'),
    snack2: m('Sprouts Chaat', '4:30 pm', 160, 8, 24, 3, 6, '1 cup', 'i-food-dal'),
    dinner: m('Grilled Cottage Cheese Steaks, Broccoli & Quinoa', '8:00 pm', 480, 28, 42, 18, 7, '1 plate', 'i-food-cheese'),
  },
  {
    day: 'Sun', date: '18 May', today: false,
    breakfast: m('Stuffed Aloo Paratha with Curd', '7:30 am', 380, 10, 56, 12, 5, '1 paratha', 'i-food-roti'),
    snack1: m('Roasted Chana', '10:30 am', 130, 7, 16, 4, 4, 'small bowl', 'i-food-dal'),
    lunch: m('Vegetable Pulao, Raita & Papad', '1:00 pm', 540, 14, 86, 14, 7, '1 bowl each', 'i-food-pulao'),
    snack2: m('Buttermilk', '4:30 pm', 60, 3, 6, 2, 0, '1 glass', 'i-drop'),
    dinner: m('Palak Paneer, Roti (2) & Salad', '8:00 pm', 560, 26, 54, 22, 7, '1 plate', 'i-food-paneer'),
  },
];

export const GROCERY = [
  { name: 'Grains & Cereals', icon: 'i-food-roti', items: [
    { name: 'Brown rice', qty: '2 kg', price: 180 },
    { name: 'Poha (flattened rice)', qty: '500 g', price: 45 },
    { name: 'Whole wheat atta', qty: '5 kg', price: 220 },
    { name: 'Rolled oats', qty: '500 g', price: 90 },
  ]},
  { name: 'Vegetables', icon: 'i-food-salad', items: [
    { name: 'Mixed vegetables', qty: '2 kg', price: 140 },
    { name: 'Spinach', qty: '500 g', price: 30 },
    { name: 'Cucumber', qty: '1 kg', price: 40 },
    { name: 'Onions', qty: '1 kg', price: 35 },
    { name: 'Tomatoes', qty: '1 kg', price: 45 },
  ]},
  { name: 'Dairy & Protein', icon: 'i-food-paneer', items: [
    { name: 'Paneer', qty: '400 g', price: 180 },
    { name: 'Toned milk', qty: '2 L', price: 100 },
    { name: 'Curd', qty: '500 g', price: 45 },
    { name: 'Moong dal', qty: '1 kg', price: 140 },
    { name: 'Chana (chickpeas)', qty: '500 g', price: 60 },
  ]},
  { name: 'Fruits', icon: 'i-food-fruit', items: [
    { name: 'Bananas', qty: '1 dozen', price: 60 },
    { name: 'Papaya', qty: '1 kg', price: 35 },
    { name: 'Apples', qty: '1 kg', price: 160 },
  ]},
  { name: 'Pantry & Spices', icon: 'i-food-dal', items: [
    { name: 'Roasted makhana', qty: '200 g', price: 120 },
    { name: 'Green tea bags', qty: '25 bags', price: 150 },
    { name: 'Almonds', qty: '250 g', price: 280 },
  ]},
];

export const COACH_CARDS = [
  { tone: '', tag: 'Safe Substitution', icon: 'i-shield',
    title: 'We swapped peanuts for roasted chana',
    body: "Your Monday poha called for roasted peanuts — we replaced them with roasted chana to keep it peanut-free without losing the crunch.",
    action: null },
  { tone: 'warn', tag: 'Nutrition Gap', icon: 'i-spark',
    title: "You're 33g under your protein target today",
    body: "You've logged 67g of your 100g protein goal. Add a bowl of moong dal or 100g of paneer to your evening snack to close the gap before dinner.",
    action: { label: 'View Meal Plan', screen: 'meal-plan' } },
  { tone: '', tag: 'Budget Tip', icon: 'i-wallet',
    title: 'This week is ₹295 under your ₹2,450 budget',
    body: "Your 7-day plan comes to ₹2,155 — that's enough saved to add fresh paneer to two more meals without going over budget.",
    action: { label: 'View Grocery List', screen: 'grocery' } },
  { tone: '', tag: 'Fitness Suggestion', icon: 'i-dumbbell',
    title: 'A short walk after lunch can help today',
    body: "A 20-minute walk after lunch aids digestion and adds roughly 80 kcal to today's burn. You're on a 12-day streak — keep it going.",
    action: null },
  { tone: '', tag: 'Hydration', icon: 'i-drop',
    title: '4 of 8 glasses logged so far',
    body: 'Aim for 2 more glasses before 6 pm to stay ahead of dinner and keep digestion comfortable through the evening.',
    action: { label: 'Open Dashboard', screen: 'dashboard' } },
];

export const CHAT_SUGGESTIONS = [
  'Suggest a high-protein dinner',
  'Why is my plan under budget?',
  "Swap today's snack",
];

export const CHAT_REPLIES = {
  'suggest a high-protein dinner': 'Try Paneer Bhurji with 2 rotis and a side salad — about 28g protein and still inside tonight\'s calorie budget.',
  'why is my plan under budget': 'Your dal, rice and seasonal vegetables cost less per meal than packaged alternatives — that\'s ₹295 saved this week versus your ₹350/day budget.',
  "swap today's snack": 'Swapped your evening makhana for a bowl of sprouts chaat — 4g more protein for about the same calories.',
};

export const PLANS = [
  { id: 'free', name: 'Free', desc: 'Get started with the basics.', price: 0, priceAnnual: 0,
    feats: ['Calorie & macro tracking', '1 AI meal plan / week', 'Manual grocery list', 'Community support'],
    notFeats: ['Unlimited AI meal swaps', 'Smart substitutions', '1:1 dietitian chat'] },
  { id: 'premium', name: 'Premium', desc: 'For everyday, hands-off planning.', price: 149, priceAnnual: 999, badge: 'Most Popular',
    feats: ['Everything in Free', 'Unlimited AI meal plans', 'Smart substitutions & swaps', 'Automated grocery lists', 'Full progress analytics'],
    notFeats: ['1:1 dietitian chat', 'Priority AI coach'] },
  { id: 'pro', name: 'Pro', desc: 'For serious, coached progress.', price: 399, priceAnnual: 2999,
    feats: ['Everything in Premium', '1:1 dietitian chat', 'Advanced macro cycling', 'Priority AI coach responses', 'Export & API access'],
    notFeats: [] },
];

export const NOTIFS_INITIAL = [
  { key: 'meal', icon: 'i-fork', title: 'Meal reminders', sub: 'Nudges before each planned meal', on: true },
  { key: 'water', icon: 'i-drop', title: 'Water reminders', sub: 'Hourly nudges to log a glass', on: true },
  { key: 'report', icon: 'i-chart', title: 'Weekly progress report', sub: 'Every Sunday evening', on: true },
  { key: 'grocery', icon: 'i-cart', title: 'Grocery day reminder', sub: 'Sunday morning shopping nudge', on: false },
  { key: 'marketing', icon: 'i-bell', title: 'Marketing emails', sub: 'Offers, tips & product news', on: false },
];

export const WEIGHT_SERIES = [
  { label: 'Wk 1', date: '17 Mar', kg: 68.0 },
  { label: 'Wk 2', date: '24 Mar', kg: 67.4 },
  { label: 'Wk 3', date: '31 Mar', kg: 67.1 },
  { label: 'Wk 4', date: '7 Apr', kg: 66.5 },
  { label: 'Wk 5', date: '14 Apr', kg: 66.0 },
  { label: 'Wk 6', date: '21 Apr', kg: 65.6 },
  { label: 'Wk 7', date: '28 Apr', kg: 65.4 },
  { label: 'Wk 8', date: '5 May', kg: 65.1 },
];

export const CAL_WEEK = [
  { label: 'Mon', date: '12 May', kcal: 1690 },
  { label: 'Tue', date: '13 May', kcal: 1830 },
  { label: 'Wed', date: '14 May', kcal: 1910 },
  { label: 'Thu', date: '15 May', kcal: 1760 },
  { label: 'Fri', date: '16 May', kcal: 1880 },
  { label: 'Sat', date: '17 May', kcal: 2040 },
  { label: 'Sun', date: '18 May', kcal: 1720 },
];

export const CAL_MONTH = [
  { label: 'Wk 1', date: '14–20 Apr', kcal: 1780 },
  { label: 'Wk 2', date: '21–27 Apr', kcal: 1820 },
  { label: 'Wk 3', date: '28 Apr–4 May', kcal: 1865 },
  { label: 'Wk 4', date: '5–11 May', kcal: 1805 },
];
