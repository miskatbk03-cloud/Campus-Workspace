import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/firebase/config";
import { refreshVerification } from "@/firebase/auth";
import { isInstitutionalEmail } from "@/lib/validation";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [emailVerified, setEmailVerified] = useState(false);
  // "loading" stays true until Firebase tells us who is signed in. Routes wait
  // for this so a refresh never bounces a logged-in user to /login.
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setEmailVerified(Boolean(firebaseUser?.emailVerified));
      setLoading(false);
    });
    return unsubscribe; // stop listening when the app unmounts
  }, []);

  // Called after the user says "I've verified my email".
  const refreshUser = useCallback(async () => {
    const verified = await refreshVerification();
    setEmailVerified(verified);
    return verified;
  }, []);

  const value = {
    user,
    loading,
    emailVerified,
    // Private pages need: signed in + verified + institutional email.
    isAllowed: Boolean(user) && emailVerified && isInstitutionalEmail(user.email),
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside <AuthProvider>");
  return context;
}
