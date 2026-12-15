import { Link } from "react-router-dom";
import { FileText } from "lucide-react";
import { Card } from "@/components/ui/card";
import { formatDate } from "@/lib/format";

export default function RecentNotes({ notes }) {
  return (
    <Card>
      <div className="flex items-center justify-between border-b px-5 py-4">
        <h2 className="text-base font-semibold">Recent notes</h2>
        <Link to="/notes" className="text-sm text-brand hover:underline">View all</Link>
      </div>
      <ul className="divide-y">
        {notes.map((note) => (
          <li key={note.id}>
            <Link to="/notes" className="flex items-start gap-3 px-5 py-3.5 transition-colors hover:bg-muted/60">
              <FileText className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{note.title}</p>
                <p className="truncate text-sm text-muted-foreground">{note.content}</p>
              </div>
              <span className="shrink-0 text-xs text-muted-foreground">{formatDate(note.createdAt)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Card>
  );
}
