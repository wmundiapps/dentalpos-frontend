import { Box, Card, CardContent, Typography } from "@mui/material";
import type { ReactNode } from "react";

interface DashboardCardProps {
  titulo: string;
  valor: string;
  icone: ReactNode;
  descricao: string;
}

export default function DashboardCard({
  titulo,
  valor,
  icone,
  descricao,
}: DashboardCardProps) {
  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
        height: "100%",
      }}
    >
      <CardContent>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 2,
          }}
        >
          <Typography color="text.secondary">{titulo}</Typography>

          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "primary.main",
              color: "#ffffff",
            }}
          >
            {icone}
          </Box>
        </Box>

        <Typography variant="h4" sx={{ fontWeight: 700 }}>
          {valor}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 1 }}
        >
          {descricao}
        </Typography>
      </CardContent>
    </Card>
  );
}