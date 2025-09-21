import { Link } from 'react-router';
import Navbar from '../../components/Navbar';
import RateLimitedUI from '../../components/RateLimitedUI';
import { useState } from "react";
import { useEffect } from 'react';
import api from "../../lib/axios.js"
import toast from "react-hot-toast";
import NoteCard from '../../components/NoteCard.jsx';
import NotesNotFound from '../../components/NotesNotFound.jsx';


const NoteHome = ({}) => {
  const [isRateLimited, setisRateLimited] = useState(false);
  const [notes, setNotes] = useState([])
  const [loading, setloading] = useState(true)


  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await api.get("/notes");
        setNotes(res.data)
        console.log(res.data)
        setisRateLimited(false)
      } catch (error) {
        console.log("error fetching notes")
        console.log(error.response)
        if (error.response?.status === 429) {
          setisRateLimited(true)
        } else {
          toast.error("Failed to load notes")
        }
      } finally {
        setloading(false)
      }
    }
    fetchNotes()
  }, [])


  return (
    <div>
      <Navbar />
      <div className="center">
        <Link to={"/create"} >
          <div className="create-btn">
            <h4>+ Create </h4>
          </div>
        </Link>
        {isRateLimited && <RateLimitedUI />}

        <div>
          {loading && <div> Loading notes...</div>}
        </div>
      </div>
       {notes.length===0 && !isRateLimited && <NotesNotFound />} 
      {notes.length > 0 && !isRateLimited && (
        <div className="grid">
          {notes.map(note => ( 
           <NoteCard key={note._id} note={note} setNotes={setNotes}/>
          ))}
        </div>
      )}
    </div>
  )
}

export default NoteHome
