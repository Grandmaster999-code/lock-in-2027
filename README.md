# Lock In 2027

**Learn. Improve. Achieve.** A premium, responsive learning platform starter built with Next.js, TypeScript, Tailwind CSS, Framer Motion, React Three Fiber, Firebase and a Progressive Web App shell.

## What's included

- Premium animated marketing homepage with a real-time Three.js hero scene, floating stat cards, responsive navigation and motion transitions.
- Student app shell with desktop sidebar and mobile navigation.
- Personal dashboard with XP, streak, study activity chart, daily goal and continue-learning cards.
- 12 subject areas: Mathematics, Science, English, Languages, History, Geography, Business & Commerce, Technology & Computing, Arts & Design, Music, Health & PE, and Study Skills. Each currently has a starter topic outline, not a complete lesson library.
- Subject search and category filters.
- Interactive mixed-practice demo with answer feedback and explanations.
- Sample leaderboard and learner profile.
- Email/password and Google authentication integration through Firebase Authentication.
- Firestore user profile bootstrap and starter security rules.
- Server-side answer validation endpoint for the included demo question bank. Real Firebase XP awards are made on the server, not by trusting browser-submitted XP values.
- PWA manifest, install icon, service worker and offline fallback page.
- Local demo mode that works before Firebase is configured.

> **Important:** This is a deployable product starter, not a fully populated curriculum or finished production LMS. The subject catalogue and four practice questions are sample content. Lesson authoring, a large reviewed question bank, teacher/admin workflows, advanced analytics, social features, and a production AI tutor still need to be built and content-reviewed before a public launch.

## Requirements

- Node.js 20.9 or newer
- npm
- A Firebase project for real accounts and cross-device data

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. With no Firebase variables configured, the site runs in local demo mode. Demo profile data is saved in that browser only; it is not a real account and does not sync across devices.

## Firebase setup

1. Create a Firebase project.
2. Add a Web App in Firebase Project Settings.
3. Enable **Authentication → Sign-in method → Email/Password**.
4. Enable **Google** sign-in and configure the OAuth consent screen / authorised domains.
5. Create a **Cloud Firestore** database.
6. Copy the web app configuration into the `NEXT_PUBLIC_FIREBASE_*` variables in `.env.local`.
7. Publish the included Firestore rules from `firestore.rules`.
8. Create a Firebase service account in Project Settings → Service Accounts. Store its JSON securely as the server-only `FIREBASE_SERVICE_ACCOUNT_JSON` environment variable. Do not prefix it with `NEXT_PUBLIC_` and never commit it.

The API endpoint `/api/complete-question` checks answers against its server-side allow-listed demo question bank. When a valid Firebase ID token and Firebase Admin credentials are configured, it records attempts and awards at most 20 XP per correct answer, capped at 200 XP per UTC day. In demo mode the same endpoint checks answers but any XP shown is local to that browser. Replace the sample question bank with your full reviewed content system and robust abuse controls before launch. Do not accept client-provided XP totals.

The current Firestore rules intentionally prevent clients from changing XP or other protected account fields. Server-side admin credentials are required for answer awards. If you modify the data model, update the rules and test them in the Firebase Emulator Suite.

## Deploy to Vercel

### Option A — GitHub import

1. Create a new GitHub repository named `lock-in-2027`.
2. Extract this project ZIP.
3. In the extracted folder, initialise Git and push the project:

```bash
git init
git add .
git commit -m "Initial Lock In 2027 platform"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/lock-in-2027.git
git push -u origin main
```

4. In Vercel, choose **Add New → Project**, import `YOUR-USERNAME/lock-in-2027`, and keep the detected Next.js settings.
5. Add the environment variables from `.env.example` in Vercel → Project Settings → Environment Variables.
6. Add `FIREBASE_SERVICE_ACCOUNT_JSON` only as a server-side Vercel environment variable (Production, Preview as appropriate). Never place the service-account JSON in the repository.
7. Deploy. Add the deployed Vercel domain to Firebase Authentication's authorised domains.

### Option B — Vercel CLI

```bash
npm install
npx vercel
npx vercel --prod
```

Add the same Firebase environment variables in the Vercel project settings before using real accounts.

## PWA installation

After deploying over HTTPS, open the site on a supported browser and use its **Install app** or **Add to Home Screen** option. The service worker caches a small shell and static Next.js assets. It does not yet provide full offline lessons, offline quiz submission, or background sync.

## Project structure

```text
src/
  app/
    api/complete-question/   Server-side demo answer validation
    dashboard/               Learner dashboard
    leaderboard/              Sample leaderboard
    login/                    Login route
    practice/                 Interactive practice demo
    profile/                  Learner profile
    signup/                   Registration route
    subjects/                 Subject catalogue
  components/                 UI, navigation, auth, 3D hero
  lib/                        Firebase and sample data
public/                       PWA manifest, service worker, icon, offline page
firestore.rules               Starter Firestore security rules
```

## Before a public launch

- Replace sample content with reviewed, curriculum-aligned content and cite content sources where needed.
- Build a CMS / authoring workflow and teacher approval process.
- Add account deletion, data export, privacy controls, moderation and reporting workflows.
- Review privacy, child-safety, accessibility and applicable laws for every launch region.
- Add rate limiting, App Check, monitoring, automated tests, backups and security review.
- Add real leaderboard aggregation and privacy-aware participation settings.
- Complete the profile editor and year-level persistence workflows.
- Add production AI tutor APIs only through server routes, with quota controls and age-appropriate safeguards.

## License

No license has been selected. Choose and add a license before accepting external contributions or distributing the project publicly.
