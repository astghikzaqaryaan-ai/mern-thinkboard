import mongoose from "mongoose";
import slugify from "slugify";
import ratingSchema from "./ratingModel.js";

const Schema = mongoose.Schema;

const bookSchema = new Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100
        },
        slug: {
            type: String,
            unique: true,
            trim: true
        },
        author: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100
        },
        image: {
            type: String,
            trim: true,
        },
        description: {
            type: String,
            required: true,
            maxlength: 2000,
            default: ""
        },
        categories: [
            {
                id: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "Category",
                    required: false
                },
                name: {
                    type: String,
                    trim: true,
                    required: false
                },
                slug: { type: String }
            }
        ],
        tags: [
            {
                type: String,
                trim: true,
                lowercase: true
            }
        ],
        language: {
            type: String,
            trim: true
        },
        pages: {
            type: Number,
            min: 1
        },
        year: {
            type: Number,
            min: 0
        },
        pdf: {
            type: String,
            trim: true
        },
        avgRating: {
            type: Number,
            default: 0
        },
        totalRatings: {
            type: Number,
            default: 0
        },
        ratings: [
            {
            user: { type: mongoose.Schema.Types.ObjectId, ref: "Rating" },
            value: {type: Number, min: 1, max: 5}
            }
            
        ],
popular: {
    type: Boolean,
            default: false
},
notes: [
    { type: mongoose.Schema.Types.ObjectId, ref: 'Note' }
]
    },
{
    timestamps: true
}
);
function slugifyUnicode(str) {
    return str
        .trim()
        .toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^\p{L}\p{N}-]+/gu, '')
        .replace(/-+/g, '-')
        .replace(/^-+|-+$/g, '');
}
bookSchema.pre("save", function (next) {
    if (this.isModified("title") || !this.slug) {
        this.slug = slugifyUnicode(this.title);
    }
    next();
});

const Book = mongoose.model("Book", bookSchema);

export default Book;
