import {Routes, Route} from "react-router"
import HomePage from './pages/HomePage'
import NoteHome from './pages/MyNotes/NoteHome'
import CreateNote from './pages/MyNotes/CreateNote'
import NoteDetail from './pages/MyNotes/NoteDetail'
import toast from 'react-hot-toast'

const App = () => {
  return (
    <div data-theme="light">
      <Routes>
        <Route path="/homepage" element={<HomePage />} />
        <Route path="/" element={<NoteHome />}/>
        <Route path="/create" element={<CreateNote />}/>
        <Route path="/note/:id" element={<NoteDetail />}/>
      </Routes>


    </div>
  )
}

export default App
