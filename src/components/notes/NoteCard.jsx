import { Pencil, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/format";

export default function NoteCard({ note, onEdit, onDelete }) {
  return (
    <Card className="flex flex-col p-5">
      <h3 className="break-words font-display text-base font-semibold leading-snug">{note.title}</h3>
      <p className="mt-2 line-clamp-5 flex-1 whitespace-pre-wrap break-words text-sm leading-relaxed text-muted-foreground">{note.content}</p>
      <div className="mt-4 flex items-center justify-between border-t pt-3">
        <span className="text-xs text-muted-foreground">{formatDate(note.createdAt)}</span>
        <div className="flex gap-1">
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onEdit(note)} aria-label={`Edit ${note.title}`}><Pencil /></Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => onDelete(note)} aria-label={`Delete ${note.title}`}><Trash2 /></Button>
        </div>
      </div>
    </Card>
  );
}
