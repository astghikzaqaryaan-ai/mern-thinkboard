import asyncHandler from "express-async-handler"
import User from "../model/userModel.js";
import Book from "../model/BookModel.js";
import mongoose from "mongoose";

export const craeteCollection = asyncHandler(async (req, res) => {
    const userId = req.user.id
    const { name } = req.body

    if (!name) {
        return res.status(400).json("Collection name required")
    }

    const user = await User.findById(userId)
    if (!user) {
        return res.status(400).json("User not found")
    }

    user.collections.push({ name, books: [] })
    await user.save()

    res.status(201).json({
        message: "Collection created successfully",
        collections: user.collections,
    })
})

export const addToCollection = asyncHandler(async (req, res) => {
    const { bookId, name} = req.body;
    const userId = req.user.id;

    if (!mongoose.Types.ObjectId.isValid(bookId)) {
        res.status(400);
        throw new Error("Invalid Book ID");
    }

    const book = await Book.findById(bookId);
    if (!book) {
        res.status(404);
        throw new Error("Book not found");
    }

    const user = await User.findById(userId);
    if (!user) {
        res.status(404);
        throw new Error("User not found");
    }

    const collection = user.collections.find(c => c.name === name)
    if(!collection) {
        res.status(400).json("Collection not found")
    }

    const index = collection.books.findIndex(b=> b.toString() === bookId)
    
    let message;

    if (index === -1) {
        collection.books.push(bookId)
        message = "Book added to collection";
    } else {
       collection.books.splice(index, 1);
        message = "Book removed from collection";
    }

    await user.save();

    res.status(200).json({
        success: true,
        message,
        collection,
    });
});

export const getCollections = asyncHandler(async (req, res) => {
    const userId = req.user.id;
    const {colId} = req.params

    const user = await User.findById(userId).populate('collections.books');
    if (!user) {
        res.status(404);
        throw new Error("User not found");
    }

    const collection = user.collections.id(colId)

    res.status(200).json({
        success: true,
        collection
    });
});


export const getAllCollections = asyncHandler(async (req, res) => {
    const userId = req.user.id;

    const user = await User.findById(userId).populate("collections.books"); 
    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
        success: true,
        collections: user.collections,
    });
});


export const removeMultipleFavorites = asyncHandler(async (req, res) => {
    const { bookIds } = req.body;
    const userId = req.user.id;

    if (!Array.isArray(bookIds)) {
        res.status(400);
        throw new Error("An array of Book IDs is required");
    }

    const user = await User.findById(userId);
    if (!user) {
        res.status(404);
        throw new Error("User not found");
    }


    const idsToRemove = bookIds.map(id => id.toString());
    user.favorites = user.favorites.filter(id => !idsToRemove.includes(id.toString()));
    await user.save();

    const updatedUser = await User.findById(userId).populate("favorites");
    res.status(200).json({
        success: true,
        message: "Favorites deleted",
        favorites: updatedUser.favorites
    });
});
