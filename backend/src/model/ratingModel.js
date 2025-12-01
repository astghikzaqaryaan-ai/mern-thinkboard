import mongoose from "mongoose";

const Schema = mongoose.Schema;

const ratingSchema = new Schema(
{
    user: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    },

    book: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Book', 
        required: true 
    },

    value: { 
        type: Number, 
        required: true,
        min: 1,
        max: 5 
    },

    review: { 
        type: String,
        trim: true,
        default: ""
    },

    createdAt: { 
        type: Date, 
        default: Date.now 
    },

    updatedAt: { 
        type: Date, 
        default: Date.now 
    }
},
{
    timestamps: true
});

const Rating = mongoose.model("Rating", ratingSchema);

export default Rating;
