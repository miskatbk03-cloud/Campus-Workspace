import { useState } from "react";
import { Loader2 } from "lucide-react";
import { AlertDialog, AlertDialogContent, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

// Asks for confirmation before a note is deleted.
export default function DeleteNoteDialog({ note, onOpenChange, onConfirm }) {
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await onConfirm(note);
      onOpenChange(false);
    } catch {
      /* error toast is shown by the page */
    } finally {
      setDeleting(false);
    }
  };

  return (
    <AlertDialog open={Boolean(note)} onOpenChange={(next) => !deleting && onOpenChange(next)}>
      <AlertDialogContent>
        <AlertDialogTitle>Delete this note?</AlertDialogTitle>
        <AlertDialogDescription>
          “{note?.title}” will be permanently deleted. This cannot be undone.
        </AlertDialogDescription>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>
          <Button variant="destructive" onClick={handleDelete} disabled={deleting}>
            {deleting && <Loader2 className="animate-spin" />} Delete note
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
