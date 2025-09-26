import React, { useState } from "react";
import { validateInputs } from "./Validations";
import NoteAddIcon from "@mui/icons-material/NoteAdd";
import Fab from "@mui/material/Fab";
import Zoom from "@mui/material/Zoom";

function CreateArea(props) {
  const [isExpanded, setExpanded] = useState(false);
  const [note, setNote] = useState({ title: "", content: "" });
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;
    setNote((prevNote) => ({ ...prevNote, [name]: value }));
    // clear individual error while typing
    setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateInputs(note);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    props.onAdd(note);
    setNote({ title: "", content: "" });
    setErrors({});
    setExpanded(false);
  }

  function handleAppear() {
    setExpanded(true);
  }

  return (
    <div>
      <form className="create-note" onSubmit={handleSubmit}>
        {isExpanded && (
          <>
            <input
              name="title"
              onChange={handleChange}
              value={note.title}
              placeholder="Title"
            />
          </>
        )}

        <textarea
          name="content"
          onChange={handleChange}
          onClick={handleAppear}
          value={note.content}
          placeholder="Take a note..."
          rows={isExpanded ? 3 : 1}
        />

        <Zoom in={isExpanded}>
          <Fab type="submit">
            <NoteAddIcon />
          </Fab>
        </Zoom>
      </form>
      {errors.title && <p className="error">{errors.title}</p>}
      {errors.content && <p className="error">{errors.content}</p>}
    </div>
  );
}

export default CreateArea;
