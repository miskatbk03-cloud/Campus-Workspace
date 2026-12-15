import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  signOut,
  updateProfile,
  setPersistence,
  browserLocalPersistence,
} from "firebase/auth";
import { auth } from "./config";

// Create the account, save the (optional) name, and send the verification email.
export async function registerUser({ fullName, email, password }) {
  const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
  if (fullName?.trim()) await updateProfile(credential.user, { displayName: fullName.trim() });
  await sendEmailVerification(credential.user);
  return credential.user;
}

export async function loginUser(email, password) {
  // Keep the user signed in after a refresh. Firebase stores its own session
  // securely; we never touch passwords or tokens ourselves.
  await setPersistence(auth, browserLocalPersistence);
  const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
  return credential.user;
}

export const logoutUser = () => signOut(auth);

export const resendVerificationEmail = () => sendEmailVerification(auth.currentUser);

export const sendResetEmail = (email) => sendPasswordResetEmail(auth, email.trim());

// After the user clicks the link in their email, reload the user and force a
// fresh ID token — Firestore rules read "email_verified" from that token.
export async function refreshVerification() {
  const user = auth.currentUser;
  if (!user) return false;
  await user.reload();
  await user.getIdToken(true);
  return user.emailVerified;
}
