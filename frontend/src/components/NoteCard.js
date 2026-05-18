const tagColors = {
  Personal: '#EEEDFE', Work: '#E1F5EE',
  Study: '#E6F1FB', Ideas: '#FAEEDA', Other: '#F1EFE8',
};

export default function NoteCard({ note, onDelete, onPin, onEdit }) {
  return (
    <div className="note-card" style={{ borderTop: `3px solid ${tagColors[note.tag] || '#eee'}` }}>
      <div className="note-header">
        <span className="note-tag" style={{ background: tagColors[note.tag] }}>{note.tag}</span>
        <button className="pin-btn" onClick={() => onPin(note)} title="Pin note">
          {note.isPinned ? '📌' : '📍'}
        </button>
      </div>
      <h3 className="note-title">{note.title}</h3>
      <p className="note-content">{note.content || 'No content'}</p>
      <div className="note-footer">
        <span className="note-date">{new Date(note.createdAt).toLocaleDateString('en-IN')}</span>
        <div className="note-actions">
          <button className="btn-edit" onClick={() => onEdit(note)}>Edit</button>
          <button className="btn-del"  onClick={() => onDelete(note._id)}>Delete</button>
        </div>
      </div>
    </div>
  );
}
