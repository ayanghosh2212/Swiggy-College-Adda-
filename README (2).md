# Swiggy College Adda

**Your hostel. Your food. Your Adda.**

Swiggy College Adda is a campus food ordering and community app for hostel students. Students rate their mess meals, pool late-night orders to split the delivery fee, collect the food at the hostel gate, and earn streaks and rewards along the way.

### [Open the live app](https://swiggy-college-adda.vercel.app/#/home)

![React 19](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-0EA5E9?logo=tailwindcss&logoColor=white)
![Deployed on Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)

![Four app screens: the College Adda home, Adda Call restaurant picks, a locked midnight pool, and streak milestones](screenshots.jpg)

> This is a student concept project, not an official Swiggy service. It is a front-end prototype: no real orders are placed and no payment is collected.

## Contents

- [The idea](#the-idea)
- [Try it in two minutes](#try-it-in-two-minutes)
- [Features](#features)
- [Rewards](#rewards)
- [Tech stack](#tech-stack)
- [Run it locally](#run-it-locally)
- [Project structure](#project-structure)
- [Screens and routes](#screens-and-routes)
- [How data is stored](#how-data-is-stored)
- [Deploy](#deploy)
- [What is simulated](#what-is-simulated)
- [Going from demo to real service](#going-from-demo-to-real-service)
- [Credits](#credits)

## The idea

When the mess dinner is bad, ordering alone late at night means paying the whole delivery fee yourself. College Adda turns that moment into a group order. The demo is set in Hostel J at NIT Jamshedpur.

```mermaid
flowchart LR
    A[Rate mess meals] --> B[Low rating opens an Adda Call]
    B --> C[Pick a restaurant]
    C --> D[Five students join and the pool locks]
    D --> E[One rider, one drop at the hostel gate]
```

In the demo pool, five students share a ₹49 delivery fee and pay about ₹10 each. For example, a ₹139 biryani meal comes to ₹149 per person.

## Try it in two minutes

The app opens as a sample student, Aarav, so there is nothing to sign up for.

1. Open the [live app](https://swiggy-college-adda.vercel.app/#/home).
2. Go to **[Mess Poll](https://swiggy-college-adda.vercel.app/#/mess)**, give any meal 1 or 2 stars, and submit your vote. You get a notification that your vote triggered an Adda Call.
3. Open **[Adda Call](https://swiggy-college-adda.vercel.app/#/adda)**, choose a restaurant and tap **Join Pool**.
4. Tap **Simulate student joining** four times. At 5/5 the batch locks and your share of the bill appears.
5. Tap **Track Order** and step the rider through to the hostel gate.
6. Open the **[Adda Wallet](https://swiggy-college-adda.vercel.app/#/wallet)** and claim the Day 7 streak reward.

## Features

### Food ordering

- **8 campus outlets and 46 dishes**, priced from ₹35, including the Night Canteen and the homestyle Maa Ki Rasoi menu.
- **Search, sort and filter** by category, veg only, under ₹100, rating, speed and favourites.
- **One basket across outlets**, with a single delivery fee for the whole campus drop.
- **Student offers** with minimum order values. The saving shows in the bill before you order.
- **Drop details**: hostel, drop point (gate, common room or night canteen counter), room number and a note for the rider.
- **Order status, history and one-tap reorder.**

### Adda Call: midnight pooling

- Choose one of three restaurants for the 11:30 PM drop.
- The pool locks when five students join, and the app shows each person's share.
- A campus map follows the batch from pickup to the hostel gate.

### Mess Poll and Eat or Escape

- Rate all 21 weekly meals from 1 to 5 stars, with optional written feedback.
- Switch between this week, last week and an overall average.
- Meals rated 1 or 2 stars become eligible for an Adda Call.
- The weekly recap shows the most disliked meals and the most ordered pool restaurants.

### Snap Bite: food photo feed

- Take a photo with the camera, pick one from the gallery, or use a sample image.
- Tag the meal as Mess or Swiggy Order, then rate and caption it.
- React to friends' photos. One post a day keeps your streak going.

### Campus mini-games

| Game | Goal |
| --- | --- |
| Math | Solve the sum. You get one try per round. |
| Puzzles | Swap tiles to put 1, 2, 3, 4 in order. |
| Memory | Find all four matching pairs. |
| Indoor Games | Score at least 18 runs in 5 balls without getting out. |

### Community

- A hostel chat with live squad activities and a weekend feast poll.
- College and inter-college XP leaderboards.
- Notifications, a student profile with badges, and a campus journey checklist.

The layout adapts to phones and desktops, and the counters respect the reduced motion setting.

## Rewards

| Action | Reward |
| --- | --- |
| Win a mini-game | 10 XP and 5 Adda Coins (up to 25 coins a day) |
| Post the day's first Snap Bite with **Keep My Streak** on | 5 XP and one streak day |

100 Adda Coins are worth ₹1. Missing a day resets the streak.

**Streak milestones**

| Day | Reward |
| ---: | --- |
| 7 | One free pool delivery |
| 21 | ₹21 Swiggy Cash |
| 50 | Arena badge and Swiggy One free for 30 days |
| 100 | Swiggy merchandise and a Silver badge |
| 250 | Swiggy hoodie and 2× XP and coins |
| 365 | One free meal a month for a semester |

**Campus Perks**

| Perk | Cost |
| --- | ---: |
| Free Pool Delivery Pass | 3,000 coins |
| Swiggy One Hostel Trial (3 days) | 5,000 coins |
| ₹25 off a Biryani Blues Adda Call | 7,500 coins |

Each perk can be claimed once.

## Tech stack

| Part | Technology |
| --- | --- |
| Interface | React 19 |
| Language | TypeScript |
| Build tool | Vite |
| Styling | Tailwind CSS 4 |
| State | React context, saved in `localStorage` |
| Routing | Small custom hash router |
| Hosting | Vercel |

## Run it locally

You need [Node.js](https://nodejs.org) (a current LTS version) and npm.

From the project folder:

```bash
npm install
npm run dev
```

Then open the local address Vite prints in the terminal.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the local development server |
| `npm run build` | Type checks and creates the production build in `dist/` |
| `npm run preview` | Serves the production build locally |

## Project structure

```text
├── public/
│   └── photos/          Every photo, as local WebP files
├── src/
│   ├── components/      Shared UI
│   ├── screens/         App screens
│   ├── data/            Menu, outlets, coupons, hostels, sample community content
│   │   └── credits.json Creative Commons photo credits
│   └── state/
│       ├── store.tsx    Basket, orders, pools, coins and polls
│       └── router.ts    Hash routing, back button and scroll restore
└── original-build/      Compiled build this source was recovered from; not used by the app
```

## Screens and routes

Routes live in the URL hash, so any screen can be linked directly.

| Route | Screen |
| --- | --- |
| `#/swiggy` | Food home (default) |
| `#/home` | College Adda home |
| `#/explore`, `#/explore/outlets` | Browse dishes and outlets |
| `#/outlet/:id`, `#/canteen`, `#/rasoi` | Outlet menus |
| `#/offers`, `#/basket`, `#/order/:id` | Offers, basket and order status |
| `#/adda`, `#/pool`, `#/track` | Adda Call, pool and rider tracking |
| `#/mess`, `#/recap` | Mess Poll and weekly recap |
| `#/snap`, `#/camera` | Snap Bite feed and new post |
| `#/games`, `#/game/0` to `#/game/3` | Mini-games |
| `#/leaders`, `#/chat` | Leaderboards and community chat |
| `#/wallet`, `#/profile`, `#/success` | Rewards, profile and campus journey |
| `#/notifications`, `#/credits` | Notifications and photo credits |

## How data is stored

Everything is saved in the browser's `localStorage` under the key `hostel-adda-v2`. Nothing is shared between devices or users.

To restart the demo, run this in the browser console:

```js
localStorage.removeItem('hostel-adda-v2');
location.reload();
```

## Deploy

On Vercel, import the repository and use these settings:

| Setting | Value |
| --- | --- |
| Framework preset | Vite |
| Build command | `npm run build` |
| Output directory | `dist` |

Hash routes need no rewrites, so `dist/` also works on other static hosts.

## What is simulated

| Area | In this demo |
| --- | --- |
| Accounts | No login. Everyone sees the sample student. |
| Orders and payment | Saved on the device. Nothing is sent to a restaurant or charged. |
| Pool members | Added by tapping **Simulate student joining**. |
| Rider and calls | You move the delivery along. No phone call is made. |
| Chat, leaderboards and recap figures | Sample content, plus your own activity. |
| Rewards | Demo rewards with no real value. |

## Going from demo to real service

- Replace the sample content in `src/data/` with API calls.
- Add student login and shared pools, so real hostelmates can join from their own phones.
- Connect payments, restaurant orders and live rider updates.
- Move coins, streaks and rewards to a server so they cannot be edited in the browser.

## Credits

Food and campus photos come from Creative Commons photographers, Unsplash contributors and the original Figma design. Creative Commons credits are in `src/data/credits.json` and in the app at [Photo credits](https://swiggy-college-adda.vercel.app/#/credits).

Swiggy and the restaurant names shown belong to their respective owners.
