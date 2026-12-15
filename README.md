# Campus Workspace

> **Your Academic Life, Organized.**

CSE-2340 Software Development I — Mini Project 5 & 6.
**Live App:https://campus-workspace-fcd25.web.app
**Github repo Link:**https://github.com/miskatbk03-cloud/Campus-Workspace
## 1. Introduction

Campus Workspace is a private notes website for university students. A student registers with an institutional email (ending in `ac.bd`), verifies it, logs in, and manages personal notes that are available from any device.

## 2. Features

- Register, verify email, log in, log out, reset password (Firebase Authentication)
- Only institutional emails ending in `ac.bd` (subdomains allowed, e.g. `cse.university.ac.bd`)
- Protected routes: `/dashboard` and `/notes` need a logged-in, verified user
- Dashboard: welcome message, date, note counts, recent notes, recent activity
- Notes: create, read, update, delete, search (title + content), sort newest/oldest, character counters, delete confirmation
- Light/dark theme, responsive sidebar and mobile menu, toasts, skeleton loading, custom 404 page

## 3. Technology stack

React 18 · Vite · JavaScript · React Router DOM · Tailwind CSS 3 · shadcn/ui-style components (Radix UI) · Lucide React · Sonner · Firebase Authentication · Cloud Firestore · React Context API

## 4. Installation

```bash
npm install
cp .env.example .env     # Windows: copy .env.example .env
# fill in the values in .env (see section 5)
npm run dev
```

## 5. Environment variables

Create a `.env` file in the project root (it is ignored by Git):

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

Find them in Firebase Console → Project settings → General → Your apps → Web app.

## 6. Firebase configuration

1. Create a Firebase project and add a **Web app**.
2. **Authentication → Sign-in method** → enable **Email/Password**.
3. **Authentication → Settings → Authorized domains** → add your Vercel domain after deploying.
4. **Firestore Database** → create a database (production mode).
5. Do **not** create any collection by hand. The app creates `notes` automatically.

### Data model (exactly one collection)

`notes` — each document has exactly:

| Field | Type |
|---|---|
| `title` | string |
| `content` | string |
| `userId` | string (Firebase Auth UID) |
| `createdAt` | Timestamp (`serverTimestamp()`) |

## 7. Firestore security rules

The full rules are in [`firestore.rules`](./firestore.rules). They require a signed-in user with a **verified** email ending in `ac.bd`, allow access only to documents where `userId` equals the user's UID, accept only the four fields with the correct types, and forbid changing `userId` or `createdAt` on update. Everything outside `notes` is denied.

Deploy them either by pasting the file into Firebase Console → Firestore → Rules → Publish, or with the CLI:

```bash
npm install -g firebase-tools
firebase login
firebase use --add        # choose your project
firebase deploy --only firestore:rules
```

## 8. Local development

```bash
npm run dev       # http://localhost:5173
npm run build     # production build in /dist
npm run preview   # preview the production build
```

## 9. Deployment (Vercel)

1. Push the project to GitHub (`.env` must not be committed).
2. Import the repository in Vercel (framework: Vite).
3. Add the six `VITE_FIREBASE_*` variables under Project Settings → Environment Variables.
4. Deploy. `vercel.json` makes page refreshes on `/dashboard` and `/notes` work.
5. Add the Vercel domain to Firebase Authentication → Authorized domains.

## Project structure

```
src/
  components/  layout/ ui/ notes/ dashboard/
  pages/       Home Login Register Dashboard Notes NotFound
  context/     AuthContext (login state), ThemeContext
  hooks/       useNotes (loads + changes the user's notes)
  firebase/    config.js auth.js firestore.js   ← all Firebase code lives here
  routes/      ProtectedRoute.jsx
  lib/         validation, formatting, error messages
```

## How the login flow works (for evaluation)

1. **Register** → `createUserWithEmailAndPassword` → `sendEmailVerification` → redirected to `/login`.
2. `/login` sees a signed-in but unverified user and shows the **Verify your email** screen (resend / "I've verified").
3. After clicking the email link, "I've verified my email" reloads the user and refreshes the ID token, so Firestore sees `email_verified: true`.
4. `ProtectedRoute` waits for Firebase (`loading`), then allows the page only when `isAllowed` is true (signed in + verified + `ac.bd`).
5. Firestore rules repeat the same checks on the server, so the frontend is not the only protection.
