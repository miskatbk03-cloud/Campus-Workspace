import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import AuthShell from "@/components/layout/AuthShell";
import FormField from "@/components/layout/FormField";
import PasswordInput from "@/components/layout/PasswordInput";
import VerifyEmailPanel from "@/components/layout/VerifyEmailPanel";
import { useAuth } from "@/context/AuthContext";
import { loginUser, logoutUser, sendResetEmail } from "@/firebase/auth";
import { isInstitutionalEmail, isValidEmail, validateEmail } from "@/lib/validation";
import { getErrorMessage } from "@/lib/firebaseErrors";

export default function Login() {
  const { user, loading, isAllowed } = useAuth();
  const location = useLocation();
  const [mode, setMode] = useState("login"); // "login" | "reset"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  if (loading) return null;

  // Already allowed in → go where they were heading (or the dashboard).
  if (isAllowed) return <Navigate to={location.state?.from || "/dashboard"} replace />;

  // Signed in with a valid institutional email, but not verified yet.
  if (user && isInstitutionalEmail(user.email)) {
    return (
      <AuthShell title="Verify your email" subtitle="One more step before you can open your workspace.">
        <VerifyEmailPanel />
      </AuthShell>
    );
  }

  const handleLogin = async (e) => {
    e.preventDefault();
    const newErrors = { email: validateEmail(email), password: password ? "" : "Enter your password." };
    setErrors(newErrors);
    if (Object.values(newErrors).some(Boolean)) return;

    setSubmitting(true);
    try {
      const signedIn = await loginUser(email, password);
      // Safety net: only institutional accounts may use the app.
      if (!isInstitutionalEmail(signedIn.email)) {
        await logoutUser();
        setErrors({ form: "Only institutional emails (ending with ac.bd) can use Campus Workspace." });
        return;
      }
      if (!signedIn.emailVerified) toast.info("Please verify your email to continue.");
      else toast.success("Welcome back!");
      // The AuthContext updates and this component re-renders into the right screen.
    } catch (err) {
      const message = getErrorMessage(err);
      setErrors({ form: message });
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = async (e) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setErrors({ email: "Enter the email you registered with." });
      return;
    }
    setSubmitting(true);
    try {
      await sendResetEmail(email);
    } catch (err) {
      // Network and rate-limit errors are shown; "user not found" is not, to avoid revealing who has an account.
      if (err.code === "auth/network-request-failed" || err.code === "auth/too-many-requests") {
        setErrors({ form: getErrorMessage(err) });
        setSubmitting(false);
        return;
      }
    }
    toast.success("If an account exists for that email, a reset link is on its way.");
    setErrors({});
    setMode("login");
    setSubmitting(false);
  };

  if (mode === "reset") {
    return (
      <AuthShell title="Reset your password" subtitle="Enter your email and we will send you a reset link.">
        <form onSubmit={handleReset} className="space-y-4" noValidate>
          {errors.form && <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive" role="alert">{errors.form}</p>}
          <FormField id="reset-email" label="Email" error={errors.email}>
            <Input id="reset-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!errors.email} />
          </FormField>
          <Button type="submit" variant="brand" className="w-full" disabled={submitting}>
            {submitting && <Loader2 className="animate-spin" />} Send reset link
          </Button>
          <Button type="button" variant="ghost" className="w-full" onClick={() => { setErrors({}); setMode("login"); }}>Back to log in</Button>
        </form>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title="Log in"
      subtitle="Welcome back. Use your institutional email."
      footer={<>New here? <Link to="/register" className="font-medium text-brand hover:underline">Create an account</Link></>}
    >
      <form onSubmit={handleLogin} className="space-y-4" noValidate>
        {errors.form && <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive" role="alert">{errors.form}</p>}

        <FormField id="email" label="Email" error={errors.email}>
          <Input id="email" type="email" autoComplete="email" placeholder="you@iiuc.ac.bd" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
        </FormField>

        <FormField
          id="password"
          label="Password"
          error={errors.password}
          action={<button type="button" onClick={() => { setErrors({}); setMode("reset"); }} className="text-sm text-brand hover:underline">Forgot password?</button>}
        >
          <PasswordInput id="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} aria-invalid={!!errors.password} />
        </FormField>

        <Button type="submit" variant="brand" className="w-full" disabled={submitting}>
          {submitting && <Loader2 className="animate-spin" />} Log in
        </Button>
      </form>
    </AuthShell>
  );
}
