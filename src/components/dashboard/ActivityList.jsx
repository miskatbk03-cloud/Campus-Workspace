import { Card } from "@/components/ui/card";
import { timeAgo } from "@/lib/format";

// Notes only store a "createdAt" time, so activity is "note created".
export default function ActivityList({ notes }) {
  return (
    <Card>
      <div className="border-b px-5 py-4">
        <h2 className="text-base font-semibold">Recent activity</h2>
      </div>
      <ul className="space-y-4 p-5">
        {notes.map((note) => (
          <li key={note.id} className="flex gap-3">
            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />
            <div className="min-w-0">
              <p className="truncate text-sm">You created <span className="font-medium">{note.title}</span></p>
              <p className="text-xs text-muted-foreground">{timeAgo(note.createdAt)}</p>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
