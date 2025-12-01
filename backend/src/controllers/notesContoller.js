import mongoose from "mongoose";
import asyncHandler from "express-async-handler";
import Note from "../model/Note.js";
import Book from "../model/BookModel.js";
import User from "../model/userModel.js";


export const createNote = asyncHandler(async (req, res) => {
  const { book, content } = req.body; // <— your frontend sends { book: bookId, content }
  const userId = req.user.id;

  if (!book || !mongoose.Types.ObjectId.isValid(book)) {
    res.status(400);
    throw new Error("Invalid book ID");
  }

  const note = await Note.create({
    user: userId,
    book,
    content,
  });

  const populatedNote = await note.populate("user", "name email");
  res.status(201).json(populatedNote);
});


export const getNotesByBook = asyncHandler(async (req, res) => {
  const { bookId } = req.params;
  let bookObjectId;

  if (mongoose.Types.ObjectId.isValid(bookId)) {
    bookObjectId = new mongoose.Types.ObjectId(bookId);
  } else {
    const book = await Book.findOne({ slug: bookId });
    if (!book) {
      res.status(404);
      throw new Error("Book not found");
    }
    bookObjectId = book._id;
  }

  const notes = await Note.find({ book: bookObjectId })
    .populate("user", "name email password")
    .sort({ createdAt: -1 });

  res.status(200).json(notes);
});

export const toggleNoteLike = asyncHandler(async (req, res) => {
  const noteId = req.params.noteId
  const userId = req.user.id

  const note = await Note.findById(noteId)
  if (!note) {
    res.status(404).json("Note not found")
  }

  const index = note.likes.indexOf(userId)
  if (index === -1) {
    note.likes.push(userId)
  }
  else {
    note.likes.splice(index,1)
  }

  await note.save()

  res.status(200).json({
    success: true,
    likes: note.likes.length,
    userHasLikes: note.likes.includes(userId)
  })
})

export const addReplyToNote = asyncHandler(async (req, res) => {
  const { noteId } = req.params;
  const { content } = req.body;
  const userId = req.user.id;

  if (!content || content.trim() === "") {
    res.status(400);
    throw new Error("Content is required");
  }

  const note = await Note.findById(noteId);
  if (!note) {
    res.status(404);
    throw new Error("Note not found");
  }

  const reply = { user: userId, content, likes: [] };
  note.replies.push(reply);
  await note.save();

  const populatedNote = await Note.findById(noteId)
    .populate("user", "name email")
    .populate("replies.user", "name email");

  res.status(201).json(populatedNote);
});

export const toggleReplyLike = asyncHandler(async (req, res) => {
  const { noteId, replyId } = req.params;
  const userId = req.user.id;

  const note = await Note.findById(noteId);
  if (!note) {
    res.status(404);
    throw new Error("Note not found");
  }

  const reply = note.replies.id(replyId);
  if (!reply) {
    res.status(404);
    throw new Error("Reply not found");
  }

  const index = reply.likes.indexOf(userId);
  if (index === -1) {
    reply.likes.push(userId);
  } else {
    reply.likes.splice(index, 1);
  }

  await note.save();

  const populatedNote = await Note.findById(noteId)
    .populate("user", "name email")
    .populate("replies.user", "name email");

  res.status(200).json(populatedNote);
});


export const getNotesByUser = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  const notes = await Note.find({ user: userId })
    .populate("book", "title slug author image")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    notes,
  });
});

export const updateNote = asyncHandler(async (req, res) => {
  const { noteId } = req.params;
  const { content } = req.body;
  const userId = req.user.id;

  const note = await Note.findById(noteId);
  if (!note) {
    res.status(404);
    throw new Error("Note not found");
  }

  if (note.user.toString() !== userId) {
    res.status(403);
    throw new Error("Not authorized to update this note");
  }

  if (content !== undefined) note.content = content;

  const updatedNote = await note.save();

  res.status(200).json({
    success: true,
    note: updatedNote,
  });
});


export const deleteNote = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  const note = await Note.findById(id);
  if (!note) {
    res.status(404);
    throw new Error("Note not found");
  }

  if (note.user.toString() !== userId) {
    res.status(403);
    throw new Error("Not authorized to delete this note");
  }

  await note.deleteOne();

  res.status(200).json({
    success: true,
    message: "Note deleted",
  });
});
