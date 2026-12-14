import { useState } from "react";
import axios from "axios";
import {
  Box,
  Button,
  TextField,
  Typography,
  MenuItem,
  Alert,
  FormControlLabel,
  Checkbox,
  FormControl,
  InputLabel,
  Select,
  Chip,
} from "@mui/material";

import { NewEntry, HealthCheckRating, Diagnosis } from "../../types";

interface Props {
  onSubmit: (values: NewEntry) => Promise<void>;
  onCancel: () => void;
  diagnoses: Diagnosis[];
}

const AddEntryForm = ({ onSubmit, onCancel, diagnoses }: Props) => {
  const [type, setType] = useState<NewEntry["type"]>("HealthCheck");

  // Common fields
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [specialist, setSpecialist] = useState("");
  const [diagnosisCodes, setDiagnosisCodes] = useState<string[]>([]);

  // HealthCheck fields
  const [healthCheckRating, setHealthCheckRating] = useState<HealthCheckRating>(
    HealthCheckRating.Healthy,
  );

  // OccupationalHealthcare fields
  const [employerName, setEmployerName] = useState("");
  const [sickLeaveEnabled, setSickLeaveEnabled] = useState(false);
  const [sickLeaveStart, setSickLeaveStart] = useState("");
  const [sickLeaveEnd, setSickLeaveEnd] = useState("");

  // Hospital fields
  const [dischargeDate, setDischargeDate] = useState("");
  const [dischargeCriteria, setDischargeCriteria] = useState("");

  const [error, setError] = useState<string | null>(null);

  const submit = async (event: React.SyntheticEvent) => {
    event.preventDefault();
    setError(null);

    const commonFields = {
      description,
      date,
      specialist,
      ...(diagnosisCodes.length > 0 ? { diagnosisCodes } : {}),
    };

    let entry: NewEntry;

    switch (type) {
      case "HealthCheck":
        entry = {
          ...commonFields,
          type,
          healthCheckRating,
        };
        break;

      case "OccupationalHealthcare":
        entry = {
          ...commonFields,
          type,
          employerName,
          ...(sickLeaveEnabled
            ? {
                sickLeave: {
                  startDate: sickLeaveStart,
                  endDate: sickLeaveEnd,
                },
              }
            : {}),
        };
        break;

      case "Hospital":
        entry = {
          ...commonFields,
          type,
          discharge: {
            date: dischargeDate,
            criteria: dischargeCriteria,
          },
        };
        break;
    }

    try {
      await onSubmit(entry);
      onCancel();
    } catch (e: unknown) {
      if (axios.isAxiosError(e)) {
        const responseError = e.response?.data?.error;

        if (Array.isArray(responseError)) {
          setError(
            responseError
              .map(
                (item: { path?: string[]; message?: string }) =>
                  `${item.path?.join(".") || "Error"}: ${item.message}`,
              )
              .join(", "),
          );
        } else if (typeof responseError === "string") {
          setError(responseError);
        } else {
          setError(e.message);
        }
      } else {
        setError("Something went wrong. Please try again.");
      }
    }
  };

  return (
    <Box
      component="form"
      onSubmit={submit}
      sx={{
        mt: 3,
        p: 2,
        border: "1px dashed",
        borderColor: "text.primary",
      }}
    >
      <Typography variant="h5" component="h3" sx={{ mb: 2 }}>
        New Entry
      </Typography>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      <TextField
        select
        fullWidth
        label="Entry Type"
        value={type}
        onChange={({ target }) => setType(target.value as NewEntry["type"])}
        margin="dense"
      >
        <MenuItem value="HealthCheck">Health Check</MenuItem>
        <MenuItem value="OccupationalHealthcare">
          Occupational Healthcare
        </MenuItem>
        <MenuItem value="Hospital">Hospital</MenuItem>
      </TextField>
      <TextField
        fullWidth
        required
        label="Date"
        type="date"
        value={date}
        onChange={({ target }) => setDate(target.value)}
        margin="dense"
        slotProps={{ inputLabel: { shrink: true } }}
      />
      <TextField
        fullWidth
        required
        label="Description"
        value={description}
        onChange={({ target }) => setDescription(target.value)}
        margin="dense"
      />
      <TextField
        fullWidth
        required
        label="Specialist"
        value={specialist}
        onChange={({ target }) => setSpecialist(target.value)}
        margin="dense"
      />
      {type === "OccupationalHealthcare" && (
        <>
          <TextField
            fullWidth
            required
            label="Employer Name"
            value={employerName}
            onChange={({ target }) => setEmployerName(target.value)}
            margin="dense"
          />

          <FormControlLabel
            control={
              <Checkbox
                checked={sickLeaveEnabled}
                onChange={({ target }) => setSickLeaveEnabled(target.checked)}
              />
            }
            label="Include Sick Leave"
          />

          {sickLeaveEnabled && (
            <>
              <TextField
                fullWidth
                required
                label="Sick Leave Start Date"
                type="date"
                value={sickLeaveStart}
                onChange={({ target }) => setSickLeaveStart(target.value)}
                margin="dense"
                slotProps={{ inputLabel: { shrink: true } }}
              />

              <TextField
                fullWidth
                required
                label="Sick Leave End Date"
                type="date"
                value={sickLeaveEnd}
                onChange={({ target }) => setSickLeaveEnd(target.value)}
                margin="dense"
                slotProps={{ inputLabel: { shrink: true } }}
              />
            </>
          )}
        </>
      )}
      {type === "Hospital" && (
        <>
          <TextField
            fullWidth
            required
            label="Discharge Date"
            type="date"
            value={dischargeDate}
            onChange={({ target }) => setDischargeDate(target.value)}
            margin="dense"
            slotProps={{ inputLabel: { shrink: true } }}
          />

          <TextField
            fullWidth
            required
            label="Discharge Criteria"
            value={dischargeCriteria}
            onChange={({ target }) => setDischargeCriteria(target.value)}
            margin="dense"
          />
        </>
      )}
      <FormControl fullWidth margin="dense">
        <InputLabel id="diagnosis-codes-label">Diagnosis codes</InputLabel>

        <Select
          labelId="diagnosis-codes-label"
          multiple
          value={diagnosisCodes}
          onChange={(event) =>
            setDiagnosisCodes(event.target.value as string[])
          }
          label="Diagnosis codes"
          renderValue={(selected) => (
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
              {selected.map((code) => (
                <Chip key={code} label={code} />
              ))}
            </Box>
          )}
        >
          {diagnoses.map((diagnosis) => (
            <MenuItem key={diagnosis.code} value={diagnosis.code}>
              {diagnosis.code} - {diagnosis.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      {type === "HealthCheck" && (
        <FormControl fullWidth margin="dense">
          <InputLabel id="health-rating-label">Health Check Rating</InputLabel>

          <Select
            labelId="health-rating-label"
            value={healthCheckRating}
            label="Health Check Rating"
            onChange={({ target }) =>
              setHealthCheckRating(target.value as HealthCheckRating)
            }
          >
            <MenuItem value={HealthCheckRating.Healthy}>0 — Healthy</MenuItem>

            <MenuItem value={HealthCheckRating.LowRisk}>1 — Low Risk</MenuItem>

            <MenuItem value={HealthCheckRating.HighRisk}>
              2 — High Risk
            </MenuItem>

            <MenuItem value={HealthCheckRating.CriticalRisk}>
              3 — Critical Risk
            </MenuItem>
          </Select>
        </FormControl>
      )}
      <Box sx={{ display: "flex", gap: 1.5, mt: 1 }}>
        <Button type="submit" variant="contained">
          ADD
        </Button>

        <Button type="button" variant="outlined" onClick={onCancel}>
          CANCEL
        </Button>
      </Box>
    </Box>
  );
};

export default AddEntryForm;
