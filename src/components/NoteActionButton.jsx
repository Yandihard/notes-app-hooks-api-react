import React from "react";

function NoteActionButton({ title, children, onClick }) {
  return (
    <button 
      className="action" 
      type="button" 
      title={title}
      onClick={onClick}
>
      {children}
    </button>
  );
}

export default NoteActionButton;
