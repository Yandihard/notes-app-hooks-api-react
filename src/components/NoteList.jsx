import React from 'react';
import NoteItem from './NoteItem';

function NotesList({ notes }) {
  const hasNotes = notes && notes.length > 0; // update dengan nilai yang sesuai

  if (!hasNotes) {
    return (
      <section className="notes-list-empty">
        <p
          className="notes-list__empty"
        >Tidak ada catatan</p>
      </section>
    );
  }

  return (
    <section className="notes-list">
      {
        notes?.map((note) => (
          <NoteItem
            key={note.id}
            note={note}
          />
        ))
      }
    </section>
  );
}

export default NotesList;