import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { getUserNotes, createNote, updateNote, deleteNote } from "@/firebase/firestore";
import { toDate } from "@/lib/format";

// Loads the logged-in user's notes and exposes add / edit / remove helpers.
export function useNotes() {
  const { user } = useAuth();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadNotes = useCallback(async () => {
    if (!user) return;
    try {
      setError(null);
      const data = await getUserNotes(user.uid);
      // Newest first. (Sorting here avoids needing a Firestore composite index.)
      data.sort((a, b) => (toDate(b.createdAt)?.getTime() ?? Date.now()) - (toDate(a.createdAt)?.getTime() ?? Date.now()));
      setNotes(data);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  const addNote = async (values) => {
    await createNote({ ...values, userId: user.uid });
    await loadNotes();
  };
  const editNote = async (id, values) => {
    await updateNote(id, values);
    await loadNotes();
  };
  const removeNote = async (id) => {
    await deleteNote(id);
    await loadNotes();
  };

  return { notes, loading, error, reload: loadNotes, addNote, editNote, removeNote };
}
