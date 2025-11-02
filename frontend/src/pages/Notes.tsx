import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useNotes } from '../hooks/useNotes';
import NoteCard from '../components/NoteCard';
import NoteModal from '../components/NoteModal';
import type { Note } from '../types';

export default function Notes() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const { notes, loading, createNote, updateNote, deleteNote } = useNotes();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | undefined>();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleCreateClick = () => {
    setEditingNote(undefined);
    setIsModalOpen(true);
  };

  const handleEditClick = (note: Note) => {
    setEditingNote(note);
    setIsModalOpen(true);
  };

  const handleDeleteClick = async (note: Note) => {
    if (window.confirm('Delete this note?')) {
      await deleteNote(note.id);
    }
  };

  const handleSave = async (title: string, content: string) => {
    if (editingNote) {
      await updateNote(editingNote.id, { title, content });
    } else {
      await createNote({ title, content });
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="notes-page">
      <header className="header">
        <h1>📝 My Notes</h1>
        <button onClick={handleLogout} className="btn btn-secondary">
          Logout
        </button>
      </header>

      <div className="notes-container">
        <div className="notes-toolbar">
          <button onClick={handleCreateClick} className="btn btn-primary">
            ✨ New Note
          </button>
        </div>

        {notes.length === 0 ? (
          <div className="empty-state">
            <p>No notes yet. Create your first note!</p>
          </div>
        ) : (
          <div className="notes-grid">
            {notes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onEdit={() => handleEditClick(note)}
                onDelete={() => handleDeleteClick(note)}
              />
            ))}
          </div>
        )}
      </div>

      <NoteModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        note={editingNote}
      />
    </div>
  );
}
