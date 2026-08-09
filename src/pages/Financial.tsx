import {
  Box,
  Chip,
  Paper,
  Typography,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

import type { ReactNode } from "react";

import PageHeader from "../components/PageHeader";
import { financialEntries } from "../services/FinancialService";
import type {
  FinancialEntryStatus,
} from "../types/financial";

function formatCurrency(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

function getStatusColor(
  status: FinancialEntryStatus,
) {
  switch (status) {
    case "Pago":
      return "success";

    case "Pendente":
      return "warning";

    case "Vencido":
      return "error";

    default:
      return "default";
  }
}

export default function Financial() {
  const totalIncome = financialEntries
    .filter((entry) => entry.type === "Receita")
    .reduce(
      (total, entry) => total + entry.value,
      0,
    );

  const totalExpenses = financialEntries
    .filter((entry) => entry.type === "Despesa")
    .reduce(
      (total, entry) => total + entry.value,
      0,
    );

  const overdueValue = financialEntries
    .filter((entry) => entry.status === "Vencido")
    .reduce(
      (total, entry) => total + entry.value,
      0,
    );

  const balance = totalIncome - totalExpenses;

  return (
    <Box>
      <PageHeader
        title="Financeiro"
        description="Receitas, despesas, vencimentos e fluxo financeiro."
        actionLabel="Novo lançamento"
        actionIcon={<AddIcon />}
      />

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "repeat(2, 1fr)",
            xl: "repeat(4, 1fr)",
          },
          gap: 3,
          mb: 4,
        }}
      >
        <FinancialSummary
          title="Receitas"
          value={formatCurrency(totalIncome)}
          icon={<ArrowUpwardIcon />}
        />

        <FinancialSummary
          title="Despesas"
          value={formatCurrency(totalExpenses)}
          icon={<ArrowDownwardIcon />}
        />

        <FinancialSummary
          title="Saldo previsto"
          value={formatCurrency(balance)}
          icon={<AttachMoneyIcon />}
        />

        <FinancialSummary
          title="Valores vencidos"
          value={formatCurrency(overdueValue)}
          icon={<WarningAmberIcon />}
        />
      </Box>

      <Paper
        elevation={0}
        sx={{
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr 120px",
              lg: "1.5fr 1fr 1fr 120px 130px 130px",
            },
            gap: 2,
            px: 3,
            py: 2,
            bgcolor: "primary.main",
            color: "#FFFFFF",
          }}
        >
          <Typography sx={{ fontWeight: 700 }}>
            Descrição
          </Typography>

          <Typography sx={{ fontWeight: 700 }}>
            Valor
          </Typography>

          <Typography
            sx={{
              fontWeight: 700,
              display: {
                xs: "none",
                lg: "block",
              },
            }}
          >
            Pessoa
          </Typography>

          <Typography
            sx={{
              fontWeight: 700,
              display: {
                xs: "none",
                lg: "block",
              },
            }}
          >
            Tipo
          </Typography>

          <Typography
            sx={{
              fontWeight: 700,
              display: {
                xs: "none",
                lg: "block",
              },
            }}
          >
            Vencimento
          </Typography>

          <Typography
            sx={{
              fontWeight: 700,
              display: {
                xs: "none",
                lg: "block",
              },
            }}
          >
            Status
          </Typography>
        </Box>

        {financialEntries.map((entry) => (
          <Box
            key={entry.id}
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr 120px",
                lg: "1.5fr 1fr 1fr 120px 130px 130px",
              },
              gap: 2,
              alignItems: "center",
              px: 3,
              py: 2,
              borderBottom: "1px solid",
              borderColor: "divider",
            }}
          >
            <Box>
              <Typography sx={{ fontWeight: 700 }}>
                {entry.description}
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
              >
                {entry.category}
              </Typography>
            </Box>

            <Typography
              sx={{
                fontWeight: 800,
                color:
                  entry.type === "Receita"
                    ? "success.main"
                    : "error.main",
              }}
            >
              {formatCurrency(entry.value)}
            </Typography>

            <Typography
              sx={{
                display: {
                  xs: "none",
                  lg: "block",
                },
              }}
            >
              {entry.personName}
            </Typography>

            <Typography
              sx={{
                display: {
                  xs: "none",
                  lg: "block",
                },
              }}
            >
              {entry.type}
            </Typography>

            <Typography
              sx={{
                display: {
                  xs: "none",
                  lg: "block",
                },
              }}
            >
              {entry.dueDate}
            </Typography>

            <Box
              sx={{
                display: {
                  xs: "none",
                  lg: "block",
                },
              }}
            >
              <Chip
                size="small"
                label={entry.status}
                color={getStatusColor(entry.status)}
              />
            </Box>
          </Box>
        ))}
      </Paper>
    </Box>
  );
}

interface FinancialSummaryProps {
  title: string;
  value: string;
  icon: ReactNode;
}

function FinancialSummary({
  title,
  value,
  icon,
}: FinancialSummaryProps) {
  return (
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
          width: 46,
          height: 46,
          borderRadius: 2,
          bgcolor: "primary.main",
          color: "#FFFFFF",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mb: 2,
        }}
      >
        {icon}
      </Box>

      <Typography color="text.secondary">
        {title}
      </Typography>

      <Typography
        variant="h5"
        sx={{
          mt: 1,
          fontWeight: 800,
        }}
      >
        {value}
      </Typography>
    </Paper>
  );
}