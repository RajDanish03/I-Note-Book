import React, { useContext, useState } from 'react';
import NoteContext from "../Context/NotesContext/NoteContext";

export default function Addnote() {
  const context = useContext(NoteContext);
  const { addnote } = context;

  const [note, setnote] = useState({
    title: "",
    description: "",
    tag: ""
  });

  const onclick = (e) => {
    e.preventDefault(); 

    addnote(note);

    // reset form AFTER submit
    setnote({ title: "", description: "", tag: "" });
  };

  const onChange = (e) => {
    setnote({ ...note, [e.target.name]: e.target.value });
  };

  return (
    <div className="container my-3">
      <h2>Add Your Notes</h2>
      <form>
        <div className="mb-3">
          <label htmlFor="title" className="form-label">Title</label>
          <input
            type="text"
            className="form-control"
            name="title"
            id="title"
            value={note.title}
            onChange={onChange}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="description" className="form-label">Description</label>
          <input
            type="text"
            className="form-control"
            name="description"
            id="description"
            value={note.description}
            onChange={onChange}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="tag" className="form-label">Tag</label>
          <input
            type="text"
            className="form-control"
            name="tag"
            id="tag"
            value={note.tag}
            onChange={onChange}
          />
        </div>

        <button type="submit" className="btn btn-primary" onClick={onclick}>
          Add Note
        </button>
      </form>
    </div>
  );
}
