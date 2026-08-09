import { CssBaseline, ThemeProvider } from "@mui/material";
import type { PaletteMode } from "@mui/material";
import type { ReactNode } from "react";

import {
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";

import { createAppTheme } from "../theme/theme";

interface AppThemeContextValue {
  mode: PaletteMode;
  primaryColor: string;
  toggleMode: () => void;
  setPrimaryColor: (color: string) => void;
}

interface AppThemeProviderProps {
  children: ReactNode;
}

const AppThemeContext =
  createContext<AppThemeContextValue | null>(null);

export function AppThemeProvider({
  children,
}: AppThemeProviderProps) {
  const [mode, setMode] = useState<PaletteMode>("light");

  const [primaryColor, setPrimaryColorState] =
    useState("#1565C0");

  const toggleMode = () => {
    setMode((currentMode) =>
      currentMode === "light" ? "dark" : "light",
    );
  };

  const setPrimaryColor = (color: string) => {
    setPrimaryColorState(color);
  };

  const theme = useMemo(
    () => createAppTheme(mode, primaryColor),
    [mode, primaryColor],
  );

  const contextValue = useMemo(
    () => ({
      mode,
      primaryColor,
      toggleMode,
      setPrimaryColor,
    }),
    [mode, primaryColor],
  );

  return (
    <AppThemeContext.Provider value={contextValue}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </AppThemeContext.Provider>
  );
}

export function useAppTheme() {
  const context = useContext(AppThemeContext);

  if (!context) {
    throw new Error(
      "useAppTheme deve ser utilizado dentro de AppThemeProvider.",
    );
  }

  return context;
}