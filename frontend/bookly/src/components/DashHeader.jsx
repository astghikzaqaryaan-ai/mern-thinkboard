import { useEffect } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { useSendLogoutMutation } from '../features/auth/authApiSlice'


const DASH_REGEX = /^\/dash(\/)?$/
const NOTES_REGEX = /^\/dash\/notes(\/)?$/
const USERS_REGEX = /^\/dash\/users(\/)?$/


const DashHeader = () => {

const navigate = useNavigate()
const { pathname } = useLocation()

const [sendLogout, {
  isLoading,
  isSuccess,
  isError,
  error
}] = useSendLogoutMutation()

const onLogoutClicked = async () => {
  try {
    await sendLogout().unwrap()
    navigate('/')
  } catch (err) {
    console.error(err)
  }
}


useEffect(() => {
  if (isSuccess) navigate('/')
}, [isSuccess, navigate])




   const logoutButton = (
     <button
            className="button-24"
            title="Logout"
            onClick={onLogoutClicked}
           
        >
             Logout
        </button>
)

const onNewNoteClicked = () => navigate('/dash/notes/new')
const onNewUserClicked = () => navigate('/dash/users/new')
const onNotesClicked = () => navigate('/dash/notes')
const onUsersClicked = () => navigate('/dash/users')


    const content = (
        <header>
            <div>
                <Link to="/dash">
                    <h1>My Notes</h1>
                </Link>
                <nav>
                    {logoutButton}
                </nav>
            </div>
        </header>
    )

    return content
}

export default DashHeader
