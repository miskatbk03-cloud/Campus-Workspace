import { Link } from "react-router-dom";
import { ShieldCheck, Laptop, Lock } from "lucide-react";
import Logo from "@/components/layout/Logo";
import ThemeToggle from "@/components/layout/ThemeToggle";

const points = [
  { icon: ShieldCheck, text: "Only verified university emails can sign in." },
  { icon: Lock, text: "Your notes are private. Nobody else can read them." },
  { icon: Laptop, text: "Open the same notes on your phone or laptop." },
];

export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_1.05fr]">
      <div className="flex flex-col px-4 py-6 sm:px-10">
        <div className="flex items-center justify-between">
          <Logo />
          <ThemeToggle />
        </div>
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">
          <h1 className="text-2xl font-semibold sm:text-3xl">{title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
          <div className="mt-8">{children}</div>
          {footer && <p className="mt-6 text-center text-sm text-muted-foreground">{footer}</p>}
        </div>
        <Link to="/" className="text-center text-xs text-muted-foreground hover:text-foreground">← Back to home</Link>
      </div>

      {/* Brand panel — hidden on small screens */}
      <aside className="hidden bg-primary p-12 text-primary-foreground lg:flex lg:flex-col lg:justify-between">
        <p className="font-display text-3xl font-semibold leading-tight tracking-tight">Your Academic Life,<br />Organized.</p>
        <ul className="space-y-5">
          {points.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-start gap-3 text-sm opacity-90">
              <Icon className="mt-0.5 h-4 w-4 shrink-0" />
              {text}
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
