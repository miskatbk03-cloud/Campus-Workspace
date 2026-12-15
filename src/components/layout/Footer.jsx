import { Link } from "react-router-dom";
import Logo from "@/components/layout/Logo";

export default function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 md:flex-row md:justify-between">
        <div className="max-w-xs space-y-3">
          <Logo />
          <p className="text-sm text-muted-foreground">Your Academic Life, Organized. A private notes workspace for university students.</p>
        </div>
        <div className="flex gap-12 text-sm">
          <div className="space-y-2">
            <p className="font-medium">Product</p>
            <a href="#features" className="block text-muted-foreground hover:text-foreground">Features</a>
            <a href="#how-it-works" className="block text-muted-foreground hover:text-foreground">How it works</a>
          </div>
          <div className="space-y-2">
            <p className="font-medium">Account</p>
            <Link to="/login" className="block text-muted-foreground hover:text-foreground">Log in</Link>
            <Link to="/register" className="block text-muted-foreground hover:text-foreground">Create account</Link>
          </div>
        </div>
      </div>
      <div className="border-t py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Campus Workspace · CSE-2340 Software Development I · Mini Project 5 &amp; 6
      </div>
    </footer>
  );
}
