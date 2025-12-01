import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  useGetBookQuery,
  useUpdateBookMutation,
  useDeleteBookMutation,
} from "./bookApiSlice";
import { useGetCategoriesQuery } from "../category/categoryApiSlice";
import { useSelector } from "react-redux";
import CategorySelect from "./CategorySelect ";
import {
  Box,
  Stack,
  TextField,
  Button,
  Typography,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import toast from "react-hot-toast";

const EditBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const lang = useSelector((state) => state.language.lang);

  // Fetch book
  const { data: book, isLoading, isError } = useGetBookQuery(id);

  // Fetch categories
  const { data: categoriesData } = useGetCategoriesQuery({ page: 1, limit: 100 });
  const categories = categoriesData?.ids.map((id) => categoriesData.entities[id]) || [];

  // Mutations
  const [updateBook, { isLoading: isUpdating }] = useUpdateBookMutation();
  const [deleteBook, { isLoading: isDeleting }] = useDeleteBookMutation();

  // Form state
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");
  const [language, setLanguage] = useState("");
  const [pages, setPages] = useState("");
  const [year, setYear] = useState("");
  const [tags, setTags] = useState("");
  const [selectedCategory, setSelectedCategory] = useState([]);
  const [popular, setPopular] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [pdfFile, setPdfFile] = useState(null);

  // Fill form when book loads
  useEffect(() => {
    if (book) {
      setTitle(book.title || "");
      setAuthor(book.author || "");
      setDescription(book.description || "");
      setLanguage(book.language || "");
      setPages(book.pages || "");
      setYear(book.year || "");
      setTags(book.tags?.join(", ") || "");
      setSelectedCategory(book.categories?.map((c) => c.id) || []);
      setPopular(book.popular || false);
    }
  }, [book]);

  if (isLoading) return <p>Loading book...</p>;
  if (isError) return <p>Error loading book</p>;

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();

      const bookData = {
        title,
        author,
        description,
        language,
        pages: Number(pages),
        year: Number(year),
        popular,
        categories: selectedCategory,
        tags: tags.split(",").map((t) => t.trim()),
      };

      formData.append("bookData", JSON.stringify(bookData));
      if (imageFile) formData.append("image", imageFile);
      if (pdfFile) formData.append("pdf", pdfFile);

      await updateBook({ id, data: formData }).unwrap();
      toast.success("Book updated successfully!");
    } catch (err) {
      toast.error(err?.data?.message || "Failed to update book");
    }
  };


  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      try {
        await deleteBook(id).unwrap();
        toast.success("Book deleted successfully!");
        navigate("/dash/book");
      } catch (err) {
        toast.error(err.data?.message || "Failed to delete book");
      }
    }
  };

  return (
    <Box sx={{ maxWidth: 600, mx: "auto", mt: 10, mb: 20 }}>
      <Typography variant="h4" gutterBottom>
        Edit Book
      </Typography>
      <form onSubmit={handleUpdate}>
        <Stack spacing={2}>
          <TextField label="Title" value={title} onChange={(e) => setTitle(e.target.value)} required fullWidth />
          <TextField label="Author" value={author} onChange={(e) => setAuthor(e.target.value)} required fullWidth />
          <TextField label="Description" value={description} onChange={(e) => setDescription(e.target.value)} multiline rows={4} fullWidth />
          <TextField label="Language" value={language} onChange={(e) => setLanguage(e.target.value)} fullWidth />
          <TextField
            label="Pages"
            type="number"
            value={pages}
            onChange={(e) => setPages(e.target.value)}
            inputProps={{ min: 1 }}
            fullWidth
          />
          <TextField
            label="Year"
            type="number"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            inputProps={{ min: 0 }}
            fullWidth
          />
          <Box sx={{ width: "100%" }}>
            <CategorySelect selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />
          </Box>

          <FormControlLabel
            control={<Checkbox checked={popular} onChange={(e) => setPopular(e.target.checked)} />}
            label="Mark as Popular"
            sx={{ alignSelf: "flex-start", marginTop: 1 }}
          />

          <TextField label="Tags (comma separated)" value={tags} onChange={(e) => setTags(e.target.value)} fullWidth />

          {/* Image Upload */}
          <Box sx={{ mb: 3, textAlign: "center" }}>
            <Button variant="contained" component="label" sx={{ mb: 2 }}>
              Upload Image
              <input type="file" hidden accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} />
            </Button>
            {imageFile ? (
              <Typography>{imageFile.name}</Typography>
            ) : book.image ? (
              <Typography>Current Image: {book.image}</Typography>
            ) : null}
          </Box>

          {/* PDF Upload */}
          <Box sx={{ mb: 3, textAlign: "center" }}>
            <Button variant="contained" component="label" sx={{ mb: 2 }}>
              Upload PDF
              <input type="file" hidden accept=".pdf" onChange={(e) => setPdfFile(e.target.files[0])} />
            </Button>
            {pdfFile ? (
              <Typography>{pdfFile.name}</Typography>
            ) : book.pdf ? (
              <Typography>Current PDF: {book.pdf}</Typography>
            ) : null}
          </Box>

          <Stack direction="row" spacing={2}>
            <Button type="submit" variant="contained" color="primary" disabled={isUpdating}>
              {isUpdating ? "Updating..." : "Update Book"}
            </Button>
            <Button variant="outlined" color="error" onClick={handleDelete} disabled={isDeleting}>
              {isDeleting ? "Deleting..." : "Delete Book"}
            </Button>
          </Stack>
        </Stack>
      </form>
    </Box>
  );
};

export default EditBook;
