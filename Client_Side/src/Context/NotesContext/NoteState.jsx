import { useState } from "react";
import NoteContext from "./NoteContext";


import Axios from 'axios'
export default function NoteState(props) {
  let host = 'http://localhost:5000';


  let initialNote = []
  let [notes, setNote] = useState(initialNote);



  //Get All Data of user

  const getAllNotes = async () => {

    //API Call For GetAll Notes
    let respons = await fetch('http://localhost:5000/api/notes/fecthallnotes', {
      method: 'Get',
      headers: {
        'Content-Type': 'application/json',
        'auth-token': localStorage.getItem("token")
      }

    });
    const json = await respons.json()
    setNote(json);

  }


  // Adding New Noted
  const addnote = async (note) => {
    fetch("http://localhost:5000/api/notes/addnote", {

      // Adding method type
      method: "POST",

      // Adding body or contents to send
      body: JSON.stringify({
        title: note.title,
        description: note.description,
        tag: note.tag,

      }),

      // Adding headers to the request
      headers: {
        "Content-type": "application/json; charset=UTF-8",
        'auth-token': localStorage.getItem("token"),
      }
    })

    setNote([...notes, note]);
  };


  // Edit Note  
  const editNote = async (id, title, description, tag) => {

    // 1️⃣ API call
    await fetch(`${host}/api/notes/updatenote/${id}`, {
      method: "PUT",
      headers: {
        'Content-Type': 'application/json',
        'auth-token': localStorage.getItem("token"),
      },
      body: JSON.stringify({ title, description, tag }),
    });

    // 2️⃣ Frontend state update
    const updatedNotes = notes.map((note) => {
      if (note._id === id) {
        return { ...note, title, description, tag };
      }
      return note;
    });

    // 3️⃣ Set state
    setNote(updatedNotes);
  };


  // Delete  Noted
  const deleteNote = async (id) => {
    //API Call for delete Note

    const respons = await fetch(`http://localhost:5000/api/notes/delete/${id}`, {
      method: 'Delete',
      headers: {
        'Content-Type': 'application/json',
        'auth-token': localStorage.getItem("token"),
      }
    });

    const newNote = notes.filter((note) => { return note._id !== id });
    setNote(newNote);
  };

  return (
    <NoteContext.Provider value={{ notes, addnote, editNote, deleteNote, getAllNotes }}>
      {props.children}
    </NoteContext.Provider>
  )
}
