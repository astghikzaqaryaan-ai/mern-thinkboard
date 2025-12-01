import { useGetUsersQuery } from "./usersApiSlice"
import User from "./User"
import { Loader } from 'lucide-react';
import AddIcon from '@mui/icons-material/Add';
import Box from '@mui/material/Box';
import Fab from '@mui/material/Fab';

const UsersList = () => {
    const {
        data: users,
        isLoading,
        isSuccess,
        isError,
        error
    } = useGetUsersQuery(
        undefined, {
        pollingInterval: 60000,
        refetchOnFocus: true,
        refetchOnMountOrArgChange: true,
    }
    )

    let content

    if (isLoading) content = <Loader color={"#999"} />

    if (isError) {
        content = <p className="errmsg">{error?.data?.message}</p>
    }

    if (isSuccess) {

        const { ids } = users

        const tableContent = ids?.length && ids.map(userId => <User key={userId} userId={userId} />)

        content = (
            <>
                    <Box sx={{ '& > :not(style)': { mt: 10, ml: 17 } }}>
                        <Fab color="primary" aria-label="add" size="medium">
                            <AddIcon />
                        </Fab>
                    </Box>
                    <table className="table table--users">
                        <thead className="table__thead">
                            <tr>
                                <th scope="col" className="table__th user__username">Name</th>
                                <th scope="col" className="table__th user__roles">Roles</th>
                                <th scope="col" className="table__th user__edit">Edit</th>
                            </tr>
                        </thead>
                        <tbody>
                            {tableContent}
                        </tbody>
                    </table>
            </>
        )
    }
    return content
}

export default UsersList
