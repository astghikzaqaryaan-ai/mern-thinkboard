import { useSelector } from "react-redux";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { selectThemeMode } from "../features/theme/themeSlice";
import { Toaster } from "react-hot-toast";
import { useEffect } from "react";

const ThemeWrapper = ({ children }) => {
  const mode = useSelector(selectThemeMode);

  useEffect(() => {
    document.body.classList.toggle("dark", mode === "dark");
  }, [mode]);

  const theme = createTheme({
    palette: {
      mode,
      ...(mode === "dark"
        ? {
            background: { default: "#111216", paper: "#111216" },
            text: { primary: "#fff" },
          }
        : {
            background: { default: "#fafdfe", paper: "#" },
            text: { primary: "#1b1b1f" },
          }),
    },
    typography: {
      fontFamily: "Poppins, sans-serif",
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Toaster
        position="top-right"
        reverseOrder={false}
        toastOptions={{
          style: {
            background: mode === "dark" ? "#333" : "#fff",
            color: mode === "dark" ? "#fff" : "#000",
          },
        }}
      />
      {children}
    </ThemeProvider>
  );
};

export default ThemeWrapper;
