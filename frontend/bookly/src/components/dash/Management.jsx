// src/features/admin/Management.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

// MUI Components (per-component import for tree-shaking)
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

// Icons (per-icon import)
import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";
import PeopleIcon from "@mui/icons-material/People";
import CategoryIcon from "@mui/icons-material/Category";

const Management = () => {
  const navigate = useNavigate();

  const sections = [
    {
      title: "Books",
      description: "View and manage all books in the system.",
      icon: <LibraryBooksIcon fontSize="large" color="primary" />,
      path: "/dash/book",
    },
    {
      title: "Users",
      description: "Manage user accounts, permissions, and profiles.",
      icon: <PeopleIcon fontSize="large" color="secondary" />,
      path: "/dash/users",
    },
    {
      title: "Categories",
      description: "Create and organize book categories.",
      icon: <CategoryIcon fontSize="large" color="action" />,
      path: "/dash/categories",
    },
  ];

  return (
    <Box sx={{ p: 6, mt: 10 }}>
      <Typography variant="h4" gutterBottom fontWeight={600}>
        Management
      </Typography>

      <Grid container spacing={4}>
        {sections.map((section) => (
          <Grid item xs={12} sm={6} md={4} key={section.title}>
            <Card
              sx={{
                borderRadius: 3,
                boxShadow: 3,
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-5px)",
                  boxShadow: 6,
                },
              }}
            >
              <CardContent sx={{ textAlign: "center" }}>
                <Box sx={{ mb: 2 }}>{section.icon}</Box>
                <Typography variant="h6" fontWeight={500} gutterBottom>
                  {section.title}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 2, minHeight: 40 }}
                >
                  {section.description}
                </Typography>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={() => navigate(section.path)}
                >
                  Manage {section.title}
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Management;
