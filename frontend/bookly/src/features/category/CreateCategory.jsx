import React, { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import { useCreateCategoryMutation } from "./categoryApiSlice";
import toast from "react-hot-toast";

const CreateCategory = () => {
  const [english, setEnglish] = useState("");
  const [armenian, setArmenian] = useState("");
  const [russian, setRussian] = useState("");
  const [subCategory, setSubCategory] = useState("");

  const [createCategory, { isLoading }] = useCreateCategoryMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!english || !armenian || !russian) {
      toast.error("All three languages (EN, HY, RU) are required");
      return;
    }

    try {
      await createCategory({
        name: english,
        translations: {
          hy: armenian,
          ru: russian,
        },
        subCategory: subCategory || null,
      }).unwrap();

      toast.success("Category created successfully!");

      // Reset form
      setEnglish("");
      setArmenian("");
      setRussian("");
      setSubCategory("");
    } catch (err) {
      toast.error(err.data?.message || "Failed to create category");
    }
  };

  return (
    <Box sx={{ maxWidth: 600, mx: "auto", mt: 10, mb: 20 }}>
      <Typography variant="h4" gutterBottom>
        Create New Category
      </Typography>

      <form onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <TextField
            label="English Name"
            value={english}
            onChange={(e) => setEnglish(e.target.value)}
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

          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={isLoading}
          >
            {isLoading ? "Creating..." : "Create Category"}
          </Button>
        </Stack>
      </form>
    </Box>
  );
};

export default CreateCategory;
