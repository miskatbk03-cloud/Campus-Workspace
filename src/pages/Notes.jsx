import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Plus, Search, NotebookPen, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import NoteCard from "@/components/notes/NoteCard";
import NoteDialog from "@/components/notes/NoteDialog";
import DeleteNoteDialog from "@/components/notes/DeleteNoteDialog";
import NotesSkeleton from "@/components/notes/NotesSkeleton";
import { useNotes } from "@/hooks/useNotes";
import { toDate } from "@/lib/format";
import { getErrorMessage } from "@/lib/firebaseErrors";

export default function Notes() {
  const { notes, loading, error, reload, addNote, editNote, removeNote } = useNotes();
  const location = useLocation();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null); // null = creating a new note
  const [noteToDelete, setNoteToDelete] = useState(null);

  // The dashboard's "New note" button sends us here with { openNew: true }.
  useEffect(() => {
    if (location.state?.openNew) {
      setEditingNote(null);
      setDialogOpen(true);
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [location, navigate]);

  // Search by title + content, then sort. useMemo avoids re-doing this on every keystroke elsewhere.
  const visibleNotes = useMemo(() => {
    const term = search.trim().toLowerCase();
    const filtered = term ? notes.filter((n) => n.title.toLowerCase().includes(term) || n.content.toLowerCase().includes(term)) : notes;
    const time = (n) => toDate(n.createdAt)?.getTime() ?? Date.now();
    return [...filtered].sort((a, b) => (sort === "newest" ? time(b) - time(a) : time(a) - time(b)));
  }, [notes, search, sort]);

  const openNew = () => { setEditingNote(null); setDialogOpen(true); };
  const openEdit = (note) => { setEditingNote(note); setDialogOpen(true); };

  const handleSave = async (values) => {
    try {
      if (editingNote) {
        await editNote(editingNote.id, values);
        toast.success("Note updated.");
      } else {
        await addNote(values);
        toast.success("Note saved.");
      }
    } catch (err) {
      toast.error(getErrorMessage(err));
      throw err; // tells the dialog to stay open
    }
  };

  const handleDelete = async (note) => {
    try {
      await removeNote(note.id);
      toast.success("Note deleted.");
    } catch (err) {
      toast.error(getErrorMessage(err));
      throw err;
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold sm:text-3xl">My Notes</h1>
          <p className="mt-1 text-sm text-muted-foreground">Only you can see these notes.</p>
        </div>
        <Button variant="brand" onClick={openNew}><Plus /> New note</Button>
      </div>

      {/* Search + sort */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by title or content" className="pl-9" aria-label="Search notes" />
        </div>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          aria-label="Sort notes"
          className="h-10 rounded-lg border border-input bg-card px-3 text-sm sm:w-44"
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </div>

      <div className="mt-6">
        {loading ? (
          <NotesSkeleton />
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
            <h2 className="mt-4 text-lg font-semibold">No notes yet</h2>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">Write your first note. It will be saved to your account and available on every device.</p>
            <Button variant="brand" className="mt-5" onClick={openNew}><Plus /> Write a note</Button>
          </div>
        ) : visibleNotes.length === 0 ? (
          <div className="rounded-xl border border-dashed px-6 py-14 text-center">
            <h2 className="text-lg font-semibold">No matching notes</h2>
            <p className="mt-1 text-sm text-muted-foreground">Nothing matches “{search}”. Try a different word.</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleNotes.map((note) => (
              <NoteCard key={note.id} note={note} onEdit={openEdit} onDelete={setNoteToDelete} />
            ))}
          </div>
        )}
      </div>

      <NoteDialog open={dialogOpen} onOpenChange={setDialogOpen} note={editingNote} onSave={handleSave} />
      <DeleteNoteDialog note={noteToDelete} onOpenChange={(open) => !open && setNoteToDelete(null)} onConfirm={handleDelete} />
    </div>
  );
}
