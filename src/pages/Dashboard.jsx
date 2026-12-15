import { Link, useNavigate } from "react-router-dom";
import { Plus, NotebookPen, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import RecentNotes from "@/components/dashboard/RecentNotes";
import ActivityList from "@/components/dashboard/ActivityList";
import { useAuth } from "@/context/AuthContext";
import { useNotes } from "@/hooks/useNotes";
import { formatToday, toDate } from "@/lib/format";
import { getErrorMessage } from "@/lib/firebaseErrors";

export default function Dashboard() {
  const { user } = useAuth();
  const { notes, loading, error, reload } = useNotes();
  const navigate = useNavigate();

  // Use the saved name if there is one, otherwise the part of the email before "@".
  const name = user.displayName?.split(" ")[0] || user.email.split("@")[0];

  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const thisWeek = notes.filter((n) => (toDate(n.createdAt)?.getTime() ?? Date.now()) >= weekAgo).length;

  const goToNewNote = () => navigate("/notes", { state: { openNew: true } });

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">{formatToday()}</p>
          <h1 className="mt-1 text-2xl font-semibold sm:text-3xl">Welcome back, {name}</h1>
        </div>
        <Button variant="brand" onClick={goToNewNote}><Plus /> New note</Button>
      </div>

      {/* Counts — shown as one connected strip instead of separate cards */}
      <div className="mt-8 grid grid-cols-2 divide-x rounded-xl border bg-card shadow-soft">
        <div className="p-5">
          <p className="text-sm text-muted-foreground">Total notes</p>
          {loading ? <Skeleton className="mt-2 h-8 w-12" /> : <p className="mt-1 font-display text-3xl font-semibold">{error ? "–" : notes.length}</p>}
        </div>
        <div className="p-5">
          <p className="text-sm text-muted-foreground">Created this week</p>
          {loading ? <Skeleton className="mt-2 h-8 w-12" /> : <p className="mt-1 font-display text-3xl font-semibold">{error ? "–" : thisWeek}</p>}
        </div>
      </div>

      <div className="mt-6">
        {loading ? (
          <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]" aria-hidden="true">
            <Skeleton className="h-64 rounded-xl" />
            <Skeleton className="h-64 rounded-xl" />
          </div>
        ) : error ? (
          <div className="flex flex-col items-center rounded-xl border border-dashed px-6 py-14 text-center">
            <AlertCircle className="h-8 w-8 text-destructive" />
            <h2 className="mt-4 text-lg font-semibold">Could not load your notes</h2>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">{getErrorMessage(error)}</p>
            <Button variant="outline" className="mt-5" onClick={reload}>Try again</Button>
          </div>
        ) : notes.length === 0 ? (
          <div className="flex flex-col items-center rounded-xl border border-dashed px-6 py-16 text-center">
            <NotebookPen className="h-8 w-8 text-muted-foreground" />
            <h2 className="mt-4 text-lg font-semibold">Your workspace is empty</h2>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">Create your first note and it will show up here.</p>
            <Button variant="brand" className="mt-5" onClick={goToNewNote}><Plus /> Create a note</Button>
          </div>
        ) : (
          <>
            <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
              <RecentNotes notes={notes.slice(0, 4)} />
              <ActivityList notes={notes.slice(0, 5)} />
            </div>
            <div className="mt-6">
              <Button asChild variant="outline"><Link to="/notes">View all notes</Link></Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
