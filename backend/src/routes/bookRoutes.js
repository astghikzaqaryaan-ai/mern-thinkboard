import express from "express"
import { CreateNewBook, getAllBooks, getBookBySlug, getBookSingle, UpdateBook, deleteBook, rateBook, removeRating } from "../controllers/bookController.js";
import { uploadBookFiles } from "../middleware/multer.js";
import { verifyJWT } from "../middleware/verifyJWT.js";
import { optionalJWT } from "../middleware/optionalJWT.js";
const router = express.Router();

router.get('/',optionalJWT, getAllBooks);

router.post('/', uploadBookFiles, CreateNewBook);

router.route('/slug/:slug')
    .get(optionalJWT,getBookBySlug);

router.route('/:id')
    .get(getBookSingle)
    .patch(uploadBookFiles, UpdateBook)
    .delete(deleteBook)

router.use(verifyJWT);

router.post("/:id/rate", rateBook);
router.delete("/:id/rate", removeRating);

export default router