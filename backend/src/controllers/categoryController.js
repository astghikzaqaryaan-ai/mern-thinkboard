import asyncHandler from "express-async-handler";
import Category from "../model/CategoryModel.js";
import slugify from "slugify";

export const createCategory = asyncHandler(async (req, res) => {
    const { name,
        translations = {
            en: name,    
            hy: translations.hy,
            ru: translations.ru
        },
        subCategory = null
    } = req.body;

    if (!name || !translations.hy || !translations.ru) {
        return res.status(400).json({
            success: false,
            message: "English, Armenian, and Russian names are required",
        });
    }

    // Check by English name
    const existing = await Category.findOne({ name });
    if (existing) {
        return res.status(400).json({ success: false, message: "Category already exists" });
    }

    try {
        const category = await Category.create({ name, translations, subCategory });
        res.status(201).json({ success: true, category });
    } catch (err) {
        // Handle duplicate slug error
        if (err.code === 11000 && err.keyPattern?.slug) {
            return res.status(400).json({ success: false, message: "Category with this English name already exists" });
        }
        throw err;
    }
});


export const getCategories = asyncHandler(async (req, res) => {
    let {
        page = 1,
        limit = 10,
        search = "",
        sortBy = "createdAt",
        order = "desc",
    } = req.query;

    page = Number(page);
    limit = Number(limit);
    const skip = (page - 1) * limit;

    const query = {};
    if (search) {
        query.$or = [
            { name: { $regex: search, $options: "i" } },
            { "translations.hy": { $regex: search, $options: "i" } },
            { "translations.ru": { $regex: search, $options: "i" } }
        ];
    }


    const sortOrder = order === "asc" ? 1 : -1;
    const sortOptions = { [sortBy]: sortOrder };

    const totalCategories = await Category.countDocuments(query);
    const categories = await Category.find(query)
        .sort(sortOptions)
        .skip(skip)
        .limit(limit);

    res.status(200).json({
        success: true,
        page,
        totalPages: Math.ceil(totalCategories / limit),
        totalCategories,
        categories,
    });
});

export const getCategoryByIdOrSlug = asyncHandler(async (req, res) => {
    const { idOrSlug } = req.params;

    const category = await Category.findOne({
        $or: [{ _id: idOrSlug }, { slug: idOrSlug }],
    });

    if (!category) {
        return res.status(404).json({ success: false, message: "Category not found" });
    }

    res.status(200).json({ success: true, category });
});

export const updateCategory = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { name, translations, subCategory } = req.body;

    const category = await Category.findById(id);
    if (!category) {
        return res.status(404).json({ success: false, message: "Category not found" });
    }

    if (name) {
        category.name = name;
        category.slug = slugify(name, { lower: true, strict: true });
    }
    if (translations) {
        category.translations = { ...category.translations, ...translations };
    }
    if (subCategory !== undefined) {
        category.subCategory = subCategory;
    }

    await category.save();

    res.status(200).json({
        success: true,
        message: "Category updated successfully",
        category,
    });
});

export const deleteCategory = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const category = await Category.findById(id);
    if (!category) {
        return res.status(404).json({ success: false, message: "Category not found" });
    }

    await category.deleteOne();

    res.status(200).json({
        success: true,
        message: "Category deleted successfully",
    });
});