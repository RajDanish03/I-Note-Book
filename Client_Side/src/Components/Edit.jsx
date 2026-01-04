import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import NoteContext from "../Context/NotesContext/NoteContext";

export default function Edit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { notes, editNote } = useContext(NoteContext);

  // 1️⃣ Empty state first (SAFE)
  const [note, setNote] = useState({
    title: "",
    description: "",
    tag: "",
  });

  // 2️⃣ Jab notes load ho jaaye tab set karo
  useEffect(() => {
    if (notes.length > 0) {
      const currentNote = notes.find((n) => n._id === id);
      if (currentNote) {
        setNote({
          title: currentNote.title,
          description: currentNote.description,
          tag: currentNote.tag,
        });
      }
    }
  }, [notes, id]);

  // 3️⃣ Change handler
  const onChange = (e) => {
    setNote({ ...note, [e.target.name]: e.target.value });
  };

  // 4️⃣ Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    editNote(id, note.title, note.description, note.tag);
    navigate("/");
  };

  return (
    <div className="container my-3">
      <h2><u>Update Note</u></h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={note.title}
          onChange={onChange}
          className="form-control my-2"
        />

        <input
          type="text"
          name="description"
          placeholder="description"
          value={note.description}
          onChange={onChange}
          className="form-control my-2"
        />

        <input
          type="text"
          name="tag"
          placeholder="Tag"
          value={note.tag}
          onChange={onChange}
          className="form-control my-2"
        />

        <button className="btn btn-primary">Update</button>
      </form>
    </div>
  );
}
