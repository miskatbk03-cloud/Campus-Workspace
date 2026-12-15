import { useState } from "react";
import { MailCheck, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { logoutUser, resendVerificationEmail } from "@/firebase/auth";
import { getErrorMessage } from "@/lib/firebaseErrors";

// Shown on /login when someone is signed in but has not verified their email yet.
export default function VerifyEmailPanel() {
  const { user, refreshUser } = useAuth();
  const [checking, setChecking] = useState(false);
  const [sending, setSending] = useState(false);

  const handleCheck = async () => {
    setChecking(true);
    try {
      const verified = await refreshUser();
      if (verified) toast.success("Email verified. Welcome!");
      else toast.error("Not verified yet. Open the link in your email first, then try again.");
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setChecking(false);
    }
  };

  const handleResend = async () => {
    setSending(true);
    try {
      await resendVerificationEmail();
      toast.success("Verification email sent. Check your inbox and spam folder.");
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-soft text-brand">
        <MailCheck className="h-5 w-5" />
      </div>
      <p className="text-sm leading-relaxed text-muted-foreground">
        We sent a verification link to <span className="font-medium text-foreground">{user?.email}</span>. Open it, then come back and continue.
      </p>
      <div className="space-y-2">
        <Button className="w-full" variant="brand" onClick={handleCheck} disabled={checking}>
          {checking && <Loader2 className="animate-spin" />} I've verified my email
        </Button>
        <Button className="w-full" variant="outline" onClick={handleResend} disabled={sending}>
          {sending && <Loader2 className="animate-spin" />} Resend verification email
        </Button>
        <Button className="w-full" variant="ghost" onClick={() => logoutUser()}>Use a different account</Button>
      </div>
    </div>
  );
}
