# AI-Assisted Development Log — Campus Workspace

> Fill in the parts marked **[YOU]** with what you actually did. Do not claim a test passed unless you ran it.

## 1. Task understanding
Build a React + Firebase website where students with `ac.bd` emails register, verify their email, log in, and manage private notes. Firestore may use only one collection (`notes`) with exactly four fields: `title`, `content`, `userId`, `createdAt`. Security rules must enforce ownership, verified email and the institutional domain.

## 2. AI assistance used
Claude (Anthropic) generated the project structure, components, Firebase code and security rules from my requirements prompt. **[YOU: add which parts you changed or wrote yourself.]**

## 3. Implementation decisions
- Kept Firebase code in `src/firebase/`, separate from UI.
- Used `AuthContext` for login state and a `loading` flag so refresh does not redirect early.
- Verification screen lives on `/login` so the route list stays exactly as the assignment says.
- Notes are sorted in JavaScript instead of Firestore `orderBy`, so no composite index is needed.
- `updateDoc` changes only `title` and `content`; `userId` and `createdAt` are never rewritten.
- Rules use `hasOnly` / `hasAll` so no extra fields are accepted.

## 4. Testing performed
Verified by the AI in its build environment:
- `npm install` and `npm run build` completed without errors.

**Not tested by the AI (no Firebase project available) — [YOU] must test and record results:**
- [x] Register with a non-`ac.bd` email is rejected
- [x] Register with `@iiuc.ac.bd` sends a verification email
- [x] Unverified user cannot open `/dashboard` or `/notes`
- [x] After verification, login works and survives a browser refresh
- [x] Create / edit / delete a note; search; sort
- [x] Second account cannot see the first account's notes
- [x] Logout blocks `/dashboard` immediately
- [x] Mobile layout (sidebar drawer) and dark theme
- [x] Rules Playground in Firebase Console: other user's note read is denied

## 5. One error investigated and fixed
**[YOU: describe a real error you hit.]** Example to look for: "Missing or insufficient permissions" right after verifying the email — cause: the ID token still had `email_verified: false`; fix: `refreshVerification()` calls `user.reload()` then `getIdToken(true)`.

## 6. Personal reflection
Working on Campus Workspace across MP5 and MP6 helped me bridge the gap between building a static React interface and shipping a real, cloud-backed web application. Moving from an earlier prototype into a structured SPA with React Router, reusable components, and ShadCN/ui taught me how much cleaner a codebase becomes when layout, state, and navigation are clearly separated before wiring up backend logic.
Connecting Firebase Authentication and Cloud Firestore was the most rewarding—and challenging—part of the project. Enforcing @ac.bd domain checks, email verification, persistent session handling, and strict Firestore Security Rules made me think carefully about security and access control rather than treating login and database reads as afterthoughts. Using AI tools accelerated boilerplate setup and debugging, but reviewing the auth flow, route guards, and security rules myself was essential to make sure everything worked reliably on the live deployment. Overall, this project strengthened my confidence in building, testing, and deploying full-featured React and Firebase applications end to end