import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc, query, where, serverTimestamp } from "firebase/firestore";
import { db } from "./config";

// The ONLY collection in this project.
const notesCollection = collection(db, "notes");

// Read: only notes whose userId matches the logged-in user.
export async function getUserNotes(userId) {
  const q = query(notesCollection, where("userId", "==", userId));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
}

// Create: exactly title, content, userId, createdAt — nothing else.
export function createNote({ title, content, userId }) {
  return addDoc(notesCollection, {
    title: title.trim(),
    content: content.trim(),
    userId,
    createdAt: serverTimestamp(),
  });
}

// Update: only title and content change. userId and createdAt stay untouched.
export function updateNote(noteId, { title, content }) {
  return updateDoc(doc(db, "notes", noteId), { title: title.trim(), content: content.trim() });
}

export function deleteNote(noteId) {
  return deleteDoc(doc(db, "notes", noteId));
}
