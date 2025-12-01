import { Link } from 'react-router-dom'
import Navbar from '../../components/Navbar'
import RateLimitedUI from '../../components/RateLimitedUI'
import NoteCard from '../../components/NoteCard.jsx'
import NotesNotFound from '../../components/NotesNotFound.jsx'
import { useGetNotesQuery } from './notesApiSlice'

const NoteHome = () => {
  // RTK Query hook
  const {
    data: notesData,   // normalized state: { ids: [], entities: {} }
    isLoading,
    isError,
    error,
  } = useGetNotesQuery()

  // Convert normalized data to array
  const notes = notesData?.ids?.map(id => notesData.entities[id]) || []

  // Handle rate limiting (example: if backend returns 429, RTK Query puts it in error)
  const isRateLimited = error?.status === 429

  return (
    <div>
      <Navbar />
      <div className="center">
        <Link to={"create"} >
          <div className="create-btn">
            <h4>+ Create </h4>
          </div>
        </Link>
        {isRateLimited && <RateLimitedUI />}
        {isLoading && <div>Loading notes...</div>}
        {isError && !isRateLimited && <div>Failed to load notes</div>}
      </div>

      {!isLoading && !isRateLimited && notes.length === 0 && <NotesNotFound />}

      {!isLoading && !isRateLimited && notes.length > 0 && (
        <div className="grid">
          {notes.map(note => (
            <NoteCard key={note.id} note={note} />
          ))}
        </div>
      )}
    </div>
  )
}

export default NoteHome
