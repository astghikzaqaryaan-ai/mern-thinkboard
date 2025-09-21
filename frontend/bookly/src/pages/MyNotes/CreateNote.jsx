import Navbar from '../../components/Navbar';
import "../../styles/NoteHome.css";
import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import toast from "react-hot-toast"
import api from "../../lib/axios.js"


const CreateNote = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if(!content.trim()) {
      toast.error("Content is required");
      return;
    }
      setLoading(true)
      try {
        await api.post("/notes", {
          title,content
        })
        toast.success("Note Created succesfully")
        navigate("/NoteHome")
      } catch (error) {
        console.log(error)
        if(error.response?.status === 429) {
          toast.error("Slow down")
        }
        else {
          toast.error("Failed to create note",error)
        }
      } finally {
         setLoading(false)
      }
    }
  return (
    <div>
      <Navbar />
      <div className="create-note-container">
        <h1>Create New Note</h1>

        <form className="create-note-form" onSubmit={handleSubmit}>
          <label>
            <span>Title</span>
          </label>
          <input
            type="text"
            id="title"
            placeholder="Enter note title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <label>Content</label>
          <textarea

            id="content"
            placeholder="Enter note content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Creating..." : "Create Note"}
          </button>
        </form>

        <div style={{ marginTop: "20px" }}>
          <Link to="/NoteHome" className="back-link">
            ← Back to Notes
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CreateNote