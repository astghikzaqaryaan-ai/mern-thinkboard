import { useSelector } from 'react-redux'
import { selectCurrentToken, selectCurrentUser } from "../features/auth/authSlice"
import { jwtDecode } from 'jwt-decode'


const useAuth = () => {
    const token = useSelector(selectCurrentToken)
    const user = useSelector(selectCurrentUser) || {}

    const { name = '', email = ''} = user

    let isManager = false
    let isAdmin = false
    let status = "User"
    let roles = []

    if (token) {
        const decoded = jwtDecode(token)
        const userInfo = decoded?.UserInfo || []

        roles = userInfo.roles || []

        isManager = roles.includes('Manager')
        isAdmin = roles.includes('Admin')

        if (isManager) status = "Manager"
        if (isAdmin) status = "Admin"

        return { email, name, roles, status, isManager, isAdmin }
    }

    return { email, name, roles, status, isManager, isAdmin }
}

export default useAuth
