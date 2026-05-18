import { useState, useEffect } from 'react';
import { getNotes, createNote, updateNote, deleteNote } from '../utils/api';
import NoteCard from '../components/NoteCard';
import NoteModal from '../components/NoteModal';

export default function Dashboard() {
  const [notes,      setNotes]      = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [showModal,  setShowModal]  = useState(false);
  const [editNote,   setEditNote]   = useState(null);
  const [search,     setSearch]     = useState('');
  const [filterTag,  setFilterTag]  = useState('All');
  const [error,      setError]      = useState('');

  const fetchNotes = async () => {
    try {
      const res = await getNotes();
      setNotes(res.data);
    } catch { setError('Failed to load notes'); }
    finally   { setLoading(false); }
  };

  useEffect(() => { fetchNotes(); }, []);

  const handleSave = async (data) => {
    try {
      if (editNote) { await updateNote(editNote._id, data); }
      else          { await createNote(data); }
      setShowModal(false); setEditNote(null); fetchNotes();
    } catch { setError('Failed to save note'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this note?')) return;
    try { await deleteNote(id); fetchNotes(); }
    catch { setError('Failed to delete note'); }
  };

  const handlePin = async (note) => {
    try { await updateNote(note._id, { isPinned: !note.isPinned }); fetchNotes(); }
    catch { setError('Failed to pin note'); }
  };

  const handleEdit = (note) => { setEditNote(note); setShowModal(true); };

  const tags = ['All', 'Personal', 'Work', 'Study', 'Ideas', 'Other'];

  const filtered = notes
    .filter(n => filterTag === 'All' || n.tag === filterTag)
    .filter(n => n.title.toLowerCase().includes(search.toLowerCase()) ||
                 n.content?.toLowerCase().includes(search.toLowerCase()));

  if (loading) return <div className="loading">Loading notes...</div>;

  return (
    <div className="container">
      <div className="dash-header">
        <div>
          <h1>My Notes</h1>
          <p className="sub">{notes.length} notes total</p>
        </div>
        <button className="btn-primary" onClick={() => { setEditNote(null); setShowModal(true); }}>
          + New Note
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      <div className="controls">
        <input
          className="input search-input" placeholder="🔍 Search notes..."
          value={search} onChange={(e) => setSearch(e.target.value)}
        />
        <div className="tag-filters">
          {tags.map(t => (
            <button
              key={t}
              className={`tag-btn ${filterTag === t ? 'active' : ''}`}
              onClick={() => setFilterTag(t)}
            >{t}</button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty">
          <p>No notes found.</p>
          <button className="btn-primary" onClick={() => setShowModal(true)}>Create your first note</button>
        </div>
      ) : (
        <div className="notes-grid">
          {filtered.map(note => (
            <NoteCard key={note._id} note={note}
              onDelete={handleDelete} onPin={handlePin} onEdit={handleEdit} />
          ))}
        </div>
      )}

      {showModal && (
        <NoteModal
          note={editNote}
          onSave={handleSave}
          onClose={() => { setShowModal(false); setEditNote(null); }}
        />
      )}
    </div>
  );
}
