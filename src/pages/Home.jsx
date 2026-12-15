import { Link } from "react-router-dom";
import { ShieldCheck, Lock, Laptop, Search, NotebookPen, LayoutDashboard, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import PublicNavbar from "@/components/layout/PublicNavbar";
import Footer from "@/components/layout/Footer";
import { LogoMark } from "@/components/layout/Logo";
import { useAuth } from "@/context/AuthContext";

const features = [
  { icon: Lock, title: "Private by default", text: "Every note belongs to your account. Database rules stop anyone else from reading or changing it." },
  { icon: ShieldCheck, title: "University emails only", text: "Sign-up accepts addresses ending in ac.bd, and you must confirm your email before you get in." },
  { icon: Laptop, title: "Pick up on any device", text: "Write on your laptop in class, review on your phone on the bus. Your notes are already there." },
  { icon: Search, title: "Find notes quickly", text: "Search by title or content, and switch between newest and oldest first." },
];

const steps = [
  { title: "Register with your university email", text: "Create an account with an address that ends in ac.bd." },
  { title: "Verify your email", text: "Open the link we send you. This keeps your workspace limited to real students." },
  { title: "Start writing notes", text: "Add, edit, search and delete notes from your private dashboard." },
];

// A small drawing of the product. It is decoration only, so screen readers skip it.
function ProductPreview() {
  const rows = [
    { t: "Lecture notes", d: "Key definitions to revise before the class test." },
    { t: "Assignment checklist", d: "Report outline, references, final proofread." },
    { t: "Lab ideas", d: "Questions to ask the instructor next week." },
  ];
  return (
    <div aria-hidden="true" className="overflow-hidden rounded-xl border bg-card shadow-soft">
      <div className="flex items-center gap-1.5 border-b px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
        <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
        <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
      </div>
      <div className="grid grid-cols-[150px_1fr]">
        <div className="hidden space-y-1 border-r p-3 sm:block">
          <div className="mb-3 flex items-center gap-2 px-1"><LogoMark className="h-5 w-5" /><span className="font-display text-xs font-semibold">Campus Workspace</span></div>
          <div className="flex items-center gap-2 rounded-md px-2 py-1.5 text-xs text-muted-foreground"><LayoutDashboard className="h-3.5 w-3.5" /> Dashboard</div>
          <div className="flex items-center gap-2 rounded-md bg-brand-soft px-2 py-1.5 text-xs font-medium text-brand"><NotebookPen className="h-3.5 w-3.5" /> My Notes</div>
        </div>
        <div className="col-span-2 p-4 sm:col-span-1">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-display text-sm font-semibold">My Notes</span>
            <span className="flex items-center gap-1 rounded-md bg-brand px-2 py-1 text-[11px] font-medium text-brand-foreground"><Plus className="h-3 w-3" /> New note</span>
          </div>
          <div className="space-y-2">
            {rows.map((r) => (
              <div key={r.t} className="rounded-lg border p-3">
                <p className="text-sm font-medium">{r.t}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{r.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const { isAllowed } = useAuth();

  return (
    <div className="min-h-screen">
      <PublicNavbar />

      <main>
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <h1 className="text-4xl font-semibold leading-[1.1] sm:text-5xl">Your Academic Life, Organized.</h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
              Campus Workspace is a private place for university students to keep lecture notes, assignment reminders and ideas. Sign in with your institutional email and your notes follow you across devices.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {isAllowed ? (
                <Button asChild variant="brand" size="lg"><Link to="/dashboard">Open dashboard</Link></Button>
              ) : (
                <>
                  <Button asChild variant="brand" size="lg"><Link to="/register">Get started</Link></Button>
                  <Button asChild variant="outline" size="lg"><Link to="/login">Log in</Link></Button>
                </>
              )}
            </div>
            <p className="mt-4 text-sm text-muted-foreground">Works with any email ending in ac.bd.</p>
          </div>
          <ProductPreview />
        </section>

        {/* Features */}
        <section id="features" className="scroll-mt-16 border-t bg-card/50">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
            <h2 className="max-w-lg text-3xl font-semibold">Built for notes, not for noise</h2>
            <p className="mt-3 max-w-xl text-muted-foreground">Everything you need to keep your study notes in one place, and nothing that gets in the way.</p>
            <div className="mt-10 grid overflow-hidden rounded-xl border bg-card sm:grid-cols-2">
              {features.map(({ icon: Icon, title, text }, i) => (
                <div key={title} className={`p-6 ${i % 2 === 0 ? "sm:border-r" : ""} ${i < 2 ? "border-b" : i === 2 ? "border-b sm:border-b-0" : ""}`}>
                  <Icon className="h-5 w-5 text-brand" />
                  <h3 className="mt-4 text-base font-semibold">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works — a real sequence, so numbered */}
        <section id="how-it-works" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-16 sm:px-6 md:py-20">
          <h2 className="text-3xl font-semibold">How it works</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-sm font-semibold text-brand">{i + 1}</span>
                <div>
                  <h3 className="font-semibold">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Call to action */}
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 md:pb-20">
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl bg-primary p-8 text-primary-foreground md:flex-row md:items-center md:p-10">
            <div>
              <h2 className="text-2xl font-semibold">Set up your workspace in a minute</h2>
              <p className="mt-2 text-sm opacity-80">Register with your university email and write your first note.</p>
            </div>
            <Button asChild size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
              <Link to={isAllowed ? "/dashboard" : "/register"}>{isAllowed ? "Open dashboard" : "Create your account"}</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
