# AI Development Prompts

This document records the major AI-assisted development prompts used during the creation of the ABTalks 60-Day Challenge redesign.

The project was developed using an AI-assisted / vibe-coding workflow with human review, testing, iteration, debugging, and verification throughout the development process.

---

# 1. Initial ABTalks Redesign

## Objective

Create a modern redesign of the ABTalks 60-Day Coding Challenge focused on college students building projects consistently.

## Representative Prompt

> Redesign the ABTalks 60-Day Challenge as a modern mobile-first web application. The target audience is Indian college students who build projects every day and submit GitHub and LinkedIn proof of work. The experience should feel motivating, technical, focused, and easy to understand for a student who has never heard of ABTalks.

---

# 2. Mobile-First UI Design

## Objective

Design the application primarily for a 390px mobile viewport, with desktop as a secondary responsive experience.

## Representative Prompt

> Create a mobile-first interface optimized for a 390px viewport. Use a dark technical visual language, strong typography hierarchy, rounded cards, clear CTAs, subtle cyan/teal accents, and a focused builder aesthetic. The interface should feel appropriate for college students using the platform late at night after college.

---

# 3. Landing Page

## Objective

Create the first experience for a student who has never heard of ABTalks.

## Representative Prompt

> Build a landing page that clearly explains what the ABTalks 60-Day Challenge is, why students should participate, how the challenge works, and how GitHub and LinkedIn proof create visible evidence of consistent building. Include a strong primary CTA that encourages students to begin the challenge.

---

# 4. Student Dashboard

## Objective

Create the main home screen containing the most important information for a student.

## Representative Prompt

> Build the ABTalks student dashboard with the current streak, today's challenge, challenge progress, proof of work, achievements, milestone progress, and a clear primary action. Make the current task visually dominant so the student immediately knows what they should do next.

---

# 5. Challenge Day

## Objective

Create the complete experience for a single challenge day.

## Representative Prompt

> Implement the challenge day screen where the student can understand the day's task, read the challenge description, follow a checklist, submit GitHub proof, submit LinkedIn proof, and receive clear feedback after successfully submitting their proof of work.

---

# 6. Mock Data Architecture

## Objective

Use frontend mock data instead of authentication, production accounts, or a production database because those features are explicitly out of scope for the hackathon.

## Representative Prompt

> Implement a frontend-only mock data architecture using React Context and useReducer. Create realistic student, challenge, progress, milestone, and proof-of-work data. The application must behave like a real product while remaining completely independent of a production backend or database.

---

# 7. First-Day Edge Case

## Objective

Handle the experience of a brand-new student who has never completed a challenge.

## Representative Prompt

> Implement a realistic first-day state. A new student must start with 0 Day Streak, 0 completed builds, 0 projects, 0 GitHub commits, and 0 LinkedIn posts. Day 1 should be active while future days remain locked. The interface should encourage the student to complete their first build rather than displaying fake progress.

---

# 8. Streak Logic

## Objective

Make sure the streak starts at zero and increases after completed builds.

## Representative Prompt

> Correct the streak system so a new student starts at 0 Day Streak. Completing Day 1 should change the streak from 0 to 1. Completing Day 2 should change it from 1 to 2. The streak should represent consecutive completed builds rather than simply displaying the current challenge number.

---

# 9. Missed-Day / Comeback Experience

## Objective

Handle a student who misses a challenge day without making them feel that their journey is over.

## Representative Prompt

> Design a comeback experience for a student who missed yesterday. Clearly communicate that the journey is not over and provide a focused comeback task. The experience should motivate the student to continue rather than punish them for missing a day.

---

# 10. Empty Profile

## Objective

Create a realistic empty profile for a student who has not built anything yet.

## Representative Prompt

> Create an empty profile state for a brand-new student. Do not display fake achievements or fake projects. Instead, explain how completing the first challenge will begin creating the student's proof of work and provide a clear CTA to start building.

---

# 11. Empty Proof of Work

## Objective

Handle the case where a student has no projects, commits, or LinkedIn posts.

## Representative Prompt

> Create a polished empty Proof of Work state. When a student has no projects, GitHub commits, or LinkedIn posts, replace empty statistics with a meaningful explanation and a CTA encouraging the student to complete their first challenge.

---

# 12. Builder Journey

## Objective

Create a visual representation of the student's development throughout the 60-day challenge.

## Representative Prompt

> Create a Builder Journey experience that visually communicates completed challenges, the current challenge, upcoming locked challenges, overall progress, and milestones. Make the journey feel like visible development rather than a simple list of tasks.

---

# 13. Profile Experience

## Objective

Create a student profile that communicates development and proof of work.

## Representative Prompt

> Build a student builder profile showing completed days, current streak, projects, GitHub commits, LinkedIn posts, overall challenge progress, proof of work, and the current challenge. Make sure the empty state is useful and motivating for a new student.

---

# 14. Animation and Interaction Polish

## Objective

Add subtle animations and micro-interactions without distracting from the product.

## Representative Prompt

> Add polished but restrained animations to the ABTalks interface. Include page entrance transitions, streak glow effects, card hover and touch feedback, CTA arrow transitions, timeline animations, submission loading states, and completion animations. Keep performance high and respect prefers-reduced-motion accessibility settings.

---

# 15. Proof Submission Flow

## Objective

Make proof submission feel clear and responsive.

## Representative Prompt

> Improve the proof submission experience. Validate GitHub and LinkedIn URLs, show a loading state while submitting, prevent confusing duplicate submissions, and display a clear success state when the student's proof has been successfully submitted.

---

# 16. Backend Experiment

## Objective

During development, a backend architecture was initially explored to test persistent application state.

## Development Process

An Express + TypeScript + Prisma + SQLite backend was temporarily implemented and tested.

The implementation included:

- Express routing
- Prisma schema
- SQLite database
- Seed scripts
- REST API endpoints
- Frontend API integration
- Database reset functionality

The backend was later removed because authentication, real user accounts, and a production database were explicitly out of scope for the hackathon.

The final submitted application is frontend-only and uses mock data.

---

# 17. Return to Frontend-Only Architecture

## Objective

Align the final application with the hackathon requirements and keep the project lightweight.

## Representative Prompt

> Remove the unnecessary Express, Prisma, SQLite, API, and database infrastructure. Convert the application into a 100% frontend-only React application using realistic mock data and React Context/useReducer. Ensure there are no remaining backend dependencies or localhost API calls.

---

# 18. Final Edge-Case Testing

## Objective

Verify the required real-world states.

## Representative Prompt

> Test the application against all required real-world edge cases: first day with no streak, missed day, and empty profile. Verify that the UI changes correctly and that no fake progress appears in the first-day state.

---

# 19. Mobile Viewport Testing

## Objective

Ensure the application works correctly at the hackathon's required viewport.

## Representative Prompt

> Verify the entire application at a 390px mobile viewport. Check for horizontal overflow, clipped content, broken layouts, inaccessible buttons, navigation issues, and inconsistent spacing. Fix any issues while preserving the existing visual design.

---

# 20. Build and Lint Verification

## Objective

Verify the codebase before deployment.

## Representative Prompt

> Run the production build and lint checks. Fix all TypeScript, build, and lint errors. Confirm that the final application builds successfully with zero lint errors before deployment.

---

# 21. Deployment Verification

## Objective

Verify the production deployment.

## Representative Prompt

> Verify the deployed Vercel application and confirm that the required routes load correctly. Test the landing page, dashboard, challenge day, navigation, mock states, and proof submission flow in the deployed environment.

---

# Human Review and Iteration

AI-assisted implementation was reviewed and iterated throughout the development process.

The development process included:

- Reviewing generated UI
- Comparing the implementation with the intended design
- Testing routes locally
- Testing mobile responsiveness
- Testing first-day state
- Testing streak progression
- Testing proof submission
- Testing missed-day state
- Testing empty profile state
- Removing unnecessary backend infrastructure
- Running production builds
- Running lint checks
- Testing the deployed application

---

# Final Development Philosophy

The AI tools were used as development collaborators rather than as a replacement for review.

The project went through multiple iterations involving:

1. Design
2. Implementation
3. Testing
4. Identification of issues
5. AI-assisted fixes
6. Human review
7. Re-testing
8. Deployment verification

The final application was intentionally kept lightweight and aligned with the hackathon's scope.

---

# Final Technology

The submitted application uses:

- React
- TypeScript
- Vite
- React Router
- React Context
- useReducer
- Mock data
- Responsive CSS
- Vercel deployment

No production backend, authentication system, or database is required by the final implementation.
