import {
  Box,
  Button,
  InputAdornment,
  Paper,
  TextField,
  Typography,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import PersonSearchIcon from "@mui/icons-material/PersonSearch";
import SearchIcon from "@mui/icons-material/Search";

import { useMemo, useState } from "react";

import PatientCard from "../components/PatientCard";

const pacientes = [
  {
    id: 1,
    nome: "João da Silva",
    telefone: "(44) 99999-0001",
    tratamento: "Implantodontia",
    ultimaConsulta: "01/08/2026",
    status: "Ativo" as const,
  },
  {
    id: 2,
    nome: "Maria Oliveira",
    telefone: "(44) 99999-0002",
    tratamento: "Ortodontia",
    ultimaConsulta: "30/07/2026",
    status: "Em acompanhamento" as const,
  },
  {
    id: 3,
    nome: "Carlos Pereira",
    telefone: "(44) 99999-0003",
    tratamento: "Prótese Dentária",
    ultimaConsulta: "25/07/2026",
    status: "Ativo" as const,
  },
  {
    id: 4,
    nome: "Ana Costa",
    telefone: "(44) 99999-0004",
    tratamento: "Harmonização Orofacial",
    ultimaConsulta: "10/05/2026",
    status: "Inativo" as const,
  },
  {
    id: 5,
    nome: "Pedro Martins",
    telefone: "(44) 99999-0005",
    tratamento: "Cirurgia Oral",
    ultimaConsulta: "29/07/2026",
    status: "Em acompanhamento" as const,
  },
  {
    id: 6,
    nome: "Juliana Souza",
    telefone: "(44) 99999-0006",
    tratamento: "Clínica Geral",
    ultimaConsulta: "01/08/2026",
    status: "Ativo" as const,
  },
];

export default function Patients() {
  const [pesquisa, setPesquisa] = useState("");

  const pacientesFiltrados = useMemo(() => {
    const termo = pesquisa.trim().toLowerCase();

    if (!termo) {
      return pacientes;
    }

    return pacientes.filter((paciente) =>
      paciente.nome.toLowerCase().includes(termo),
    );
  }, [pesquisa]);

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          flexDirection: {
            xs: "column",
            md: "row",
          },
          justifyContent: "space-between",
          alignItems: {
            xs: "stretch",
            md: "center",
          },
          gap: 2,
        }}
      >
        <Box>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
            }}
          >
            Pacientes
          </Typography>

          <Typography
            color="text.secondary"
            sx={{
              mt: 1,
            }}
          >
            Cadastro, prontuário, tratamentos e relacionamento.
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          size="large"
        >
          Novo paciente
        </Button>
      </Box>

      <Paper
        elevation={0}
        sx={{
          mt: 4,
          p: 3,
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
        }}
      >
        <TextField
          fullWidth
          value={pesquisa}
          onChange={(evento) =>
            setPesquisa(evento.target.value)
          }
          placeholder="Pesquisar paciente pelo nome..."
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            },
          }}
        />
      </Paper>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mt: 4,
          mb: 2,
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
          }}
        >
          Pacientes cadastrados
        </Typography>

        <Typography color="text.secondary">
          {pacientesFiltrados.length} resultado(s)
        </Typography>
      </Box>

      {pacientesFiltrados.length > 0 ? (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(2, 1fr)",
              xl: "repeat(3, 1fr)",
            },
            gap: 3,
          }}
        >
          {pacientesFiltrados.map((paciente) => (
            <PatientCard
              key={paciente.id}
              nome={paciente.nome}
              telefone={paciente.telefone}
              tratamento={paciente.tratamento}
              ultimaConsulta={paciente.ultimaConsulta}
              status={paciente.status}
            />
          ))}
        </Box>
      ) : (
        <Paper
          elevation={0}
          sx={{
            mt: 3,
            p: 6,
            borderRadius: 3,
            textAlign: "center",
            border: "1px dashed",
            borderColor: "divider",
          }}
        >
          <PersonSearchIcon
            sx={{
              fontSize: 52,
              color: "text.secondary",
            }}
          />

          <Typography
            variant="h6"
            sx={{
              mt: 2,
              fontWeight: 700,
            }}
          >
            Nenhum paciente encontrado
          </Typography>

          <Typography color="text.secondary">
            Verifique o nome informado na pesquisa.
          </Typography>
        </Paper>
      )}
    </Box>
  );
}