import type { Note } from '../types';

interface Props {
  note: Note;
  onEdit: () => void;
  onDelete: () => void;
}

export default function NoteCard({ note, onEdit, onDelete }: Props) {
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="note-card">
      <div className="note-header">
        <h3>{note.title}</h3>
        <div className="note-actions">
          <button onClick={onEdit} className="btn-icon" title="Edit">
            ✏️
          </button>
          <button onClick={onDelete} className="btn-icon" title="Delete">
            🗑️
          </button>
        </div>
      </div>
      <p className="note-content">{note.content}</p>
      <div className="note-footer">
        <span className="note-date">{formatDate(note.updated_at)}</span>
      </div>
    </div>
  );
}
