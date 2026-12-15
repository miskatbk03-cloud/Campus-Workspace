import { Navigate, Outlet, useLocation } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

// Wraps /dashboard and /notes. Firestore rules enforce the same checks on the
// server, so this is a convenience for the user — not the only protection.
export default function ProtectedRoute() {
  const { user, loading, isAllowed } = useAuth();
  const location = useLocation();

  // 1) Wait until Firebase has told us who is signed in.
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center" role="status" aria-label="Loading">
        <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
      </div>
    );
  }

  // 2) Not signed in → login. 3) Signed in but not verified → login page shows the verification screen.
  if (!user || !isAllowed) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return <Outlet />;
}
