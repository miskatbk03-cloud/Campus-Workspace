import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

// The mark is a small notebook: one rounded square, two ruled lines.
export function LogoMark({ className }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("h-8 w-8", className)} aria-hidden="true">
      <rect width="32" height="32" rx="8" className="fill-brand" />
      <path d="M10 9h9a3 3 0 0 1 3 3v11H13a3 3 0 0 1-3-3V9Z" fill="none" stroke="white" strokeWidth="2" strokeLinejoin="round" className="stroke-brand-foreground" />
      <path d="M14 14h5M14 18h3" stroke="white" strokeWidth="2" strokeLinecap="round" className="stroke-brand-foreground" />
    </svg>
  );
}

export default function Logo({ to = "/", className }) {
  return (
    <Link to={to} className={cn("inline-flex items-center gap-2.5 rounded-md", className)}>
      <LogoMark />
      <span className="font-display text-lg font-semibold tracking-tight">Campus Workspace</span>
    </Link>
  );
}
