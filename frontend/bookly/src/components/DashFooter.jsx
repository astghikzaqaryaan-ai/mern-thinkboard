import { useNavigate, useLocation } from "react-router-dom"
import { House } from 'lucide-react';
import useAuth from "../hooks/useAuth";

const DashFooter = () => {
    const {email, status} = useAuth()
    const navigate = useNavigate()
    const { pathname } = useLocation()

    const onGoHomeClicked = () => navigate('/dash')

    let goHomeButton = null
    if (pathname !== '/dash') {
        goHomeButton = (
            <button title="Home" onClick={onGoHomeClicked}>
                <House />
            </button>
        )
    }
    const content = (
        <footer>
            {goHomeButton}
            <p>Curent user: {email}</p>
            <p>status:{status}</p>
        </footer>
    )
    return content
}

export default DashFooter
