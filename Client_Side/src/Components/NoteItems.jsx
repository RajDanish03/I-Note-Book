import React, { useContext, useEffect } from 'react';
import NoteContext from "../Context/NotesContext/NoteContext";
import AuthContext from '../Context/AuthContext/AuthContext';
import Addnote from './addnote';
import { useNavigate } from "react-router-dom";

export default function NoteItems() {

    const context = useContext(NoteContext);
    const IsloggenIn = useContext(AuthContext);
    const { IsloggedIn } = IsloggenIn
    const { notes, deleteNote, getAllNotes } = context;

    const navigate = useNavigate();

    useEffect(() => {
        IsloggedIn();
        getAllNotes();
        // eslint-disable-next-line
    }, []);

    return (
        <>
            <Addnote />

            <div className="container my-3">
                <h3>Your Notes</h3>

                <div className="row">
                    {notes.map((note) => {
                        return (
                            <div className="col-12 col-sm-6 col-lg-4 mb-3" key={note._id}>
                                <div className="card h-100 bg-light">
                                    <div className="card-body d-flex flex-column">

                                        <h5 className="card-title">{note.title}</h5>
                                        <h6 className="text-muted">#{note.tag}</h6>
                                        <p className="card-text flex-grow-1">
                                            {note.description}
                                        </p>

                                        <div className="mt-auto">
                                            <button
                                                className='btn btn-primary'
                                                onClick={() => navigate(`/edit/${note._id}`)}
                                            >
                                                Update
                                            </button>
                                        
                                            <button
                                                className='btn btn-danger ms-2'
                                                onClick={() => deleteNote(note._id)}
                                            >
                                                Delete
                                            </button>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </>
    );
}
