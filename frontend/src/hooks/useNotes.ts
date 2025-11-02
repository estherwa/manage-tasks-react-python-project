import { useState, useEffect } from 'react';
import { notesAPI } from '../services/api';
import type { Note, NoteCreate, NoteUpdate } from '../types';

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadNotes = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await notesAPI.getAll();
      setNotes(data);
    } catch (err) {
      setError('Failed to load notes');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotes();
  }, []);

  const createNote = async (note: NoteCreate) => {
    const newNote = await notesAPI.create(note);
    setNotes([newNote, ...notes]);
  };

  const updateNote = async (id: number, note: NoteUpdate) => {
    const updated = await notesAPI.update(id, note);
    setNotes(notes.map((n) => (n.id === id ? updated : n)));
  };

  const deleteNote = async (id: number) => {
    await notesAPI.delete(id);
    setNotes(notes.filter((n) => n.id !== id));
  };

  return {
    notes,
    loading,
    error,
    createNote,
    updateNote,
    deleteNote,
    refresh: loadNotes,
  };
}
