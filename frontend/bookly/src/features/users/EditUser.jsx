import { useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import {selectUserById, useGetUsersQuery} from './usersApiSlice'
import { Loader } from 'lucide-react'
import EditUserForm from './EditUserForm';

const EditUser = () => {
   const { id } = useParams()

    const { user } = useGetUsersQuery("usersList", {
        selectFromResult: ({ data }) => ({
            user: data?.entities[id]
        }),
    })

    if (!user) return <Loader color={"#999"} />

    const content = <EditUserForm user={user} />

    return content
}

export default EditUser
