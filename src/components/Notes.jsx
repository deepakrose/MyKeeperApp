import React, { useState } from "react";
import { Fab, IconButton } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";  // ✅ Import edit icon
import "../styles/Notes.css";

function Notes() {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [notes, setNotes] = useState([]);
    const [editingIndex, setEditingIndex] = useState(null);

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            document.getElementById("content-box").focus();
        }
    };

    const handleSaveNote = (e) => {
        e.preventDefault();
        if (title.trim() || content.trim()) {
            if (editingIndex !== null) {
                // ✅ Update existing note
                const updatedNotes = [...notes];
                updatedNotes[editingIndex] = { title, content };
                setNotes(updatedNotes);
                setEditingIndex(null);
            } else {
                // ✅ Add new note
                setNotes([...notes, { title, content }]);
            }
            setTitle("");
            setContent("");
        }
    };

    const handleDeleteNote = (index) => {
        const updatedNotes = notes.filter((_, i) => i !== index);
        setNotes(updatedNotes);
    };

    const handleEditNote = (index) => {
        const noteToEdit = notes[index];
        setTitle(noteToEdit.title);
        setContent(noteToEdit.content);
        setEditingIndex(index);
    };

    return (
        <div className="notes-container">
            <form onSubmit={handleSaveNote}>
                <input
                    type="text"
                    className="note-title-box"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Enter title..."
                />

                <textarea
                    id="content-box"
                    className="note-content-box"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Enter content..."
                    rows={4}
                />

                <div className="fab-container">
                    <Fab aria-label="add" type="submit" color={editingIndex !== null ? "secondary" : "primary"}>
                        <AddIcon />
                    </Fab>
                </div>
            </form>

            {/* Show notes as cards */}
            <div className="notes-list">
                {notes.map((note, index) => (
                    <div key={index} className="note-card">
                        <h3>{note.title}</h3>
                        <p>{note.content}</p>
                        <div className="note-actions">
                            <IconButton onClick={() => handleEditNote(index)} color="primary">
                                <EditIcon />
                            </IconButton>
                            <IconButton onClick={() => handleDeleteNote(index)} color="error">
                                <DeleteIcon />
                            </IconButton>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Notes;
