import express from "express";
import Category from "../model/CategoryModel.js";
import {
    createCategory,
    getCategories,
    getCategoryByIdOrSlug,
    updateCategory,
    deleteCategory,
} from "../controllers/categoryController.js";

import { verifyJWT } from "../middleware/verifyJWT.js";
import { authorizeRoles, checkOwnership } from "../middleware/authorization.js";


const router = express.Router();

router.get("/", getCategories);
router.get("/:idOrSlug", getCategoryByIdOrSlug);

router.use(verifyJWT);

router.post("/", authorizeRoles(["Admin"]), createCategory);
router.patch("/:id", checkOwnership(Category), updateCategory);
router.delete("/:id", checkOwnership(Category), deleteCategory);

export default router