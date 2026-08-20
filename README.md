# DIETIQ

AI nutrition & fitness coach — a React (Vite) app that turns your goals, allergies, and grocery budget into a daily meal plan.

## Stack

- React 19 + Vite
- React Router v7 (client-side routing)
- Plain CSS with design tokens (light/dark via `prefers-color-scheme`)
- No UI framework — all components are hand-built to match the design system in `src/index.css`

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173.

```bash
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Structure

```
src/
  App.jsx                 route table
  index.css                design tokens + full component styles
  icons/                   inline SVG sprite + <Icon> helper
  data/mockData.js         demo persona, week meal plan, grocery, plans, etc.
  context/AppContext.jsx   app state (day, meals done, water, grocery checks, billing, chat…)
  context/ToastContext.jsx toast notifications
  components/              RingChart, WeightChart, CalorieChart, MealModal
  pages/
    Landing.jsx            marketing landing page
    Onboarding1.jsx         onboarding step 1 — profile
    Onboarding2.jsx         onboarding step 2 — diet preferences
    Generating.jsx          animated "building your plan" screen
    AppShell.jsx             sidebar / topbar / bottom-tab app shell
    screens/                 Dashboard, MealPlan, Coach, Grocery, Progress, Subscription, Profile
```

## Routes

| Path | Screen |
|---|---|
| `/` | Landing |
| `/onboarding/1`, `/onboarding/2` | Onboarding |
| `/generating` | Plan-generation loading screen |
| `/app` | Dashboard |
| `/app/meal-plan` | Meal Plan |
| `/app/coach` | AI Coach |
| `/app/grocery` | Grocery List |
| `/app/progress` | Progress (weight & calorie charts) |
| `/app/subscription` | Subscription plans |
| `/app/profile` | Profile & settings |

All data is mock data in `src/data/mockData.js` — there's no backend. State (meals logged, water, grocery checks, chat, selected plan, etc.) lives in `AppContext` for the session.
