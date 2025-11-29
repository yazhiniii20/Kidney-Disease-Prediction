import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    primary: {
      main: "#00BFFF", // Deep Sky Blue
    },
    secondary: {
      main: "#87CEEB", // Soft Sky Blue
    },
    background: {
      default: "#F0F8FF", // Alice Blue
    },
    text: {
      primary: "#2F4F4F", // Dark Slate Gray
    }
  },
  typography: {
    fontFamily: "'Poppins', 'Inter', sans-serif",
  },
  shape: {
    borderRadius: 15,
  },
});
