import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import {
  useGetCategoryByIdOrSlugQuery,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} from "./categoryApiSlice";

const EditCategory = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const lang = useSelector((state) => state.language.lang);

  // Fetch category
  const { data: categoryData, isLoading, isError } = useGetCategoryByIdOrSlugQuery(id);

  // Mutations
  const [updateCategory, { isLoading: isUpdating }] = useUpdateCategoryMutation();
  const [deleteCategory, { isLoading: isDeleting }] = useDeleteCategoryMutation();

  // Local form state
  const [name, setName] = useState("");
  const [armenian, setArmenian] = useState("");
  const [russian, setRussian] = useState("");
  const [subCategory, setSubCategory] = useState("");

  // Populate form when data is loaded
  useEffect(() => {
    if (categoryData?.id) {
      setName(categoryData.name || "");
      setArmenian(categoryData.translations?.hy || "");
      setRussian(categoryData.translations?.ru || "");
      setSubCategory(categoryData.subCategory || "");
    }
  }, [categoryData]);

  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!name || !armenian || !russian) {
      toast.error("All three languages (EN, HY, RU) are required");
      return;
    }

    try {
      await updateCategory({
        id,
        name,
        translations: { hy: armenian, ru: russian },
        subCategory: subCategory || null,
      }).unwrap();

      toast.success("Category updated successfully!");
      navigate("/dash/categories");
    } catch (err) {
      toast.error(err.data?.message || "Failed to update category");
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this category?")) return;

    try {
      await deleteCategory(id).unwrap();
      toast.success("Category deleted successfully!");
      navigate("/dash/categories");
    } catch (err) {
      toast.error(err.data?.message || "Failed to delete category");
    }
  };

  if (isLoading) return <p>Loading category...</p>;
  if (isError) return <p>Failed to load category</p>;

  return (
    <Box sx={{ maxWidth: 600, mx: "auto", mt: 10, mb: 20 }}>
      <Typography variant="h4" gutterBottom>
        Edit Category
      </Typography>

      <form onSubmit={handleUpdate}>
        <Stack spacing={2}>
          <TextField
            label="English Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <TextField
            label="Armenian Name"
            value={armenian}
            onChange={(e) => setArmenian(e.target.value)}
            required
          />

          <TextField
            label="Russian Name"
            value={russian}
            onChange={(e) => setRussian(e.target.value)}
            required
          />

          <TextField
            label="Parent Category ID (optional)"
            value={subCategory}
            onChange={(e) => setSubCategory(e.target.value)}
            placeholder="Leave empty if top-level"
          />

          <Stack direction="row" spacing={2}>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              disabled={isUpdating}
            >
              {isUpdating ? "Updating..." : "Update Category"}
            </Button>

            <Button
              type="button"
              variant="outlined"
              color="error"
              onClick={handleDelete}
              disabled={isDeleting}
            >
              {isDeleting ? "Deleting..." : "Delete Category"}
            </Button>
          </Stack>
        </Stack>
      </form>
    </Box>
  );
};

export default EditCategory;
