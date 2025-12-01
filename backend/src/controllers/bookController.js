import { v2 as cloudinary } from "cloudinary"
import asyncHandler from "express-async-handler"
import Book from "../model/BookModel.js"
import streamifier from "streamifier";
import Category from "../model/CategoryModel.js";
import slugify from "slugify";
import { searchSchema } from "../validators/searchValidate.js";


const uploadToCloudinary = (fileBuffer, folder, resourceType = "image") => {
    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
            { folder, resource_type: resourceType },
            (error, result) => {
                if (error) reject(error);
                else resolve(result);
            }
        );
        streamifier.createReadStream(fileBuffer).pipe(uploadStream);
    });
};


export const CreateNewBook = asyncHandler(async (req, res) => {
    if (!req.body.bookData) {
        return res.status(400).json({ message: "bookData missing in request" });
    }

    let bookData;
    try {
        bookData = JSON.parse(req.body.bookData);
    } catch (err) {
        return res.status(400).json({ message: "Invalid bookData JSON" });
    }

    const { title, author } = bookData;

    if (!title || !author) {
        return res.status(400).json({ message: "Title or author missing" });
    }

    const existingBook = await Book.findOne({ title: title.trim(), author: author.trim() });
    if (existingBook) {
        res.status(400);
        throw new Error("This book already exists");
    }

    let imageUrl = "";
    let pdfUrl = "";

    if (req.files?.image?.length) {
        console.log("Uploading PDF to Cloudinary:", req.files.pdf[0].originalname);
        const result = await uploadToCloudinary(req.files.image[0].buffer, "books/images", "image");
        console.log("Cloudinary image upload result:", result.secure_url);
        imageUrl = result.secure_url;
    }

    if (req.files?.pdf?.length) {
        const result = await uploadToCloudinary(req.files.pdf[0].buffer, "books/pdfs", "raw");
        console.log("Cloudinary PDF upload result:", result.secure_url);
        pdfUrl = result.secure_url;
    }

    const categoriesWithSlug = await Promise.all(
        bookData.categories.map(async (cat) => {
            const fullCat = await Category.findById(cat.id);
            return {
                id: cat.id,
                name: fullCat.name,
                slug: fullCat.slug
            };
        })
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
    const newBook = await Book.create({
        ...bookData,
        categories: categoriesWithSlug,
        image: imageUrl,
        pdf: pdfUrl,
        slug: slugifyUnicode(bookData.title)
    });

    console.log("Book created:", newBook);

    res.status(201).json({
        success: true,
        message: "Book added successfully",
        book: newBook,
    });
});


export const getAllBooks = asyncHandler(async (req, res) => {
    let { search,
        category,
        categorySlug,
        tag,
        sortBy = "createdAt",
        order = "desc",
        page = 1,
        limit = 10
    } = req.query;

    page = Number(page);
    limit = Number(limit);
    const skip = (page - 1) * limit;

    const query = {};


    try {
        search = await searchSchema.validate(search)
    } catch (err) {
        return res.status(400).json({ message: err.message })
    }

    if (search) {
        const words = search.trim().split(/\s+/);
        query.$and = words.map((word) => ({
            $or: [
                { title: { $regex: word, $options: "i" } },
                { author: { $regex: word, $options: "i" } },
                { tags: { $in: [word] } },
            ],
        }));
    }


    if (category && category !== "all") {
        query["categories.name"] = category;
    }

    if (categorySlug) {
        query["categories.slug"] = categorySlug;
    }

    if (tag) {
        query.tags = { $in: [tag] };
    }

    const sortOrder = order === "asc" ? 1 : -1;
    const sortOptions = {};
    sortOptions[sortBy] = sortOrder;

    const totalBooks = await Book.countDocuments(query);

    if (totalBooks === 0) {
        return res.status(200).json({
            success: true,
            page,
            totalPages: 0,
            totalBooks: 0,
            books: [],
        });
    }


    const books = await Book.find(query)
        .sort(sortOptions)
        .skip(skip)
        .limit(limit)
        .lean()
        .exec()

    const userId = req.user?.id;

    const booksWithUserRating = books.map((book) => {
        const userRating = userId
            ? book.ratings.find((r) => r.user.toString() === userId)?.value || 0
            : 0;

        return {
            ...book,
            userRating,
            avgRating: book.avgRating || 0,
            totalRatings: book.totalRatings || 0,
        };
    });
    res.status(200).json({
        success: true,
        page,
        totalPages: Math.ceil(totalBooks / limit),
        totalBooks,
        books: booksWithUserRating,
    });
});


export const getBookBySlug = asyncHandler(async (req, res) => {
    const { slug } = req.params;

    const book = await Book.findOne({ slug: slug })
        .lean()
        .exec();

    if (!book) {
        res.status(404);
        throw new Error("Book not found");
    }

    const userId = req.user?.id;

    const userRating = userId
        ? book.ratings.find((r) => r.user.toString() === userId)?.value || 0
        : 0;
    res.status(200).json({
        success: true,
        book: {
            ...book,
            userRating,
            avgRating: book.avgRating,
            totalRatings: book.totalRatings,
        }
    });
});

export const getBookSingle = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const book = await Book.findById(id)

    if (!book) {
        res.status(404);
        throw new Error('Book not found');
    }

    res.status(200).json(book);
})

export const UpdateBook = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (req.body.bookData && typeof req.body.bookData === "string") {
        req.body = JSON.parse(req.body.bookData);
    }

    const book = await Book.findById(id);
    if (!book) {
        res.status(404);
        throw new Error("Book not found");
    }

    if (req.body.categories) {
        req.body.categories = await Promise.all(
            req.body.categories.map(async (catId) => {
                const cat = await Category.findById(catId);
                if (!cat) return null;
                return { id: cat._id, name: cat.name, slug: cat.slug };
            })
        );

        req.body.categories = req.body.categories.filter(Boolean);
    }
    if (req.files?.image?.[0]) req.body.image = req.files.image[0].path;
    if (req.files?.pdf?.[0]) req.body.pdf = req.files.pdf[0].path;

    if (req.body.title) {
        req.body.slug = slugify(req.body.title, { lower: true, strict: true });
    }

    const updatedBook = await Book.findByIdAndUpdate(id, req.body, {
        new: true,
        runValidators: true,
    });

    res.status(200).json(updatedBook);
});


export const deleteBook = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const book = await Book.findById(id)
    if (!book) {
        res.status(404);
        throw new Error('Book not found');
    }

    await book.deleteOne()
    res.status(200).json({ message: 'Book deleted successfully' });

})


export const rateBook = asyncHandler(async (req, res) => {
    if (!req.user || !req.user.id) {
        res.status(401);
        throw new Error("Not authorized, missing user info");
    }

    const userId = req.user.id;
    const { rating } = req.body;

    const book = await Book.findById(req.params.id);
    if (!book) {
        res.status(404);
        throw new Error("Book not found");
    }

    const existing = book.ratings.find((r) => r.user.toString() === userId);

    if (existing) {
        existing.value = rating;
    } else {
        book.ratings.push({ user: userId, value: rating }); 
    }

    const total = book.ratings.length;
    const avg =
        total === 0
            ? 0
            : book.ratings.reduce((sum, r) => sum + r.value, 0) / total;

    book.avgRating = Number(avg.toFixed(1));
    book.totalRatings = total;

    await book.save();

    res.json({
        avgRating: book.avgRating,
        totalRatings: book.totalRatings,
        userRating: rating,
    });
});

export const removeRating = asyncHandler(async (req, res) => {
    if (!req.user || !req.user.id) {
        res.status(401);
        throw new Error("Not authorized, missing user info");
    }

    const userId = req.user.id;

    const book = await Book.findById(req.params.id);
    if (!book) {
        res.status(404);
        throw new Error("Book not found");
    }

    book.ratings = book.ratings.filter((r) => r.user.toString() !== userId);

    const total = book.ratings.length;
    const avg =
        total === 0
            ? 0
            : book.ratings.reduce((sum, r) => sum + r.value, 0) / total;

    book.avgRating = Number(avg.toFixed(1));
    book.totalRatings = total;

    await book.save();

    res.json({
        avgRating: book.avgRating,
        totalRatings: book.totalRatings,
        userRating: 0,
    });
});
