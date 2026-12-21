# Swiggy Hostel Adda

Swiggy College Adda is a campus food ordering and community app for hostel students. Students can rate the mess, pool late-night orders to split delivery fees, collect at the hostel gate, and earn streaks and rewards. It is built with React 19, TypeScript, Vite and Tailwind CSS 4.

## Run it

```
npm install
npm run dev      # local development
npm run build    # type check and production build into dist/
npm run preview  # serve the production build
```

Deploy `dist/`. On Vercel choose the Vite preset (build `npm run build`, output `dist`). Routes use the URL hash, so no rewrites are needed.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/data/` | Menu, outlets, coupons, hostels and sample community content. Replace these with API calls when there is a backend. |
| `src/state/store.tsx` | Basket, orders, pools, coins and polls. Saved in `localStorage` under `hostel-adda-v1`. |
| `src/state/router.ts` | Hash routing with back button and scroll restore. |
| `src/screens/`, `src/components/` | Screens and shared UI. |
| `public/photos/` | Every photo, as local WebP files. |
| `src/data/credits.json` | Creative Commons photo credits, shown in the app at `#/credits`. |
| `original-build/` | The compiled build this source was recovered from. Not used by the app. |

## What is simulated

There is no backend, login or payment provider. Orders, pool members, rider updates and calls are demo behaviour on this device.
