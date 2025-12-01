import React from 'react'
import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { SquarePen } from 'lucide-react';
import "../styles/NoteHome.css";
import { formatDate } from '../lib/utils';
import {api} from '../lib/axios'
import toast from 'react-hot-toast'

const NoteCard = ({note,setNotes}) => {

    const handleDelete = async (id) => {
       
       if(!window.confirm("Are you sure you want to delete this note?")) return;
  
       try {
          await api.delete(`notes/${id}`)
          setNotes((prev) => prev.filter(note => note._id!=id))
          toast.success("Note Deleted successfuly")
       } catch (error) {
        console.log("error in handleDelete",error)
          toast.error("Failed to Delete")
       }
    }
  return (
    <Link to={`note/${note._id}`}>
       <div className="card">
              <h2>{note.title}</h2>
              <p>{note.content}</p>
              <div className='center-start'>
                 <span style={{color: "grey" , fontSize: "15px"}}>{formatDate(new Date(note.createdAt))}</span>
                 <div className="flex-end">
                     <SquarePen  size={23} color="black" />
                     <button
                     onClick={(e) => {e.preventDefault();  e.stopPropagation();  handleDelete(note._id); }}>
                        <Trash2 size={16} outline="none" color="red" />
                    </button>
                    </div>
              </div>
            </div>
    </Link>
  )
}

export default NoteCard
