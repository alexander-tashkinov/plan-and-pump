# Plan & Pump

Fitness planner built with React, MobX, and Firebase (Auth + Firestore), bundled by Vite.

## What this project does

Our app is a workout planning web application for people who want quick, structured
gym or home workouts without having to think too much. Users can search exercises
from an external exercise API, filter by muscle group or equipment, and add them to
custom workout plans. Each workout can be saved to the user’s account, reused, and
adjusted over time. The app focuses on making it very fast to build a balanced workout
and see what you did in previous sessions.

## What has been done

- Vite + React setup with Tailwind integration.
- Firebase initialization (auth + firestore) and helpers (`firebaseAuth.js`, `firebase.js`).
- Auth flow on the home page (welcome -> login/signup) wired to Firebase.
- MobX models for workouts (`TrainingModelClass`) and user data (`UserDataModelClass`).
- Firestore CRUD helpers for `users/{uid}/workouts`.
- Navbar connected to auth state with sign-out.
- Explore view cards now show only exercise title and type (description removed).

## What's planned/remaining

- Add “Forgot password” flow using `sendPasswordReset`.
- Display workout history/profile details using loaded `userWorkouts`.
- Harden validation/error messages in auth forms.
- Tighten Firestore security rules for production.
- Consider code-splitting to shrink bundle size.

## Project structure (purpose per folder/file)

- `index.html` – Vite entry HTML.
- `vite.config.js` – Vite + React + Tailwind plugins.
- `src/main.jsx` – App entry; starts auth listener and mounts `ReactRoot`.
- `src/presenters/` – Container components:
  - `ReactRoot.jsx` – Router + navbar + page routes.
  - `homePresenter.jsx` – Welcome/login/signup flow tied to Firebase Auth.
  - `navbarPresenter.jsx` – Shows user info + logout.
  - `explorePresenter.jsx`, `editWorkoutPresenter.jsx`, `plansPresenter.jsx`, `profilePresenter.jsx` – Feature presenters.
- `src/views/` – Presentational components (welcome, auth forms, explore, plans, history, navbar, edit workout, summary).
- `src/Model/` – MobX models:
  - `TrainingModelClass.js` – Workout creation/editing.
  - `UserDataModelClass.js` – User data, auth state, workout fetching.
  - `AppModel.js` – Aggregates models.
- `src/firebase/` – Firebase setup and helpers:
  - `firebaseConfig.js`, `firebase.js` – Config/init for app, auth, firestore.
  - `firebaseAuth.js` – Auth helpers (sign in/up/out, reset, listener).
  - `FirestoreModel.js` – Firestore CRUD helpers (legacy copy).
- `src/API/` – Exercise API helpers.
- `src/utils/` – Utility functions (date/time, workout ids/summary, promises).
- `src/constants/` – Shared constants (e.g., body parts).
- `src/assets/` – Images/fonts.
- `src/components/` - Reusable UI pieces.

## Third-party UI components

- shadcn/ui Card component (adapted) in `src/components/actionCard.jsx`, used in
  `src/views/exploreView.jsx` for the boxes displaying the exercies in search.

## How to run locally

```bash
npm install
npm run dev
# open the printed localhost URL (default http://localhost:5173)
npm run build
npm run preview
# open the printed localhost URL
```

## App in webb

https://planpump.web.app/
