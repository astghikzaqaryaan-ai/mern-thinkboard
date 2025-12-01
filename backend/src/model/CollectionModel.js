import mongoose from "mongoose";

const Schema = mongoose.Schema

export const collectionSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        maxlength: 40,
        minlength: 2
    },
    books: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Book'
        }
    ]
})
