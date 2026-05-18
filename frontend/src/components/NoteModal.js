import { useState, useEffect } from 'react';

const TAGS = ['Personal', 'Work', 'Study', 'Ideas', 'Other'];

export default function NoteModal({ note, onSave, onClose }) {
  const [title,   setTitle]   = useState('');
  const [content, setContent] = useState('');
  const [tag,     setTag]     = useState('Other');
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');

  useEffect(() => {
    if (note) { setTitle(note.title); setContent(note.content || ''); setTag(note.tag); }
  }, [note]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return setError('Title is required');
    setLoading(true);
    await onSave({ title, content, tag });
    setLoading(false);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>{note ? 'Edit Note' : 'New Note'}</h2>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleSubmit}>
          <input
            className="input" placeholder="Title *"
            value={title} onChange={(e) => setTitle(e.target.value)} required
          />
          <textarea
            className="textarea" placeholder="Write your note here..."
            value={content} onChange={(e) => setContent(e.target.value)} rows={5}
          />
          <select className="select" value={tag} onChange={(e) => setTag(e.target.value)}>
            {TAGS.map(t => <option key={t}>{t}</option>)}
          </select>
          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Saving...' : 'Save Note'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
