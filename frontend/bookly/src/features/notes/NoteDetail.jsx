import { useEffect } from "react"
import { useState } from "react"
import { Link } from 'react-router-dom';
import "../../styles/NoteHome.css";
import { useNavigate, useParams } from "react-router-dom"
import toast from "react-hot-toast"
import { LoaderCircle } from 'lucide-react';
import { Trash2 } from 'lucide-react';
import {api} from '../../lib/axios'


const NoteDetail = () => {
  const [note, setNote] = useState(null)
  const [loading, setloading] = useState(true)
  const [saving, setSaving] = useState(false)

  const navigate = useNavigate()
  const { id } = useParams()

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await api.get(`/notes/${id}`)
        console.log("API response:", res.data);
        setNote(res.data)
      } catch (error) {
        console.log("error in fetching a note", error)
        toast.error("Failed to fetch a note")
      } finally {
        setloading(false)
      }
    }
    fetchNote()
  }, [id])

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this note?")) return;

    try {
      await api.delete(`/notes/${id}`)
      toast.success("Deleted")
      navigate("/NoteHome")
    } catch (error) {
      console.log("error Deleting", error)
      toast.error("Failed to Delete")
    }
  }
  const handleSave = async () => {
    if(!note.title.trim() || !note.content.trim()) {
      toast.error("add a title or content")
      return;
    }
    setSaving(true)

    try {
      await api.put(`/notes/${id}`, note)
      toast.success("Note Updated")
      navigate("/NoteHome")
    } catch (error) {
      console.log("error Saving", error)
      toast.error("Failed to Save")
    } finally {
      setSaving(false)
    }

   }

  if (loading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", alignContent: "center", marginTop: "30rem" }}>
        <div><LoaderCircle /></div>
      </div>
    );
  }

  return (
    <div>
      <div className="create-note-container">
        <div className="justify-between">
          <div className="deletebn">
            <Link to="/NoteHome" style={{ fontSize: "18px" }}>
              ← Back to Notes
            </Link>
          </div>
          <button className="deletebn" onClick={handleDelete}>
            <Trash2 className="trash2" />
            Delete note
          </button>
        </div>
        <form className="create-note-form">
          <label>
            <span>Title</span>
          </label>
          <input
            type="text"
            id="title"
            placeholder="Enter note title"
            value={note.title}
            onChange={(e) => setNote({ ...note, title: e.target.value })}
            required
          />
          <label>Content</label>
          <textarea
            id="content"
            placeholder="Enter note content"
            value={note.content}
            onChange={(e) => setNote({ ...note, content: e.target.value })}
            required
          />


          <div className="justify-end">
            <button disabled={saving} onClick={handleSave}>
              {saving ? "Saving..." : "Save Note"}
            </button>
          </div>
        </form>


      </div>
    </div>
  )
}

export default NoteDetail
