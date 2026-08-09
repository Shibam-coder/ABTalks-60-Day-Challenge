# ABTalks — 60-Day Challenge

A mobile-first web app that helps Indian college students maintain a public, 60-day coding streak — one daily build, one GitHub commit, one LinkedIn post at a time.

## Live Demo

[ab-talks-60-day-challenge-one.vercel.app](https://ab-talks-60-day-challenge-one.vercel.app/)

## GitHub Repository

[github.com/Shibam-coder/ABTalks-60-Day-Challenge](https://github.com/Shibam-coder/ABTalks-60-Day-Challenge)

## Route Map

```
/
/dashboard
/day/12
```

| Route | Screen |
|---|---|
| `/` | Landing page — explains the challenge to a first-time visitor |
| `/dashboard` | Student dashboard — streak, today's mission, proof-of-work summary |
| `/day/12` | Challenge day — task checklist and proof submission |

## About the Project

ABTalks runs a 60-day coding challenge for college students: pick a track, build something every day, and prove it publicly with a GitHub commit and a LinkedIn post. This repository is a redesign of the student-facing experience — a frontend-only React app that a judge (or a brand-new student) can open cold and understand in seconds, on a 390px-wide phone screen.

The app in the tab is internally titled **ABTalks Momentum**, reflecting the redesign's focus: keeping a student's momentum alive across 60 days, especially on the days it's tempting to quit.

## Problem / Product Context

Daily coding challenges are easy to start and easy to abandon. The moment a student misses one day, most streak-based products make them feel like they've failed the whole challenge — so they quietly stop. ABTalks' redesign treats the streak as a tool for *encouragement*, not punishment: the dashboard is built to handle a blank slate, a broken streak, and an empty profile as first-class states, not error conditions.

## Key Features

- **Streak-based dashboard** — a horizontally scrollable day tracker, today's mission, and a bento grid of progress stats
- **Comeback Mode** — a dedicated recovery flow that appears the moment a student misses a day
- **Proof-of-work submission** — GitHub and LinkedIn URL fields with inline validation, a submitting state, and a success screen
- **Auto-Brag Generator** — drafts a ready-to-post LinkedIn caption for the day's build, editable and regenerable
- **Builder Journey timeline** — a chronological view of completed, in-progress, and locked challenge days
- **Builder Profile** — cumulative stats (days completed, streak, projects, commits, posts) with an empty state for new students
- **Milestone tracking** — progress toward the next reward tier (e.g. "14 Day Builder")

## Day-Zero Experience

A brand-new student lands on the dashboard with:

- Name: **Builder**
- Day 1 of 60, streak **0**, 0 projects, 0 GitHub commits, 0 LinkedIn posts
- No completed days — Day 1 is active, Days 2 onward are locked
- Greeting reads "Welcome, Builder." instead of a personalized name

The streak is never pre-filled to match the current day — it only increases when a day is actually completed. Completing Day 1 moves the streak to 1, marks Day 1 complete, and unlocks Day 2.

This is the app's **default** state on first load (see [Mock Data](#mock-data) below), so a judge opening the live demo sees the zero state immediately without any setup.

## Comeback Mode

When a student has missed the previous day, the dashboard surfaces a dedicated card above the daily mission:

> **You missed yesterday.**
> Your journey is not over.

The card lists three concrete recovery steps (complete today's task, submit GitHub proof, post a comeback update), reassures the student that "Progress is saved," and links directly into that day's challenge via a "Start Comeback Task" button. The challenge page itself is tagged as a **Comeback Task** with its own badge and estimated time.

The reasoning: a broken streak is the single biggest drop-off point in any daily-habit product. Framing it as "your journey is not over" rather than resetting the student to zero — and giving them one clear next action — is designed to bring them back into the habit loop instead of letting them abandon it.

## Proof of Work

Each challenge day ends with a submission flow, not just a checkbox:

- A **GitHub URL** field, validated to contain `github.com`
- A **LinkedIn URL** field, validated to contain `linkedin.com`
- Inline error messages if a field is empty or malformed
- A "Submitting Proof…" loading state on the submit button
- A success screen showing both submitted links, the day marked complete, and a return path to the dashboard

Submitted proof feeds directly into the student's cumulative stats — projects, GitHub commits, and LinkedIn posts — shown on the dashboard bento grid and the profile page.

## Journey & Profile

Two additional screens exist beyond the required Route Map:

- **`/journey`** — an overall progress bar, the current day highlighted, a full timeline of every challenge day (completed / in progress / locked), and the next milestone
- **`/profile`** — a builder identity card, a stats grid (days completed, streak, projects, commits, posts), a 60-day commitment progress bar, and a proof-of-work summary

Both are reachable from the bottom navigation bar alongside Dashboard. They're documented here as part of the full experience, not as part of the three official submission routes.

**Empty profile handling:** for a brand-new student, the Profile page's proof-of-work section replaces the stats list with "Nothing built yet. Complete your first challenge and your proof of work will start taking shape," plus a button straight into Day 1.

## Mobile-First Design

Every screen is built around a 390px viewport (`max-w-[390px]`, centered), matching a standard Android/iPhone width, with:

- A sticky top app bar and a fixed bottom navigation bar (Dashboard / Journey / Profile)
- 48px minimum touch targets on every interactive element
- A horizontally snap-scrolling day tracker so the streak rail works with a thumb, not a mouse
- A sticky bottom submit button on the challenge page that stays reachable while scrolling a long checklist

## Thoughtful Product Idea: the Auto-Brag Generator

The hardest part of "build in public" isn't the building — it's writing the LinkedIn post about it. Most students either skip the post or spend ten minutes staring at a blank caption box, which quietly kills the habit.

The Auto-Brag Generator solves this by drafting a ready-to-post caption for the day's specific challenge the moment the student reaches the submission screen. They can:

- **Regenerate** to cycle through alternate phrasings of the same update
- **Edit the draft directly** in place before posting
- **Copy to clipboard** in one tap, with a confirmation state

It turns "go write something about what you built" — the step most likely to be skipped — into "review and copy."

## Edge Cases

The app ships with a mock-state switcher (see [Mock Data](#mock-data)) specifically to demonstrate these states without any backend:

| Case | Handling |
|---|---|
| First day, no streak | Dashboard greets "Welcome, Builder," shows Day 1 active, all later days locked, streak at 0 |
| A missed day | Comeback card appears on the dashboard; the day's challenge is tagged as a Comeback Task |
| Empty profile | Profile and dashboard proof-of-work sections show a "nothing built yet" empty state with a call to action, instead of a stat grid full of zeros |

## Tech Stack

- **React 19** + **TypeScript** — component layer, strictly typed state and actions
- **Vite** — dev server and production build
- **React Router v7** (`BrowserRouter`) — client-side routing
- **React Context + `useReducer`** — centralized app state and a single typed reducer for every state transition (completing a day, submitting proof, regenerating a draft, etc.)
- **Tailwind CSS** (via CDN, with a custom Material Design 3–inspired dark theme configured in `index.html`) + hand-written CSS keyframes for animation — no CSS framework is installed as an npm dependency
- **Google Material Symbols**, Inter, and JetBrains Mono — iconography and type
- **Mock data only** — no backend, no database, no authentication

### Animations implemented

- Page-entrance fade/slide on every screen
- A pulsing "streak glow" on the current-streak number
- A slower "campfire" pulse marking a missed day on the streak rail
- Hover/focus glow on cards and inputs
- A checkmark "pop" animation on completed days and the submission success screen
- A `prefers-reduced-motion` override that collapses all animations and transitions to near-zero duration for accessibility

## Project Structure

```
src/
├── App.tsx                    # Route definitions
├── main.tsx                   # Entry point
├── index.css                  # Global styles, keyframes, reduced-motion support
├── context/
│   ├── AppContext.tsx         # AppProvider + the single app reducer
│   ├── createAppContext.ts
│   ├── useAppContext.ts
│   └── index.ts
├── data/
│   ├── mockStates.ts          # NORMAL / FIRST_DAY / MISSED_DAY / EMPTY_PROFILE states
│   ├── initialState.ts        # Default state + LinkedIn draft variations
│   ├── challenges.ts
│   ├── milestones.ts
│   └── student.ts
├── pages/
│   ├── LandingPage.tsx        # /
│   ├── DashboardPage.tsx      # /dashboard
│   ├── ChallengeDayPage.tsx   # /day/12
│   ├── JourneyPage.tsx        # /journey
│   └── ProfilePage.tsx        # /profile
├── components/
│   ├── layout/                # MainLayout
│   ├── navigation/             # TopAppBar, BottomNavBar
│   ├── streak/                 # StreakTracker
│   ├── cards/                  # ComebackCard, MissionCard, PreviewCard, HowItWorksCard
│   ├── progress/                # ProgressRingCard, MilestoneCard, ProofOfWorkGrid
│   ├── journey/                 # BuilderJourneyTimeline
│   └── forms/                   # ProofSubmissionForm, AutoBragGenerator, SubmissionSuccess
└── types/index.ts             # AppState, actions, and shared types
```

## Running Locally

```bash
git clone https://github.com/Shibam-coder/ABTalks-60-Day-Challenge.git
cd ABTalks-60-Day-Challenge
npm install
npm run dev
```

The dev server starts on the port Vite prints in the terminal (typically `http://localhost:5173`).

## Build and Lint

```bash
npm run build     # tsc -b && vite build — type-checks, then builds to dist/
npm run lint       # oxlint
npm run preview    # serve the production build locally
```

## Mock Data

There is no backend, database, or authentication — all state starts from a hard-coded mock object in `src/data/mockStates.ts` and lives entirely in memory via `useReducer`. Interacting with the app (completing a day, submitting proof) updates this in-memory state for the session; a page refresh resets to the initial mock state, since no persistence layer is wired in.

Four named modes are defined — `NORMAL`, `FIRST_DAY`, `MISSED_DAY`, `EMPTY_PROFILE` — and can be selected without touching code via a URL query parameter, e.g.:

```
/dashboard?mode=FIRST_DAY
/dashboard?mode=NORMAL
/dashboard?mode=MISSED_DAY
/dashboard?mode=EMPTY_PROFILE
```

`FIRST_DAY` is the default when no `mode` is specified, so the deployed app opens on the Day-Zero experience by default. `MISSED_DAY` and `EMPTY_PROFILE` currently resolve to the same underlying data as `NORMAL` and `FIRST_DAY` respectively — the switcher exists as a single source of truth for demoing each named scenario, rather than four fully independent datasets.

## Hackathon Scope

Per the brief, authentication, real user accounts, and a production database are explicitly out of scope. This build reflects that: an earlier iteration of the project experimented with an Express/Prisma backend, which was subsequently removed in favor of the current frontend-only, mock-data architecture documented above.

## Author

**Shibam** — [github.com/Shibam-coder](https://github.com/Shibam-coder)

## Links

- Live app: [ab-talks-60-day-challenge-one.vercel.app](https://ab-talks-60-day-challenge-one.vercel.app/)
- Repository: [github.com/Shibam-coder/ABTalks-60-Day-Challenge](https://github.com/Shibam-coder/ABTalks-60-Day-Challenge)
