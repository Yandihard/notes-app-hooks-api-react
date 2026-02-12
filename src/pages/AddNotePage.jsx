import React from "react";
import { MdCheck } from "react-icons/md";

const AddNotePage = ({ addNote }) => {
  const [title, setTitle] = React.useState("");
  const [body, setBody] = React.useState("");

  const onSubmitHandler = () => {
    addNote({ title, body });
  };

  return (
    <section className="add-new-page">
      <div className="add-new-page__input">
        <input
          className="add-new-page__input__title"
          placeholder="Catatan rahasia"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <div
          className="add-new-page__input__body"
          contentEditable
          data-placeholder="Sebenarnya saya adalah ...."
          onInput={(e) => setBody(e.currentTarget.textContent)}
        ></div>
      </div>

      <div className="add-new-page__action">
        <button
          className="action"
          type="button"
          title="Simpan"
          onClick={onSubmitHandler}
        >
          <MdCheck />
        </button>
      </div>
    </section>
  );
};

export default AddNotePage;
