import React from "react";
import { showFormattedDate } from "../utils/index";
import NoteActionButton from "./NoteActionButton";
import { MdArchive, MdUnarchive, MdDelete } from "react-icons/md";

function NoteDetail({ id, title, createdAt, body, archived, onDelete, onArchive, onUnarchive }) {
  return (
    <section className="detail-page">
      <h3 className="detail-page__title">{title}</h3>
      <p className="detail-page__createdAt">{showFormattedDate(createdAt)}</p>
      <div className="detail-page__body">{body}</div>
      <div className="detail-page__action">
        <NoteActionButton 
          title={archived ? 'Aktifkan' : 'Arsipkan'}
          onClick={() => archived ? onUnarchive(id) : onArchive(id)}
        >
          {archived ? <MdUnarchive /> : <MdArchive />}
        </NoteActionButton>
        <button 
            className="action" 
            type="button" 
            title="Hapus"
            onClick={() => onDelete(id)}
        >
          <MdDelete />
        </button>

      </div>

    </section>
  );
}

export default NoteDetail;
