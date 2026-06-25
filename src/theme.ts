import { defaultTheme} from "react-admin";
import type { ThemeOptions } from "@mui/material/styles";

export const darkTheme: ThemeOptions = {
  ...defaultTheme,
  palette: {
    mode: "dark" as const,
    primary: { main: "#2ecc71" },
    secondary: { main: "#2ecc71" },
    background: {
      default: "#111111",
      paper: "#161616",
    },
    text: {
      primary: "#ffffff",
      secondary: "#888888",
    },
  },
  typography: {
    fontFamily: "Inter, system-ui, sans-serif",
    fontSize: 13,
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          border: "0.5px solid #1e1e1e",
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: "0.5px solid #1e1e1e",
          fontSize: "12px",
        },
        head: {
          color: "#555",
          textTransform: "uppercase" as const,
          fontSize: "10px",
          letterSpacing: "0.08em",
          backgroundColor: "#161616",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        containedPrimary: {
          backgroundColor: "#2ecc71",
          color: "#000",
          fontWeight: 600,
          "&:hover": { backgroundColor: "#27ae60" },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: "#0a0a0a",
          borderBottom: "0.5px solid #1a1a1a",
          boxShadow: "none",
        },
      },
    },
    RaMenuItemLink: {
      styleOverrides: {
        root: {
          color: "#666",
          fontSize: "12px",
          borderLeft: "2px solid transparent",
          "&:hover": { backgroundColor: "#141414", color: "#aaa" },
          "&.RaMenuItemLink-active": {
            color: "#2ecc71",
            borderLeft: "2px solid #2ecc71",
            backgroundColor: "#0f1f14",
          },
        },
      },
    },
  },
};