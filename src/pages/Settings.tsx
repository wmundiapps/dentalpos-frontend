import {
  Box,
  Button,
  Paper,
  Typography,
} from "@mui/material";

import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import PaletteIcon from "@mui/icons-material/Palette";

import PageHeader from "../components/PageHeader";
import { useAppTheme } from "../contexts/AppThemeContext";

const colors = [
  {
    name: "Azul DentalPos",
    value: "#1565C0",
  },
  {
    name: "Verde Clínica",
    value: "#2E7D32",
  },
  {
    name: "Roxo Premium",
    value: "#7B1FA2",
  },
  {
    name: "Laranja Comercial",
    value: "#EF6C00",
  },
  {
    name: "Vermelho",
    value: "#C62828",
  },
  {
    name: "Dourado",
    value: "#9A6700",
  },
];

export default function Settings() {
  const {
    mode,
    primaryColor,
    toggleMode,
    setPrimaryColor,
  } = useAppTheme();

  return (
    <Box>
      <PageHeader
        title="Configurações"
        description="Preferências, identidade visual e personalização do sistema."
      />

      <Paper
        elevation={0}
        sx={{
          p: 3,
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            mb: 3,
          }}
        >
          <PaletteIcon color="primary" />

          <Box>
            <Typography
              variant="h6"
              sx={{ fontWeight: 700 }}
            >
              Cor principal
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
            >
              Escolha a identidade visual da empresa.
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
            },
            gap: 2,
          }}
        >
          {colors.map((color) => {
            const selected =
              primaryColor.toLowerCase() ===
              color.value.toLowerCase();

            return (
              <Button
                key={color.value}
                onClick={() =>
                  setPrimaryColor(color.value)
                }
                variant={
                  selected ? "contained" : "outlined"
                }
                sx={{
                  minHeight: 74,
                  justifyContent: "flex-start",
                  gap: 2,
                }}
              >
                <Box
                  sx={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    bgcolor: color.value,
                    border: "2px solid #FFFFFF",
                    boxShadow:
                      "0 0 0 1px rgba(0,0,0,0.25)",
                  }}
                />

                {color.name}
              </Button>
            );
          })}
        </Box>
      </Paper>

      <Paper
        elevation={0}
        sx={{
          mt: 3,
          p: 3,
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            mb: 1,
          }}
        >
          Aparência
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 3 }}
        >
          Alterne entre os modos claro e escuro.
        </Typography>

        <Button
          variant="contained"
          onClick={toggleMode}
          startIcon={
            mode === "light" ? (
              <DarkModeIcon />
            ) : (
              <LightModeIcon />
            )
          }
        >
          {mode === "light"
            ? "Ativar modo escuro"
            : "Ativar modo claro"}
        </Button>
      </Paper>
    </Box>
  );
}