import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import AuthShell from "@/components/layout/AuthShell";
import FormField from "@/components/layout/FormField";
import PasswordInput from "@/components/layout/PasswordInput";
import { useAuth } from "@/context/AuthContext";
import { registerUser } from "@/firebase/auth";
import { validateEmail, validatePassword } from "@/lib/validation";
import { getErrorMessage } from "@/lib/firebaseErrors";

export default function Register() {
  const { isAllowed } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: "", email: "", password: "", confirmPassword: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  if (isAllowed) return <Navigate to="/dashboard" replace />;

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Validate on the client first so the user gets instant feedback.
    const newErrors = {
      email: validateEmail(form.email),
      password: validatePassword(form.password),
      confirmPassword: form.confirmPassword !== form.password ? "Passwords do not match." : "",
    };
    setErrors(newErrors);
    if (Object.values(newErrors).some(Boolean)) return;

    setSubmitting(true);
    try {
      await registerUser(form);
      toast.success("Account created. We sent a verification email.");
      navigate("/login"); // the login page shows the "verify your email" screen
    } catch (err) {
      const message = getErrorMessage(err);
      setErrors({ form: message });
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle="Use your university email. We will send a link to confirm it."
      footer={<>Already have an account? <Link to="/login" className="font-medium text-brand hover:underline">Log in</Link></>}
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {errors.form && <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive" role="alert">{errors.form}</p>}

        <FormField id="fullName" label="Full name (optional)">
          <Input id="fullName" autoComplete="name" value={form.fullName} onChange={update("fullName")} />
        </FormField>

        <FormField id="email" label="Institutional email" error={errors.email}>
          <Input id="email" type="email" autoComplete="email" placeholder="you@iiuc.ac.bd" value={form.email} onChange={update("email")} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
        </FormField>

        <FormField id="password" label="Password" error={errors.password} hint="At least 8 characters, with a letter and a number.">
          <PasswordInput id="password" autoComplete="new-password" value={form.password} onChange={update("password")} aria-invalid={!!errors.password} />
        </FormField>

        <FormField id="confirmPassword" label="Confirm password" error={errors.confirmPassword}>
          <PasswordInput id="confirmPassword" autoComplete="new-password" value={form.confirmPassword} onChange={update("confirmPassword")} aria-invalid={!!errors.confirmPassword} />
        </FormField>

        <Button type="submit" variant="brand" className="w-full" disabled={submitting}>
          {submitting && <Loader2 className="animate-spin" />} Create account
        </Button>
      </form>
    </AuthShell>
  );
}
