import {
  Avatar,
  Box,
  Button,
  Chip,
  Divider,
  Paper,
  Typography,
} from "@mui/material";

import AddAPhotoIcon from "@mui/icons-material/AddAPhoto";
import AddIcon from "@mui/icons-material/Add";
import AssignmentIcon from "@mui/icons-material/Assignment";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import MedicalInformationIcon from "@mui/icons-material/MedicalInformation";
import TimelineIcon from "@mui/icons-material/Timeline";

import PageHeader from "../components/PageHeader";
import { clinicalRecords } from "../services/ClinicalRecordService";
import type {
  ClinicalRecordStatus,
} from "../types/clinicalRecord";

function getStatusColor(
  status: ClinicalRecordStatus,
) {
  switch (status) {
    case "Em tratamento":
      return "primary" as const;

    case "Em planejamento":
      return "warning" as const;

    case "Finalizado":
      return "success" as const;

    default:
      return "info" as const;
  }
}

export default function ClinicalRecord() {
  const record = clinicalRecords[0];

  if (!record) {
    return (
      <Box>
        <Typography>
          Nenhum prontuário encontrado.
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      <PageHeader
        title="Prontuário Clínico"
        description="Anamnese, diagnóstico, planejamento, evoluções e documentação fotográfica."
        actionLabel="Nova evolução"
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
            alignItems: {
              xs: "flex-start",
              md: "center",
            },
            gap: 3,
          }}
        >
          <Avatar
            sx={{
              width: 72,
              height: 72,
              bgcolor: "primary.main",
              fontSize: 28,
            }}
          >
            {record.patientName.charAt(0)}
          </Avatar>

          <Box sx={{ flexGrow: 1 }}>
            <Typography
              variant="h5"
              sx={{ fontWeight: 800 }}
            >
              {record.patientName}
            </Typography>

            <Typography color="text.secondary">
              Código do paciente: {record.patientCode}
            </Typography>

            <Typography color="text.secondary">
              Profissional responsável:{" "}
              {record.professionalName}
            </Typography>
          </Box>

          <Chip
            label={record.status}
            color={getStatusColor(record.status)}
          />
        </Box>
      </Paper>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "1fr 1fr",
          },
          gap: 3,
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
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              mb: 3,
            }}
          >
            <MedicalInformationIcon color="primary" />

            <Typography
              variant="h6"
              sx={{ fontWeight: 800 }}
            >
              Informações clínicas
            </Typography>
          </Box>

          <ClinicalField
            title="Queixa principal"
            value={record.mainComplaint}
          />

          <ClinicalField
            title="Diagnóstico"
            value={record.diagnosis}
          />

          <ClinicalField
            title="Plano de tratamento"
            value={record.treatmentPlan}
          />

          <Divider sx={{ my: 3 }} />

          <Typography
            sx={{
              fontWeight: 800,
              mb: 1,
            }}
          >
            Alergias
          </Typography>

          <Box
            sx={{
              display: "flex",
              gap: 1,
              flexWrap: "wrap",
              mb: 3,
            }}
          >
            {record.allergies.length > 0 ? (
              record.allergies.map((allergy) => (
                <Chip
                  key={allergy}
                  label={allergy}
                  color="error"
                  variant="outlined"
                />
              ))
            ) : (
              <Typography color="text.secondary">
                Nenhuma alergia informada.
              </Typography>
            )}
          </Box>

          <Typography
            sx={{
              fontWeight: 800,
              mb: 1,
            }}
          >
            Medicamentos em uso
          </Typography>

          <Box
            sx={{
              display: "flex",
              gap: 1,
              flexWrap: "wrap",
            }}
          >
            {record.medications.length > 0 ? (
              record.medications.map((medication) => (
                <Chip
                  key={medication}
                  label={medication}
                  color="info"
                  variant="outlined"
                />
              ))
            ) : (
              <Typography color="text.secondary">
                Nenhum medicamento informado.
              </Typography>
            )}
          </Box>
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
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 2,
              mb: 3,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
              }}
            >
              <TimelineIcon color="primary" />

              <Typography
                variant="h6"
                sx={{ fontWeight: 800 }}
              >
                Evolução clínica
              </Typography>
            </Box>

            <Button
              size="small"
              variant="outlined"
              startIcon={<AddIcon />}
            >
              Adicionar
            </Button>
          </Box>

          {record.evolutions.map((evolution) => (
            <Paper
              key={evolution.id}
              variant="outlined"
              sx={{
                p: 2,
                mb: 2,
                borderRadius: 2,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 2,
                  mb: 1,
                }}
              >
                <Typography sx={{ fontWeight: 800 }}>
                  {evolution.procedure}
                </Typography>

                <Chip
                  size="small"
                  label={evolution.date}
                  variant="outlined"
                />
              </Box>

              <Typography
                variant="body2"
                color="text.secondary"
              >
                {evolution.description}
              </Typography>

              <Typography
                variant="caption"
                color="text.secondary"
                sx={{
                  display: "block",
                  mt: 1,
                }}
              >
                Registrado por:{" "}
                {evolution.professionalName}
              </Typography>
            </Paper>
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
        <Box
          sx={{
            display: "flex",
            flexDirection: {
              xs: "column",
              md: "row",
            },
            alignItems: {
              xs: "stretch",
              md: "center",
            },
            justifyContent: "space-between",
            gap: 2,
            mb: 3,
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
            }}
          >
            <CameraAltIcon color="primary" />

            <Box>
              <Typography
                variant="h6"
                sx={{ fontWeight: 800 }}
              >
                Fotografias e exames
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
              >
                Imagens iniciais, intraorais,
                radiografias, planejamento e
                acompanhamento.
              </Typography>
            </Box>
          </Box>

          <Button
            variant="contained"
            component="label"
            startIcon={<AddAPhotoIcon />}
          >
            Adicionar imagens

            <input
              hidden
              multiple
              accept="image/*"
              type="file"
            />
          </Button>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              lg: "repeat(3, 1fr)",
            },
            gap: 2,
          }}
        >
          {record.photos.map((photo) => (
            <Paper
              key={photo.id}
              variant="outlined"
              sx={{
                overflow: "hidden",
                borderRadius: 2,
              }}
            >
              <Box
                sx={{
                  height: 150,
                  bgcolor: "background.default",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <CameraAltIcon
                  sx={{
                    fontSize: 52,
                    color: "text.disabled",
                  }}
                />
              </Box>

              <Box sx={{ p: 2 }}>
                <Typography sx={{ fontWeight: 800 }}>
                  {photo.title}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  {photo.category}
                </Typography>

                <Typography
                  variant="caption"
                  color="text.secondary"
                >
                  {photo.createdAt}
                </Typography>
              </Box>
            </Paper>
          ))}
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
          display: "flex",
          alignItems: "center",
          gap: 2,
        }}
      >
        <AssignmentIcon color="primary" />

        <Box sx={{ flexGrow: 1 }}>
          <Typography sx={{ fontWeight: 800 }}>
            Documentos clínicos
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
          >
            Receitas, atestados, contratos,
            consentimentos e termos de garantia.
          </Typography>
        </Box>

        <Button variant="outlined">
          Abrir documentos
        </Button>
      </Paper>
    </Box>
  );
}

interface ClinicalFieldProps {
  title: string;
  value: string;
}

function ClinicalField({
  title,
  value,
}: ClinicalFieldProps) {
  return (
    <Box sx={{ mb: 3 }}>
      <Typography
        sx={{
          fontWeight: 800,
          mb: 0.5,
        }}
      >
        {title}
      </Typography>

      <Typography color="text.secondary">
        {value}
      </Typography>
    </Box>
  );
}