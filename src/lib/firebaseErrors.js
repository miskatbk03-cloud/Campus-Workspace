// Turns Firebase error codes into messages a student can act on.
const messages = {
  "auth/email-already-in-use": "An account with this email already exists. Try logging in instead.",
  "auth/invalid-email": "That email address is not valid.",
  "auth/weak-password": "Password is too weak. Use at least 8 characters with letters and numbers.",
  "auth/invalid-credential": "Email or password is incorrect.",
  "auth/user-not-found": "No account found with this email.",
  "auth/wrong-password": "Email or password is incorrect.",
  "auth/too-many-requests": "Too many attempts. Wait a few minutes and try again.",
  "auth/network-request-failed": "Network problem. Check your connection and try again.",
  "auth/user-disabled": "This account has been disabled.",
  "permission-denied": "You do not have permission to do that. Make sure your email is verified.",
  unavailable: "Cannot reach the server right now. Check your connection.",
};

export function getErrorMessage(error) {
  return messages[error?.code] || "Something went wrong. Please try again.";
}
