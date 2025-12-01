
import { Link } from "react-router-dom";
import "../styles/NoteHome.css";

const NotesNotFound = () => {
  return (
    <div className="notes-not-found">
      <h2>No notes yet 😔</h2>
      <p>Create your first note to get started!</p>
      <Link to="/create">
        <button className="create-note-btn">+ Create Note</button>
      </Link>
    </div>
  );
};

export default NotesNotFound;
