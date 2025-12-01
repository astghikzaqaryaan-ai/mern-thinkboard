import express from "express"
const router = express.Router();
import { createNote, updateNote, deleteNote, getNotesByBook, getNotesByUser, toggleNoteLike, addReplyToNote, toggleReplyLike } from "../controllers/notesContoller.js";
import { verifyJWT } from "../middleware/verifyJWT.js";

router.get("/book/:bookId", getNotesByBook);

router.use(verifyJWT);

router.get("/user", getNotesByUser);

router.post("/", createNote);

router.put("/:id", updateNote);

router.delete("/:id", deleteNote);

router.put("/like/:noteId", toggleNoteLike);

router.post("/reply/:noteId", addReplyToNote);

router.put("/reply/like/:noteId/:replyId", toggleReplyLike);


export default router