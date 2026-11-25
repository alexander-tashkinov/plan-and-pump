# Plan & Pump

**A workout planner for the web: search exercises, build workouts, and track your progress.**

🔗 **Live demo:** https://planpump.web.app

Plan & Pump is for people who want quick, structured gym or home workouts without overthinking it. You search a large exercise database, filter by muscle group or equipment, put exercises together into your own workouts and save them to your account. Every finished session goes into your history, so you can see what you did last time and how you are progressing.

Built as a group project in the course **DH2642 Interaction Programming and the Dynamic Web** at KTH (autumn 2025).

## Features

- **Accounts:** sign up, log in and log out with Firebase Authentication
- **Exercise search:** live search against the [wger](https://wger.de) REST API, with filters for muscle group, body part and equipment
- **Workout builder:** create, edit and reuse your own workouts
- **Favourites:** save workouts you use often
- **History & statistics:** past sessions and progress over time
- **Cloud storage:** all user data is stored per user in Cloud Firestore

## Tech stack

| Area | Technology |
|---|---|
| UI | React, React Router, Tailwind CSS |
| State | MobX (Model–View–Presenter architecture) |
| Backend | Firebase Authentication, Cloud Firestore |
| External API | wger Workout Manager REST API |
| Build & hosting | Vite, Firebase Hosting |

## Architecture

The app follows the **Model–View–Presenter** pattern:

- **Models** (`src/Model/`) hold the application state in MobX classes: the workout being built and the logged-in user's data.
- **Presenters** (`src/presenters/`) connect the models to the UI, handle user events and side effects (API calls, Firestore reads/writes, auth state).
- **Views** (`src/views/`) are plain presentational React components with no business logic.

```
src/
├── API/          # wger API calls
├── Model/        # MobX models (training, user data)
├── firebase/     # Firebase init, auth helpers, Firestore persistence
├── presenters/   # Presenters + routing (ReactRoot)
├── views/        # Presentational components
├── components/   # Reusable UI pieces
├── utils/        # Helpers (dates, workouts, promises)
└── constants/    # Muscle groups, equipment, categories
```

## My contribution

This was a three-person team project. My main areas were:

- **Firebase:** project setup, authentication (sign up / log in / log out, auth listener, `/login` route) and the Firestore persistence layer
- **Model and logic:** large parts of the user data model, favourite workouts, and saving searches and in-progress workouts
- **API and presenters:** parts of the exercise API integration and several presenters and views (auth, explore, edit workout, profile, loading/suspense)
- **Deployment** to Firebase Hosting

## Run locally

Requires Node.js 18 or later.

```bash
npm install
npm run dev        # starts the dev server at http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serves the production build locally
```

## Team

Developed by Alexander Tashkinov, Jacob P. J. and Marcus Westerlind.
