import React, { useState } from "react";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import OutlinedInput from "@mui/material/OutlinedInput";
import Chip from "@mui/material/Chip";
import Box from "@mui/material/Box";
import { useSelector } from "react-redux";
import { useGetCategoriesQuery } from "../category/categoryApiSlice";

const CategorySelect = ({ selectedCategory, setSelectedCategory }) => {
    const lang = useSelector((state) => state.language.lang);
    const { data, isLoading, isError } = useGetCategoriesQuery({ page: 1, limit: 100 });
    const categoriesList = data?.ids.map((id) => data.entities[id]) || [];

    if (isLoading) return <p>Loading categories...</p>;
    if (isError) return <p>Error loading categories</p>;

    return (
        <FormControl fullWidth>
            <InputLabel id="category-multi-label">Category</InputLabel>
            <Select
                labelId="category-multi-label"
                id="category"
                multiple
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                input={<OutlinedInput label="Categories" />}
                renderValue={(selected) => (
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                        {selected.map((id) => {
                            const cat = categoriesList.find((c) => c.id === id);
                            const label = lang === "en" ? cat?.name : cat?.translations?.[lang] || cat?.name;
                            return <Chip key={id} label={label} />;
                        })}
                    </Box>
                )}
            >
                {categoriesList.map((cat) => {
                    const label = lang === "en" ? cat.name : cat.translations?.[lang] || cat.name;
                    return (
                        <MenuItem key={cat.id} value={cat.id}>
                            {label}
                        </MenuItem>
                    );
                })}
            </Select>
        </FormControl>
    );
};

export default CategorySelect;
