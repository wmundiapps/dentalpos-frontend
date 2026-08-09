import {
  Box,
  Button,
  Chip,
  Divider,
  Paper,
  Typography,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import CalculateIcon from "@mui/icons-material/Calculate";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PaymentsIcon from "@mui/icons-material/Payments";
import PlaylistAddCheckIcon from "@mui/icons-material/PlaylistAddCheck";
import SendIcon from "@mui/icons-material/Send";

import type { ReactNode } from "react";

import PageHeader from "../components/PageHeader";

import {
  calculateApprovedValue,
  calculateEssentialValue,
  calculateTreatmentItemValue,
  calculateTreatmentPlanTotal,
  simulatePayment,
  treatmentPlans,
} from "../services/TreatmentPlanService";

import type {
  TreatmentItemStatus,
  TreatmentPlanStatus,
  TreatmentPriority,
} from "../types/treatmentPlan";

function formatCurrency(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

function getPlanStatusColor(
  status: TreatmentPlanStatus,
) {
  switch (status) {
    case "Aprovado":
      return "success" as const;

    case "Parcialmente aprovado":
    case "Em negociação":
      return "warning" as const;

    case "Apresentado":
      return "info" as const;

    case "Recusado":
      return "error" as const;

    default:
      return "default" as const;
  }
}

function getItemStatusColor(
  status: TreatmentItemStatus,
) {
  switch (status) {
    case "Aprovado":
    case "Concluído":
      return "success" as const;

    case "Recusado":
      return "error" as const;

    default:
      return "warning" as const;
  }
}

function getPriorityColor(
  priority: TreatmentPriority,
) {
  switch (priority) {
    case "Urgente":
      return "error" as const;

    case "Alta":
      return "warning" as const;

    case "Média":
      return "info" as const;

    default:
      return "default" as const;
  }
}

export default function TreatmentPlanning() {
  const plan = treatmentPlans[0];

  if (!plan) {
    return (
      <Box>
        <Typography>
          Nenhum planejamento encontrado.
        </Typography>
      </Box>
    );
  }

  const completeValue =
    calculateTreatmentPlanTotal(plan);

  const essentialValue =
    calculateEssentialValue(plan);

  const approvedValue =
    calculateApprovedValue(plan);

  const recommendedValue =
    completeValue -
    plan.items
      .filter((item) => item.optional)
      .reduce(
        (total, item) =>
          total +
          calculateTreatmentItemValue(item),
        0,
      );

  const paymentSimulation = simulatePayment(
    recommendedValue,
    20,
    12,
    0,
  );

  return (
    <Box>
      <PageHeader
        title="Planejamento e Orçamento"
        description="Organize o tratamento por fases, prioridades, alternativas e condições de pagamento."
        actionLabel="Novo planejamento"
        actionIcon={<AddIcon />}
      />

      <Paper
        elevation={0}
        sx={{
          p: 3,
          mb: 3,
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: {
              xs: "column",
              md: "row",
            },
            justifyContent: "space-between",
            gap: 3,
          }}
        >
          <Box>
            <Typography
              variant="h5"
              sx={{ fontWeight: 900 }}
            >
              {plan.title}
            </Typography>

            <Typography
              color="text.secondary"
              sx={{ mt: 1 }}
            >
              Paciente: {plan.patientName} • Código:{" "}
              {plan.patientCode}
            </Typography>

            <Typography color="text.secondary">
              Profissional: {plan.professionalName}
            </Typography>

            <Typography color="text.secondary">
              Validade da proposta: {plan.validUntil}
            </Typography>
          </Box>

          <Chip
            label={plan.status}
            color={getPlanStatusColor(plan.status)}
          />
        </Box>
      </Paper>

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
        <PlanningSummary
          title="Tratamento completo"
          value={formatCurrency(completeValue)}
          icon={<PlaylistAddCheckIcon />}
        />

        <PlanningSummary
          title="Plano recomendado"
          value={formatCurrency(recommendedValue)}
          icon={<CheckCircleIcon />}
        />

        <PlanningSummary
          title="Plano essencial"
          value={formatCurrency(essentialValue)}
          icon={<PaymentsIcon />}
        />

        <PlanningSummary
          title="Valor já aprovado"
          value={formatCurrency(approvedValue)}
          icon={<CalculateIcon />}
        />
      </Box>

      <Paper
        elevation={0}
        sx={{
          mb: 4,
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
              xl: "80px 1.5fr 1fr 110px 130px 130px 140px",
            },
            gap: 2,
            px: 3,
            py: 2,
            bgcolor: "primary.main",
            color: "#FFFFFF",
          }}
        >
          <Typography
            sx={{
              fontWeight: 700,
              display: {
                xs: "none",
                xl: "block",
              },
            }}
          >
            Fase
          </Typography>

          <Typography sx={{ fontWeight: 700 }}>
            Procedimento
          </Typography>

          <Typography
            sx={{
              fontWeight: 700,
              display: {
                xs: "none",
                xl: "block",
              },
            }}
          >
            Especialidade
          </Typography>

          <Typography sx={{ fontWeight: 700 }}>
            Valor
          </Typography>

          <Typography
            sx={{
              fontWeight: 700,
              display: {
                xs: "none",
                xl: "block",
              },
            }}
          >
            Prioridade
          </Typography>

          <Typography
            sx={{
              fontWeight: 700,
              display: {
                xs: "none",
                xl: "block",
              },
            }}
          >
            Status
          </Typography>

          <Typography
            sx={{
              fontWeight: 700,
              display: {
                xs: "none",
                xl: "block",
              },
            }}
          >
            Classificação
          </Typography>
        </Box>

        {plan.items.map((item) => (
          <Box
            key={item.id}
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr 120px",
                xl: "80px 1.5fr 1fr 110px 130px 130px 140px",
              },
              gap: 2,
              alignItems: "center",
              px: 3,
              py: 2,
              borderBottom: "1px solid",
              borderColor: "divider",
            }}
          >
            <Typography
              sx={{
                fontWeight: 900,
                display: {
                  xs: "none",
                  xl: "block",
                },
              }}
            >
              {item.phase}
            </Typography>

            <Box>
              <Typography sx={{ fontWeight: 900 }}>
                {item.title}
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
              >
                {item.description}
              </Typography>

              <Typography
                variant="caption"
                color="text.secondary"
              >
                Quantidade: {item.quantity}
              </Typography>
            </Box>

            <Typography
              sx={{
                display: {
                  xs: "none",
                  xl: "block",
                },
              }}
            >
              {item.specialty}
            </Typography>

            <Typography sx={{ fontWeight: 900 }}>
              {formatCurrency(
                calculateTreatmentItemValue(item),
              )}
            </Typography>

            <Box
              sx={{
                display: {
                  xs: "none",
                  xl: "block",
                },
              }}
            >
              <Chip
                size="small"
                label={item.priority}
                color={getPriorityColor(
                  item.priority,
                )}
              />
            </Box>

            <Box
              sx={{
                display: {
                  xs: "none",
                  xl: "block",
                },
              }}
            >
              <Chip
                size="small"
                label={item.status}
                color={getItemStatusColor(
                  item.status,
                )}
              />
            </Box>

            <Typography
              sx={{
                display: {
                  xs: "none",
                  xl: "block",
                },
              }}
            >
              {item.optional
                ? "Opcional"
                : "Necessário"}
            </Typography>
          </Box>
        ))}
      </Paper>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            xl: "repeat(3, 1fr)",
          },
          gap: 3,
          mb: 4,
        }}
      >
        <PlanOptionCard
          title="Plano Essencial"
          description="Prioriza os procedimentos urgentes e de alta prioridade."
          value={essentialValue}
          highlight={false}
        />

        <PlanOptionCard
          title="Plano Recomendado"
          description="Inclui todos os procedimentos necessários para o resultado clínico planejado."
          value={recommendedValue}
          highlight
        />

        <PlanOptionCard
          title="Plano Completo"
          description="Inclui procedimentos necessários e tratamentos opcionais."
          value={completeValue}
          highlight={false}
        />
      </Box>

      <Paper
        elevation={0}
        sx={{
          p: 3,
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: 900,
            mb: 3,
          }}
        >
          Simulação de pagamento
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(4, 1fr)",
            },
            gap: 2,
          }}
        >
          <SimulationBox
            title="Plano selecionado"
            value={formatCurrency(recommendedValue)}
          />

          <SimulationBox
            title="Entrada de 20%"
            value={formatCurrency(
              paymentSimulation.entryValue,
            )}
          />

          <SimulationBox
            title="Parcelamento"
            value={`${paymentSimulation.installments} vezes`}
          />

          <SimulationBox
            title="Valor da parcela"
            value={formatCurrency(
              paymentSimulation.installmentValue,
            )}
          />
        </Box>

        <Divider sx={{ my: 3 }} />

        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 2,
            flexWrap: "wrap",
          }}
        >
          <Button
            variant="outlined"
            startIcon={<CalculateIcon />}
          >
            Alterar simulação
          </Button>

          <Button
            variant="outlined"
            startIcon={<SendIcon />}
          >
            Enviar ao paciente
          </Button>

          <Button
            variant="contained"
            startIcon={<CheckCircleIcon />}
          >
            Registrar aprovação
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}

interface PlanningSummaryProps {
  title: string;
  value: string;
  icon: ReactNode;
}

function PlanningSummary({
  title,
  value,
  icon,
}: PlanningSummaryProps) {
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
          fontWeight: 900,
        }}
      >
        {value}
      </Typography>
    </Paper>
  );
}

interface PlanOptionCardProps {
  title: string;
  description: string;
  value: number;
  highlight: boolean;
}

function PlanOptionCard({
  title,
  description,
  value,
  highlight,
}: PlanOptionCardProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 3,
        border: "2px solid",
        borderColor: highlight
          ? "primary.main"
          : "divider",
        bgcolor: highlight
          ? "action.hover"
          : "background.paper",
      }}
    >
      {highlight && (
        <Chip
          size="small"
          label="Recomendado"
          color="primary"
          sx={{ mb: 2 }}
        />
      )}

      <Typography
        variant="h6"
        sx={{ fontWeight: 900 }}
      >
        {title}
      </Typography>

      <Typography
        color="text.secondary"
        sx={{
          mt: 1,
          minHeight: 72,
        }}
      >
        {description}
      </Typography>

      <Typography
        variant="h5"
        sx={{
          mt: 2,
          fontWeight: 900,
        }}
      >
        {formatCurrency(value)}
      </Typography>

      <Button
        fullWidth
        variant={highlight ? "contained" : "outlined"}
        sx={{ mt: 3 }}
      >
        Selecionar plano
      </Button>
    </Paper>
  );
}

interface SimulationBoxProps {
  title: string;
  value: string;
}

function SimulationBox({
  title,
  value,
}: SimulationBoxProps) {
  return (
    <Paper
      variant="outlined"
      sx={{
        p: 2,
        borderRadius: 2,
      }}
    >
      <Typography
        variant="caption"
        color="text.secondary"
      >
        {title}
      </Typography>

      <Typography
        sx={{
          mt: 0.5,
          fontWeight: 900,
        }}
      >
        {value}
      </Typography>
    </Paper>
  );
}