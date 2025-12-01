import express from "express"
import {getAllUsers,createNewUser,updatedUser,deleteUser, updateUserForUser} from "../controllers/usersController.js"
const router = express.Router()
import { verifyJWT } from "../middleware/verifyJWT.js";
import { authorizeRoles } from "../middleware/authorization.js";

router.use(verifyJWT);

router.patch("/me", updateUserForUser)

router.route('/')
    .get(authorizeRoles(["Admin"]), getAllUsers)
    .post(authorizeRoles(["Admin"]), createNewUser)
    .patch(authorizeRoles(["Admin"]), updatedUser)
    .delete(authorizeRoles(["Admin"]), deleteUser)

export default router
