import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import FormField from "@/components/layout/FormField";
import { NOTE_TITLE_MAX, NOTE_CONTENT_MAX, validateNote } from "@/lib/validation";

// One dialog for both "New note" (note = null) and "Edit note" (note = existing note).
export default function NoteDialog({ open, onOpenChange, note, onSave }) {
  const isEditing = Boolean(note);
  const [values, setValues] = useState({ title: "", content: "" });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  // Each time the dialog opens, fill the form (editing) or clear it (new).
  useEffect(() => {
    if (open) {
      setValues({ title: note?.title ?? "", content: note?.content ?? "" });
      setErrors({});
    }
  }, [open, note]);

  const update = (field) => (e) => setValues((v) => ({ ...v, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validateNote(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSaving(true);
    try {
      await onSave(values); // the page shows the toast and handles errors
      onOpenChange(false);
    } catch {
      /* the page already showed an error toast; keep the dialog open so nothing is lost */
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(next) => !saving && onOpenChange(next)}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEditing ? "Edit note" : "New note"}</DialogTitle>
          <DialogDescription>{isEditing ? "Update the title or content, then save." : "Write something you want to keep."}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <FormField id="note-title" label="Title" error={errors.title}>
            <Input id="note-title" value={values.title} onChange={update("title")} maxLength={NOTE_TITLE_MAX + 20} aria-invalid={!!errors.title} placeholder="e.g. Data Structures — Lecture 7" />
            <p className={`text-right text-xs ${values.title.length > NOTE_TITLE_MAX ? "text-destructive" : "text-muted-foreground"}`}>{values.title.length}/{NOTE_TITLE_MAX}</p>
          </FormField>

          <FormField id="note-content" label="Content" error={errors.content}>
            <Textarea id="note-content" value={values.content} onChange={update("content")} aria-invalid={!!errors.content} placeholder="Write your note here…" />
            <p className={`text-right text-xs ${values.content.length > NOTE_CONTENT_MAX ? "text-destructive" : "text-muted-foreground"}`}>{values.content.length}/{NOTE_CONTENT_MAX}</p>
          </FormField>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={saving}>Cancel</Button>
            <Button type="submit" variant="brand" disabled={saving}>
              {saving && <Loader2 className="animate-spin" />} {isEditing ? "Save changes" : "Save note"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
