import { useNavigate } from "react-router-dom";
import { ROLES } from "../../config/roles.js";
import { useUpdateUserMutation, useDeleteUserMutation } from "./usersApiSlice";
import { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import OutlinedInput from "@mui/material/OutlinedInput";
import Chip from "@mui/material/Chip";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";

const NAME_REGEX = /^[A-Za-z\s]{3,30}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PWD_REGEX = /^[A-z0-9!@#$%]{4,12}$/;

const EditUserForm = ({ user }) => {
  const [updateUser, { isLoading, isSuccess, isError, error }] =
    useUpdateUserMutation();
  const [deleteUser, { isSuccess: isDelSuccess, error: delerror }] =
    useDeleteUserMutation();

  const navigate = useNavigate();

  const [name, setName] = useState(user.name || "");
  const [validName, setValidName] = useState(true);
  const [email, setEmail] = useState(user.email || "");
  const [validEmail, setValidEmail] = useState(true);
  const [password, setPassword] = useState("");
  const [validPassword, setValidPassword] = useState(false);
  const [roles, setRoles] = useState(user.roles || []);

  useEffect(() => {
    setValidName(NAME_REGEX.test(name));
  }, [name]);
  useEffect(() => {
    setValidEmail(EMAIL_REGEX.test(email));
  }, [email]);
  useEffect(() => {
    setValidPassword(PWD_REGEX.test(password));
  }, [password]);

  useEffect(() => {
    if (isSuccess || isDelSuccess) {
      navigate("/dash/users");
    }
  }, [isSuccess, isDelSuccess, navigate]);

  const handleSave = async () => {
    const data = password
      ? { id: user.id, name, email, password, roles }
      : { id: user.id, name, email, roles };
    await updateUser(data);
  };

  const handleDelete = async () => {
    await deleteUser({ id: user.id });
  };

  const canSave =
    password
      ? [roles.length, validName, validEmail, validPassword].every(Boolean) &&
        !isLoading
      : [roles.length, validName, validEmail].every(Boolean) && !isLoading;

  const errContent = (error?.data?.message || delerror?.data?.message) ?? "";

  return (
    <Box
      sx={{
        maxWidth: 500,
        mx: "auto",
        mt: 20,
        mb: 20,
        p: 3,
        border: "1px solid #ddd",
        borderRadius: 3,
        boxShadow: 2,
      }}
    >
      <Typography variant="h5" sx={{mb: 4}} gutterBottom>
        Edit User
      </Typography>

      {errContent && (
        <Typography color="error" variant="body2" sx={{ mb: 2 }}>
          {errContent}
        </Typography>
      )}

      <Stack spacing={2}>
        <TextField
          label="Name"
          fullWidth
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={name && !validName}
          helperText={!validName ? "3–30 letters only" : ""}
        />

        <TextField
          label="Email"
          fullWidth
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={email && !validEmail}
          helperText={!validEmail ? "Invalid email" : ""}
        />

        <TextField
          label="Password"
          type="password"
          fullWidth
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={password && !validPassword}
          helperText={
            password && !validPassword
              ? "4–12 chars (letters, numbers, !@#$%)"
              : "Leave empty for no change"
          }
        />

        {/* MULTIPLE ROLES SELECT */}
        <FormControl fullWidth>
          <InputLabel id="roles-label">Assigned Roles</InputLabel>
          <Select
            labelId="roles-label"
            multiple
            value={roles}
            onChange={(e) =>
              setRoles(typeof e.target.value === "string" ? e.target.value.split(",") : e.target.value)
            }
            input={<OutlinedInput label="Assigned Roles" />}
            renderValue={(selected) => (
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                {selected.map((value) => (
                  <Chip key={value} label={value} />
                ))}
              </Box>
            )}
          >
            {Object.values(ROLES).map((role) => (
              <MenuItem key={role} value={role}>
                {role}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Buttons */}
        <Stack direction="row" spacing={2} justifyContent="flex-end">
          <Button
            variant="contained"
            color="primary"
            disabled={!canSave}
            onClick={handleSave}
          >
            Save
          </Button>
          <Button
            variant="outlined"
            color="error"
            onClick={handleDelete}
          >
            Delete
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default EditUserForm;
