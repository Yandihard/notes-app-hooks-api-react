import { useState, useEffect } from "react";
import { useParams } from 'react-router-dom';
import { getNote } from "../utils/network-data";
import NoteDetail from "../components/NoteDetail"
import NotFoundPage from "../pages/NotFoundPage";

const NoteDetailPage = ({ onDelete, onArchive, onUnarchive }) => {
  const { id } = useParams();  
  const [note, setNote] = useState(() => getNote(id));

  useEffect(() => {
    async function fetchNote() {
      const { error, data } = await getNote(id);
      if (!error) {
        setNote(data);
      }
    }
    fetchNote();
  }, [id]);

  if (!note) {
    return <NotFoundPage />;
  }

  return (
    <NoteDetail
      {...note}
      onDelete={onDelete}
      onArchive={onArchive}
      onUnarchive={onUnarchive}
    />
  );
}

export default NoteDetailPage;