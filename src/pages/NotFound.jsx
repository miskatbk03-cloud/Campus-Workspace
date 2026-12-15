import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Logo from "@/components/layout/Logo";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <Logo className="mb-10" />
      <p className="font-display text-6xl font-semibold text-brand">404</p>
      <h1 className="mt-4 text-2xl font-semibold">This page does not exist</h1>
      <p className="mt-2 max-w-sm text-sm text-muted-foreground">The link may be broken, or the page may have been moved.</p>
      <Button asChild variant="brand" className="mt-8"><Link to="/">Go to home</Link></Button>
    </div>
  );
}
