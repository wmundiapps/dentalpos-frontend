import {
  Avatar,
  Box,
  Chip,
  Divider,
  Paper,
  Typography,
} from "@mui/material";

import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import EventIcon from "@mui/icons-material/Event";
import PaymentsIcon from "@mui/icons-material/Payments";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

import DashboardCard from "../components/DashboardCard";
import RevenueChart from "../components/RevenueChart";

const cards = [
  {
    titulo: "Pacientes",
    valor: "325",
    descricao: "Pacientes ativos",
    icone: <PeopleAltIcon />,
  },
  {
    titulo: "Agenda hoje",
    valor: "18",
    descricao: "Consultas programadas",
    icone: <EventIcon />,
  },
  {
    titulo: "Contas a receber",
    valor: "R$ 52.480",
    descricao: "Valores previstos",
    icone: <PaymentsIcon />,
  },
  {
    titulo: "Estoque crítico",
    valor: "12",
    descricao: "Itens para reposição",
    icone: <Inventory2Icon />,
  },
];

const agenda = [
  {
    horario: "08:00",
    paciente: "João Silva",
    procedimento: "Implante",
    status: "Confirmado",
  },
  {
    horario: "09:00",
    paciente: "Maria Oliveira",
    procedimento: "Avaliação",
    status: "Aguardando",
  },
  {
    horario: "10:30",
    paciente: "Carlos Pereira",
    procedimento: "Prótese",
    status: "Confirmado",
  },
  {
    horario: "14:00",
    paciente: "Ana Costa",
    procedimento: "Ortodontia",
    status: "Confirmado",
  },
];

const alertas = [
  "12 produtos abaixo do estoque mínimo",
  "4 contas vencem hoje",
  "3 pacientes aguardam confirmação",
];

export default function Dashboard() {
  return (
    <Box>
      <Typography
        variant="h4"
        sx={{
          fontWeight: 700,
          mb: 1,
        }}
      >
        Dashboard
      </Typography>

      <Typography
        color="text.secondary"
        sx={{
          mb: 4,
        }}
      >
        Visão geral da operação da DentalPos.
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "repeat(2, 1fr)",
            xl: "repeat(4, 1fr)",
          },
          gap: 3,
        }}
      >
        {cards.map((card) => (
          <DashboardCard
            key={card.titulo}
            titulo={card.titulo}
            valor={card.valor}
            descricao={card.descricao}
            icone={card.icone}
          />
        ))}
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "2fr 1fr",
          },
          gap: 3,
          mt: 4,
        }}
      >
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
              fontWeight: 700,
            }}
          >
            Faturamento mensal
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Evolução dos últimos seis meses
          </Typography>

          <RevenueChart />
        </Paper>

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
              fontWeight: 700,
              mb: 2,
            }}
          >
            Agenda de hoje
          </Typography>

          {agenda.map((consulta, index) => (
            <Box key={`${consulta.horario}-${consulta.paciente}`}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                  py: 1.5,
                }}
              >
                <Avatar
                  sx={{
                    width: 42,
                    height: 42,
                    bgcolor: "primary.main",
                  }}
                >
                  {consulta.paciente.charAt(0)}
                </Avatar>

                <Box sx={{ flex: 1 }}>
                  <Typography sx={{ fontWeight: 700 }}>
                    {consulta.horario} — {consulta.paciente}
                  </Typography>

                  <Typography variant="body2" color="text.secondary">
                    {consulta.procedimento}
                  </Typography>
                </Box>

                <Chip
                  size="small"
                  label={consulta.status}
                  color={
                    consulta.status === "Confirmado"
                      ? "success"
                      : "warning"
                  }
                />
              </Box>

              {index < agenda.length - 1 && <Divider />}
            </Box>
          ))}
        </Paper>
      </Box>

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
            mb: 2,
          }}
        >
          Central de alertas
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(3, 1fr)",
            },
            gap: 2,
          }}
        >
          {alertas.map((alerta) => (
            <Box
              key={alerta}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                p: 2,
                bgcolor: "#FFF7ED",
                borderRadius: 2,
                color: "#9A3412",
              }}
            >
              <WarningAmberIcon />

              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {alerta}
              </Typography>
            </Box>
          ))}
        </Box>
      </Paper>
    </Box>
  );
}