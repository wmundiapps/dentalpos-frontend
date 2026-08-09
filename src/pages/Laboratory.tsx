import {
  Box,
  Button,
  Chip,
  Paper,
  Typography,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import ArchitectureIcon from "@mui/icons-material/Architecture";
import AssignmentLateIcon from "@mui/icons-material/AssignmentLate";
import BiotechIcon from "@mui/icons-material/Biotech";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import PrecisionManufacturingIcon from "@mui/icons-material/PrecisionManufacturing";

import type { ReactNode } from "react";

import PageHeader from "../components/PageHeader";
import {
  countCadCamFiles,
  countLaboratoryDelays,
  laboratoryWorks,
} from "../services/LaboratoryService";
import type {
  LaboratoryPriority,
  LaboratoryWorkStatus,
} from "../types/laboratory";

function getStatusColor(status: LaboratoryWorkStatus) {
  switch (status) {
    case "Liberado":
    case "Entregue":
      return "success";

    case "Atrasado":
    case "Refação":
      return "error";

    case "Aguardando aprovação":
    case "Triagem":
      return "warning";

    case "CAD":
    case "CAM":
    case "Planejamento":
      return "info";

    default:
      return "default";
  }
}

function getPriorityColor(priority: LaboratoryPriority) {
  switch (priority) {
    case "Urgente":
      return "error";

    case "Alta":
      return "warning";

    default:
      return "default";
  }
}

export default function Laboratory() {
  const delayedWorks = countLaboratoryDelays();
  const cadCamFiles = countCadCamFiles();

  const releasedWorks = laboratoryWorks.filter(
    (work) =>
      work.status === "Liberado" ||
      work.status === "Entregue",
  ).length;

  return (
    <Box>
      <PageHeader
        title="Laboratório"
        description="Entrada, produção, CAD/CAM, prazos, qualidade e rastreabilidade dos trabalhos."
        actionLabel="Novo trabalho"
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
        <LaboratorySummary
          title="Trabalhos ativos"
          value={String(laboratoryWorks.length)}
          icon={<PrecisionManufacturingIcon />}
        />

        <LaboratorySummary
          title="Arquivos CAD/CAM"
          value={String(cadCamFiles)}
          icon={<ArchitectureIcon />}
        />

        <LaboratorySummary
          title="Trabalhos atrasados"
          value={String(delayedWorks)}
          icon={<AssignmentLateIcon />}
        />

        <LaboratorySummary
          title="Liberados ou entregues"
          value={String(releasedWorks)}
          icon={<LocalShippingIcon />}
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
              xs: "1fr 130px",
              xl: "150px 100px 1.4fr 1fr 1fr 130px 140px",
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
            Rastreabilidade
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
            Paciente
          </Typography>

          <Typography sx={{ fontWeight: 700 }}>
            Trabalho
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
            Dentista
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
            Técnico
          </Typography>

          <Typography sx={{ fontWeight: 700 }}>
            Prazo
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
        </Box>

        {laboratoryWorks.map((work) => (
          <Box
            key={work.id}
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr 130px",
                xl: "150px 100px 1.4fr 1fr 1fr 130px 140px",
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
              variant="body2"
              color="text.secondary"
              sx={{
                display: {
                  xs: "none",
                  xl: "block",
                },
              }}
            >
              {work.trackingCode}
            </Typography>

            <Typography
              sx={{
                fontWeight: 800,
                letterSpacing: 1,
                display: {
                  xs: "none",
                  xl: "block",
                },
              }}
            >
              {work.patientCode}
            </Typography>

            <Box>
              <Typography sx={{ fontWeight: 700 }}>
                {work.workType}
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
              >
                {work.material}
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  gap: 1,
                  mt: 1,
                  flexWrap: "wrap",
                }}
              >
                <Chip
                  size="small"
                  label={work.priority}
                  color={getPriorityColor(work.priority)}
                />

                {work.hasCadCamFile && (
                  <Chip
                    size="small"
                    label="Arquivo CAD/CAM"
                    color="info"
                    variant="outlined"
                  />
                )}
              </Box>
            </Box>

            <Typography
              sx={{
                display: {
                  xs: "none",
                  xl: "block",
                },
              }}
            >
              {work.dentistName}
            </Typography>

            <Typography
              sx={{
                display: {
                  xs: "none",
                  xl: "block",
                },
              }}
            >
              {work.responsibleTechnician}
            </Typography>

            <Typography sx={{ fontWeight: 700 }}>
              {work.dueDate}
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
                label={work.status}
                color={getStatusColor(work.status)}
              />
            </Box>
          </Box>
        ))}
      </Paper>

      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          gap: 2,
          mt: 3,
          flexWrap: "wrap",
        }}
      >
        <Button
          variant="outlined"
          startIcon={<CloudUploadIcon />}
        >
          Receber arquivos CAD/CAM
        </Button>

        <Button
          variant="contained"
          startIcon={<BiotechIcon />}
        >
          Abrir fila de produção
        </Button>
      </Box>
    </Box>
  );
}

interface LaboratorySummaryProps {
  title: string;
  value: string;
  icon: ReactNode;
}

function LaboratorySummary({
  title,
  value,
  icon,
}: LaboratorySummaryProps) {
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