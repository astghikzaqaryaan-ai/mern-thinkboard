import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import { useUpdateUserMutation, useGetUsersQuery } from '../features/users/usersApiSlice';
import useAuth from "../hooks/useAuth";

const MyAccount = () => {
  const { id } = useAuth(); // current logged-in user ID
  const { data: user, isLoading } = useGetUsersQuery(id); // fetch single user
  const [updateUser] = useUpdateUserMutation();

  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  // Initialize local state when user data loads
  useEffect(() => {
    if (user) {
      setName(user.name || "");
    }
  }, [user]);

  if (isLoading) return <Typography>Loading...</Typography>;

  const handleSave = async () => {
    try {
      await updateUser({ id, name, ...(password && { password }) }).unwrap();
      alert("Changes saved!");
      setPassword(""); // clear password field
    } catch (err) {
      console.error(err);
      alert("Error saving changes!");
    }
  };

  return (
    <Box sx={{ maxWidth: 500, margin: "5rem auto", padding: "2rem" }}>
      <Paper elevation={3} sx={{ padding: 3 }}>
        <Typography variant="h5" mb={3}>
          My Account
        </Typography>

        <Stack spacing={2}>
          <TextField
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            fullWidth
          />
          <TextField
            label="Email"
            value={user?.email || ""}
            fullWidth
            InputProps={{ readOnly: true }}
          />
          <TextField
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            fullWidth
          />

          <Button variant="contained" color="primary" onClick={handleSave}>
            Save Changes
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
};

export default MyAccount;
