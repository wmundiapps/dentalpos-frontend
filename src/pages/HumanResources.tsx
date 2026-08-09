import {
  Box,
  Button,
  Chip,
  Paper,
  Typography,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import AssignmentIcon from "@mui/icons-material/Assignment";
import BadgeIcon from "@mui/icons-material/Badge";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import GavelIcon from "@mui/icons-material/Gavel";
import GroupsIcon from "@mui/icons-material/Groups";
import PaymentsIcon from "@mui/icons-material/Payments";
import ScheduleIcon from "@mui/icons-material/Schedule";

import type { ReactNode } from "react";

import PageHeader from "../components/PageHeader";

import {
  attendanceRecords,
  calculateActiveEmployees,
  calculateAttendanceRate,
  calculateCLTEmployees,
  calculateMonthlyBaseCost,
  disciplinaryActions,
  employees,
  formatHRMoney,
  hrDocuments,
  payrollClosings,
  vacationControls,
} from "../services/HumanResourcesService";

import type {
  AttendanceStatus,
  EmployeeStatus,
  EmploymentModel,
  HRDocumentStatus,
  PayrollStatus,
} from "../types/humanResources";

function getEmployeeStatusColor(status: EmployeeStatus) {
  switch (status) {
    case "Ativo":
      return "success" as const;

    case "Experiência":
      return "info" as const;

    case "Férias":
      return "primary" as const;

    case "Afastado":
    case "Aviso-prévio":
      return "warning" as const;

    case "Desligado":
      return "error" as const;

    default:
      return "default" as const;
  }
}

function getEmploymentModelColor(
  model: EmploymentModel,
) {
  switch (model) {
    case "CLT":
      return "primary" as const;

    case "PJ":
      return "secondary" as const;

    case "Percentual":
      return "success" as const;

    case "Diária":
      return "warning" as const;

    case "Locação de espaço":
      return "info" as const;

    default:
      return "default" as const;
  }
}

function getAttendanceColor(status: AttendanceStatus) {
  switch (status) {
    case "Presente":
    case "Home office":
      return "success" as const;

    case "Atraso":
      return "warning" as const;

    case "Falta":
      return "error" as const;

    case "Atestado":
    case "Férias":
    case "Folga":
      return "info" as const;

    default:
      return "default" as const;
  }
}

function getDocumentStatusColor(
  status: HRDocumentStatus,
) {
  switch (status) {
    case "Assinado":
      return "success" as const;

    case "Pendente de assinatura":
      return "warning" as const;

    case "Vencido":
      return "error" as const;

    case "Cancelado":
      return "default" as const;

    default:
      return "info" as const;
  }
}

function getPayrollStatusColor(status: PayrollStatus) {
  switch (status) {
    case "Paga":
      return "success" as const;

    case "Programada":
      return "primary" as const;

    case "Aprovada":
      return "info" as const;

    case "Conferência":
    case "Em cálculo":
      return "warning" as const;

    default:
      return "default" as const;
  }
}

export default function HumanResources() {
  const activeEmployees = calculateActiveEmployees();
  const cltEmployees = calculateCLTEmployees();
  const monthlyBaseCost = calculateMonthlyBaseCost();
  const attendanceRate = calculateAttendanceRate();

  const currentPayroll = payrollClosings[0];

  return (
    <Box>
      <PageHeader
        title="RH e Gestão de Pessoas"
        description="Colaboradores, vínculos, presença, folha, férias, documentos, benefícios e relações trabalhistas."
        actionLabel="Novo colaborador"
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
        <HRSummary
          title="Colaboradores ativos"
          value={String(activeEmployees)}
          icon={<GroupsIcon />}
        />

        <HRSummary
          title="Contratos CLT"
          value={String(cltEmployees)}
          icon={<BadgeIcon />}
        />

        <HRSummary
          title="Custo-base mensal"
          value={formatHRMoney(monthlyBaseCost)}
          icon={<PaymentsIcon />}
        />

        <HRSummary
          title="Presença no período"
          value={`${attendanceRate.toFixed(1)}%`}
          icon={<ScheduleIcon />}
        />
      </Box>

      <Paper
        elevation={0}
        sx={{
          p: 3,
          mb: 4,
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
              lg: "row",
            },
            justifyContent: "space-between",
            alignItems: {
              xs: "stretch",
              lg: "center",
            },
            gap: 3,
          }}
        >
          <Box>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 900,
              }}
            >
              Fechamento da folha
            </Typography>

            <Typography
              color="text.secondary"
              sx={{
                mt: 1,
              }}
            >
              Referência:{" "}
              {currentPayroll?.referenceMonth ??
                "Não disponível"}
            </Typography>
          </Box>

          {currentPayroll && (
            <Box
              sx={{
                display: "flex",
                gap: 2,
                alignItems: "center",
                flexWrap: "wrap",
              }}
            >
              <Chip
                label={currentPayroll.status}
                color={getPayrollStatusColor(
                  currentPayroll.status,
                )}
              />

              <Button variant="outlined">
                Conferir folha
              </Button>

              <Button variant="contained">
                Programar pagamento
              </Button>
            </Box>
          )}
        </Box>

        {currentPayroll && (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                xl: "repeat(5, 1fr)",
              },
              gap: 2,
              mt: 3,
            }}
          >
            <PayrollBox
              title="Folha bruta"
              value={formatHRMoney(
                currentPayroll.grossPayroll,
              )}
            />

            <PayrollBox
              title="Descontos"
              value={formatHRMoney(
                currentPayroll.discounts,
              )}
            />

            <PayrollBox
              title="Encargos estimados"
              value={formatHRMoney(
                currentPayroll.employerCharges,
              )}
            />

            <PayrollBox
              title="Folha líquida"
              value={formatHRMoney(
                currentPayroll.netPayroll,
              )}
            />

            <PayrollBox
              title="Pagamento"
              value={currentPayroll.paymentDate}
            />
          </Box>
        )}
      </Paper>

      <Typography
        variant="h5"
        sx={{
          fontWeight: 900,
          mb: 3,
        }}
      >
        Quadro de colaboradores
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            xl: "repeat(2, 1fr)",
          },
          gap: 3,
          mb: 4,
        }}
      >
        {employees.map((employee) => (
          <Paper
            key={employee.id}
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
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: 2,
                flexWrap: "wrap",
              }}
            >
              <Box>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 900,
                  }}
                >
                  {employee.name}
                </Typography>

                <Typography color="text.secondary">
                  {employee.position}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  {employee.department} •{" "}
                  {employee.employeeCode}
                </Typography>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  gap: 1,
                  flexWrap: "wrap",
                }}
              >
                <Chip
                  size="small"
                  label={employee.employmentModel}
                  color={getEmploymentModelColor(
                    employee.employmentModel,
                  )}
                />

                <Chip
                  size="small"
                  label={employee.status}
                  color={getEmployeeStatusColor(
                    employee.status,
                  )}
                />
              </Box>
            </Box>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(3, 1fr)",
                },
                gap: 2,
                mt: 3,
              }}
            >
              <EmployeeDetail
                title="Remuneração-base"
                value={formatHRMoney(
                  employee.baseSalary,
                )}
              />

              <EmployeeDetail
                title="Carga mensal"
                value={`${employee.monthlyWorkload} horas`}
              />

              <EmployeeDetail
                title="Admissão"
                value={employee.admissionDate}
              />
            </Box>

            {employee.experienceEndDate && (
              <Paper
                variant="outlined"
                sx={{
                  p: 2,
                  mt: 2,
                  borderRadius: 2,
                  borderColor: "warning.main",
                }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 800,
                    color: "warning.main",
                  }}
                >
                  Contrato de experiência até{" "}
                  {employee.experienceEndDate}
                </Typography>
              </Paper>
            )}

            {employee.nextVacationDate && (
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  mt: 2,
                }}
              >
                Próximas férias:{" "}
                {employee.nextVacationDate}
              </Typography>
            )}
          </Paper>
        ))}
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            xl: "1.2fr 1fr",
          },
          gap: 3,
          mb: 4,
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
            <ScheduleIcon color="primary" />

            <Typography
              variant="h6"
              sx={{
                fontWeight: 900,
              }}
            >
              Controle de presença
            </Typography>
          </Box>

          {attendanceRecords.map((record) => (
            <Paper
              key={record.id}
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
                  flexWrap: "wrap",
                }}
              >
                <Box>
                  <Typography
                    sx={{
                      fontWeight: 900,
                    }}
                  >
                    {record.employeeName}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                  >
                    {record.date} • Entrada:{" "}
                    {record.clockIn ?? "Não registrada"} •
                    Saída:{" "}
                    {record.clockOut ?? "Não registrada"}
                  </Typography>
                </Box>

                <Chip
                  size="small"
                  label={record.status}
                  color={getAttendanceColor(
                    record.status,
                  )}
                />
              </Box>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(3, 1fr)",
                  gap: 2,
                  mt: 2,
                }}
              >
                <EmployeeDetail
                  title="Horas trabalhadas"
                  value={record.workedHours.toFixed(2)}
                />

                <EmployeeDetail
                  title="Horas extras"
                  value={record.overtimeHours.toFixed(2)}
                />

                <EmployeeDetail
                  title="Banco de horas"
                  value={record.balanceHours.toFixed(2)}
                />
              </Box>

              {record.observation && (
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    mt: 2,
                  }}
                >
                  {record.observation}
                </Typography>
              )}
            </Paper>
          ))}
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
              gap: 1.5,
              mb: 3,
            }}
          >
            <CalendarMonthIcon color="primary" />

            <Typography
              variant="h6"
              sx={{
                fontWeight: 900,
              }}
            >
              Férias
            </Typography>
          </Box>

          {vacationControls.map((vacation) => (
            <Paper
              key={vacation.id}
              variant="outlined"
              sx={{
                p: 2,
                mb: 2,
                borderRadius: 2,
              }}
            >
              <Typography
                sx={{
                  fontWeight: 900,
                }}
              >
                {vacation.employeeName}
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  mt: 0.5,
                }}
              >
                Período aquisitivo:{" "}
                {vacation.acquisitionStart} a{" "}
                {vacation.acquisitionEnd}
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  gap: 1,
                  flexWrap: "wrap",
                  mt: 2,
                }}
              >
                <Chip
                  size="small"
                  label={vacation.status}
                  color={
                    vacation.status === "Programada"
                      ? "primary"
                      : vacation.status === "Vencida"
                        ? "error"
                        : "default"
                  }
                />

                <Chip
                  size="small"
                  label={`${vacation.vacationDays} dias`}
                  variant="outlined"
                />

                {vacation.soldDays > 0 && (
                  <Chip
                    size="small"
                    label={`${vacation.soldDays} dias vendidos`}
                    variant="outlined"
                  />
                )}
              </Box>

              {vacation.scheduledStart && (
                <Typography
                  variant="body2"
                  sx={{
                    mt: 2,
                    fontWeight: 800,
                  }}
                >
                  Programada:{" "}
                  {vacation.scheduledStart} a{" "}
                  {vacation.scheduledEnd}
                </Typography>
              )}
            </Paper>
          ))}
        </Paper>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            xl: "1fr 1fr",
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
            <AssignmentIcon color="primary" />

            <Typography
              variant="h6"
              sx={{
                fontWeight: 900,
              }}
            >
              Documentos trabalhistas
            </Typography>
          </Box>

          {hrDocuments.map((document) => (
            <Paper
              key={document.id}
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
                  flexWrap: "wrap",
                }}
              >
                <Box>
                  <Typography
                    sx={{
                      fontWeight: 900,
                    }}
                  >
                    {document.title}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                  >
                    {document.employeeName} •{" "}
                    {document.type}
                  </Typography>
                </Box>

                <Chip
                  size="small"
                  label={document.status}
                  color={getDocumentStatusColor(
                    document.status,
                  )}
                />
              </Box>

              <Typography
                variant="caption"
                color="text.secondary"
                sx={{
                  display: "block",
                  mt: 1.5,
                }}
              >
                Emitido em {document.issuedAt}
                {document.expiresAt
                  ? ` • Vencimento: ${document.expiresAt}`
                  : ""}
              </Typography>
            </Paper>
          ))}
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
              gap: 1.5,
              mb: 3,
            }}
          >
            <GavelIcon color="primary" />

            <Typography
              variant="h6"
              sx={{
                fontWeight: 900,
              }}
            >
              Ocorrências disciplinares
            </Typography>
          </Box>

          {disciplinaryActions.map((action) => (
            <Paper
              key={action.id}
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
                  flexWrap: "wrap",
                }}
              >
                <Box>
                  <Typography
                    sx={{
                      fontWeight: 900,
                    }}
                  >
                    {action.employeeName}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                  >
                    {action.type} • {action.date}
                  </Typography>
                </Box>

                <Chip
                  size="small"
                  label={action.status}
                  color={
                    action.status === "Aplicada"
                      ? "warning"
                      : "default"
                  }
                />
              </Box>

              <Typography
                color="text.secondary"
                sx={{
                  mt: 1.5,
                }}
              >
                {action.reason}
              </Typography>
            </Paper>
          ))}
        </Paper>
      </Box>
    </Box>
  );
}

interface HRSummaryProps {
  title: string;
  value: string;
  icon: ReactNode;
}

function HRSummary({
  title,
  value,
  icon,
}: HRSummaryProps) {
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
          mb: 2,
          borderRadius: 2,
          bgcolor: "primary.main",
          color: "#FFFFFF",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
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

interface PayrollBoxProps {
  title: string;
  value: string;
}

function PayrollBox({
  title,
  value,
}: PayrollBoxProps) {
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

interface EmployeeDetailProps {
  title: string;
  value: string;
}

function EmployeeDetail({
  title,
  value,
}: EmployeeDetailProps) {
  return (
    <Box>
      <Typography
        variant="caption"
        color="text.secondary"
      >
        {title}
      </Typography>

      <Typography
        sx={{
          fontWeight: 900,
        }}
      >
        {value}
      </Typography>
    </Box>
  );
}