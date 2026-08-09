import { createTheme } from "@mui/material/styles";
import type { PaletteMode } from "@mui/material";

export function createAppTheme(
  mode: PaletteMode,
  primaryColor: string,
) {
  return createTheme({
    palette: {
      mode,
      primary: {
        main: primaryColor,
      },
      secondary: {
        main: "#00ACC1",
      },
      background: {
        default: mode === "light" ? "#F5F7FB" : "#0F172A",
        paper: mode === "light" ? "#FFFFFF" : "#1E293B",
      },
    },

    shape: {
      borderRadius: 12,
    },

    typography: {
      fontFamily: "Roboto, Arial, sans-serif",
      h4: {
        fontWeight: 700,
      },
    },

    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: "none",
            fontWeight: 700,
          },
        },
      },

      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
          },
        },
      },
    },
  });
}