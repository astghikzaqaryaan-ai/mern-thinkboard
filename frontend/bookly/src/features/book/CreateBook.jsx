import { useState } from "react";
import { useAddNewBookMutation } from "./bookApiSlice";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useGetCategoriesQuery } from "../category/categoryApiSlice";
import { useSelector } from "react-redux";
import CategorySelect from "./CategorySelect ";

const CreateBook = () => {
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState([]);
    const [tags, setTags] = useState("");
    const [language, setLanguage] = useState("");
    const [pages, setPages] = useState("");
    const [year, setYear] = useState("");
    const [imageFile, setImageFile] = useState(null);
    const [pdfFile, setPdfFile] = useState(null);
    const [popular, setPopular] = useState(false);
    const navigate = useNavigate()


    const [addNewBook, { isLoading }] = useAddNewBookMutation();

    const lang = useSelector(state => state.language.lang);
    const { data: categoriesData, isLoading: isCategoriesLoading,
        isError: isCategoriesError, } = useGetCategoriesQuery({ page: 1, limit: 100 });
    const categories = categoriesData?.ids.map(id => categoriesData.entities[id]) || [];
    const [selectedCategory, setSelectedCategory] = useState([]);

    if (isCategoriesLoading) return <p>Loading categories...</p>;
    if (isCategoriesError) return <p>Error loading categories</p>;

    const handleCategoryChange = (event) => {
        const value = event.target.value;
        setCategory(typeof value === "string" ? value.split(",") : value);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const formData = new FormData();
            const bookData = {
                title,
                author,
                description,
                language,
                pages: pages ? Number(pages) : undefined,
                year: year ? Number(year) : undefined,
                categories: selectedCategory
                    .map((catId) => {
                        const cat = categories.find((c) => c.id === catId);
                        if (!cat) return null;
                        return { id: cat.id, name: cat.name, slug: cat.slug };
                    })
                    .filter(Boolean),
                popular,
                tags: tags.split(",").map((t) => t.trim()),
            };

            formData.append("bookData", JSON.stringify(bookData));
            if (imageFile) formData.append("image", imageFile);
            if (pdfFile) formData.append("pdf", pdfFile);

            await addNewBook(formData).unwrap();

            setTitle("");
            setAuthor("");
            setDescription("");
            setLanguage("");
            setPages("");
            setYear("");
            setSelectedCategory([]);
            setTags("");
            setImageFile(null);
            setPdfFile(null);
            toast.success("Book created successfully!");
            navigate("/dash/book");
        } catch (err) {
            alert(err.data?.message || "Failed to create book");
        }
    };


    return (
        <Box sx={{ maxWidth: "100%", mx: "auto", mt: 10, mb: 20 }}>
            <Typography variant="h4" gutterBottom>
                Create New Book
            </Typography>
            <form style={{ width: "700px" }} onSubmit={handleSubmit}>
                <Stack spacing={2}>
                    <TextField label="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
                    <TextField label="Author" value={author} onChange={(e) => setAuthor(e.target.value)} required />
                    <TextField label="Description" value={description} onChange={(e) => setDescription(e.target.value)} multiline rows={4} />
                    <TextField label="Language" value={language} onChange={(e) => setLanguage(e.target.value)} />
                    <TextField
                        label="Pages"
                        type="number"
                        value={pages}
                        onChange={(e) => setPages(e.target.value)}
                        inputProps={{ min: 1 }}
                    />
                    <TextField
                        label="Year"
                        type="number"
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                        inputProps={{ min: 0 }}
                    />
                    <CategorySelect
                        selectedCategory={selectedCategory}
                        setSelectedCategory={setSelectedCategory}
                    />

                    <div style={{ position: "relative", width: "300px" }}>
                        <FormControlLabel
                            control={
                                <Checkbox
                                    style={{ position: "relative" }}
                                    checked={popular}
                                    onChange={(e) => setPopular(e.target.checked)}
                                />
                            }
                            label="Mark as Popular"
                        />
                    </div>
                    <TextField label="Tags (comma separated)" value={tags} onChange={(e) => setTags(e.target.value)} />
                    <Box sx={{ mb: 3, textAlign: "center" }}>
                        <Typography variant="subtitle1" sx={{ mb: 3, fontWeight: 500 }}>
                            Book Image
                        </Typography>

                        <Button
                            variant="contained"
                            component="label"
                            sx={{ mb: 2 }}
                        >
                            Upload Image
                            <input
                                type="file"
                                hidden
                                accept="image/*"
                                onChange={(e) => {
                                    const file = e.target.files[0];
                                    setImageFile(file);
                                }}
                            />
                        </Button>

                        {imageFile && (
                            <Box
                                sx={{
                                    mt: 1, ml: 5,
                                    border: "1px solid #ddd",
                                    borderRadius: 2,
                                    display: "inline-block",
                                    overflow: "hidden",
                                    boxShadow: 1,
                                }}
                            >
                                <img
                                    src={URL.createObjectURL(imageFile)}
                                    alt="Preview"
                                    style={{
                                        width: "200px",
                                        height: "200px",
                                        objectFit: "cover",
                                        display: "block",
                                    }}
                                />
                                <Typography
                                    variant="body2"
                                    sx={{ mt: 1, color: "text.secondary" }}
                                >
                                    {imageFile.name}
                                </Typography>

                                <Button
                                    variant="outlined"
                                    color="error"
                                    sx={{ mt: 1, mb: 1 }}
                                    onClick={() => setImageFile(null)}
                                >
                                    Remove
                                </Button>
                            </Box>
                        )}
                    </Box>


                    {/* PDF UPLOAD */}
                    <Box sx={{ mb: 4, textAlign: "center" }}>
                        <Typography variant="subtitle1" sx={{ mb: 3, fontWeight: 500 }}>
                            Book PDF File
                        </Typography>

                        {/* Upload button */}
                        <Button variant="contained" component="label" sx={{ mb: 2 }}>
                            Upload PDF
                            <input
                                type="file"
                                hidden
                                accept=".pdf"
                                onChange={(e) => setPdfFile(e.target.files[0])}
                            />
                        </Button>

                        {/* PDF preview */}
                        {pdfFile && (
                            <Box
                                sx={{
                                    mt: 1, ml: 4,
                                    border: "1px solid #ddd",
                                    borderRadius: 2,
                                    display: "inline-block",
                                    boxShadow: 1,
                                    p: 2,
                                }}
                            >
                                <Typography variant="body2" sx={{ mb: 1, color: "text.secondary" }}>
                                    📄 {pdfFile.name}
                                </Typography>
                                <Button
                                    variant="outlined"
                                    color="error"
                                    onClick={() => setPdfFile(null)}
                                >
                                    Remove PDF
                                </Button>
                            </Box>
                        )}
                    </Box>
                    <Button type="submit" variant="contained" color="primary" disabled={isLoading}>
                        {isLoading ? "Creating..." : "Create Book"}
                    </Button>
                </Stack>
            </form>
        </Box>
    );
};

export default CreateBook;
