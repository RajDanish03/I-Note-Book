import React from "react";
import AuthState from "./Context/AuthContext/AuthState"
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import NoteState from "./Context/NotesContext/NoteState";


ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AuthState>
      <NoteState>
        <App />
      </NoteState>
    </AuthState>

  </BrowserRouter>
);
