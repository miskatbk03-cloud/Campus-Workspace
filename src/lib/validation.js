// Institutional emails must end with "ac.bd" — subdomains are allowed.
//   student@iiuc.ac.bd         ✔
//   name@cse.university.ac.bd  ✔
//   name@gmail.com             ✘
const EMAIL_FORMAT = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const INSTITUTIONAL = /@([a-z0-9-]+\.)*ac\.bd$/i;

export const isValidEmail = (email) => EMAIL_FORMAT.test(email.trim());
export const isInstitutionalEmail = (email = "") => INSTITUTIONAL.test(email.trim());

// Returns an error message, or "" if the email is fine.
export function validateEmail(email) {
  if (!email.trim()) return "Enter your institutional email.";
  if (!isValidEmail(email)) return "Enter a valid email address.";
  if (!isInstitutionalEmail(email)) return "Use your institutional email (it must end with ac.bd).";
  return "";
}

export function validatePassword(password) {
  if (!password) return "Enter a password.";
  if (password.length < 8) return "Use at least 8 characters.";
  if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) return "Include at least one letter and one number.";
  return "";
}

export const NOTE_TITLE_MAX = 100;
export const NOTE_CONTENT_MAX = 5000;

export function validateNote({ title, content }) {
  const errors = {};
  if (!title.trim()) errors.title = "Give your note a title.";
  else if (title.length > NOTE_TITLE_MAX) errors.title = `Title can be at most ${NOTE_TITLE_MAX} characters.`;
  if (!content.trim()) errors.content = "Write something in the note.";
  else if (content.length > NOTE_CONTENT_MAX) errors.content = `Content can be at most ${NOTE_CONTENT_MAX} characters.`;
  return errors;
}
