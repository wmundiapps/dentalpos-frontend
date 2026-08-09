import {
  Avatar,
  Box,
  Button,
  Chip,
  Paper,
  Typography,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ScheduleIcon from "@mui/icons-material/Schedule";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";

import PageHeader from "../components/PageHeader";
import { appointments } from "../services/AppointmentService";
import type {
  AppointmentStatus,
} from "../types/appointment";

function getStatusColor(status: AppointmentStatus) {
  switch (status) {
    case "Confirmado":
      return "success";

    case "Aguardando":
      return "warning";

    case "Sala em preparação":
      return "info";

    case "Em atendimento":
      return "primary";

    case "Finalizado":
      return "success";

    case "Cancelado":
    case "Faltou":
      return "error";

    default:
      return "default";
  }
}

export default function Agenda() {
  const confirmedAppointments = appointments.filter(
    (appointment) => appointment.status === "Confirmado",
  ).length;

  const waitingAppointments = appointments.filter(
    (appointment) =>
      appointment.status === "Aguardando" ||
      appointment.status === "Sala em preparação",
  ).length;

  const inProgressAppointments = appointments.filter(
    (appointment) =>
      appointment.status === "Em atendimento",
  ).length;

  return (
    <Box>
      <PageHeader
        title="Agenda"
        description="Consultas, confirmações e fluxo diário dos atendimentos."
        actionLabel="Novo agendamento"
        actionIcon={<AddIcon />}
      />

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "repeat(4, 1fr)",
          },
          gap: 3,
          mb: 4,
        }}
      >
        <SummaryCard
          title="Atendimentos hoje"
          value={String(appointments.length)}
          icon={<CalendarMonthIcon />}
        />

        <SummaryCard
          title="Confirmados"
          value={String(confirmedAppointments)}
          icon={<CheckCircleIcon />}
        />

        <SummaryCard
          title="Aguardando"
          value={String(waitingAppointments)}
          icon={<ScheduleIcon />}
        />

        <SummaryCard
          title="Em atendimento"
          value={String(inProgressAppointments)}
          icon={<ScheduleIcon />}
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
              xs: "90px 1fr",
              lg: "100px 1.4fr 1.2fr 1fr 1fr 150px",
            },
            gap: 2,
            px: 3,
            py: 2,
            bgcolor: "primary.main",
            color: "#FFFFFF",
          }}
        >
          <Typography sx={{ fontWeight: 700 }}>
            Horário
          </Typography>

          <Typography sx={{ fontWeight: 700 }}>
            Paciente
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
            Procedimento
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
            Profissional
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
            Sala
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

        {appointments.map((appointment) => (
          <Box
            key={appointment.id}
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "90px 1fr",
                lg: "100px 1.4fr 1.2fr 1fr 1fr 150px",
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
                fontWeight: 800,
              }}
            >
              {appointment.time}
            </Typography>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
              }}
            >
              <Avatar
                sx={{
                  width: 40,
                  height: 40,
                  bgcolor: "primary.main",
                }}
              >
                {appointment.patientName
                  .charAt(0)
                  .toUpperCase()}
              </Avatar>

              <Box>
                <Typography sx={{ fontWeight: 700 }}>
                  {appointment.patientName}
                </Typography>

                <Button
                  size="small"
                  startIcon={<WhatsAppIcon />}
                  sx={{
                    px: 0,
                    justifyContent: "flex-start",
                  }}
                >
                  Confirmar
                </Button>
              </Box>
            </Box>

            <Typography
              sx={{
                display: {
                  xs: "none",
                  lg: "block",
                },
              }}
            >
              {appointment.procedure}
            </Typography>

            <Typography
              sx={{
                display: {
                  xs: "none",
                  lg: "block",
                },
              }}
            >
              {appointment.professionalName}
            </Typography>

            <Typography
              sx={{
                display: {
                  xs: "none",
                  lg: "block",
                },
              }}
            >
              {appointment.room}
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
                label={appointment.status}
                color={getStatusColor(
                  appointment.status,
                )}
              />
            </Box>
          </Box>
        ))}
      </Paper>
    </Box>
  );
}

interface SummaryCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
}

function SummaryCard({
  title,
  value,
  icon,
}: SummaryCardProps) {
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
        variant="h4"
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