import { useState } from "react";
import axios from "axios";
import { Box, Button, TextField, Typography, Alert } from "@mui/material";
import { NewEntry, HealthCheckRating } from "../../types";

interface Props {
  onSubmit: (values: NewEntry) => Promise<void>;
  onCancel: () => void;
}

const AddEntryForm = ({ onSubmit, onCancel }: Props) => {
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [specialist, setSpecialist] = useState("");
  const [healthCheckRating, setHealthCheckRating] = useState(0);
  const [diagnosisCodes, setDiagnosisCodes] = useState("");
  const [error, setError] = useState<string | null>(null);

  const submit = async (event: React.SyntheticEvent) => {
    event.preventDefault();
    setError(null);

    const entry: NewEntry = {
      type: "HealthCheck",
      description,
      date,
      specialist,
      healthCheckRating: healthCheckRating as HealthCheckRating,
      ...(diagnosisCodes.trim()
        ? {
            diagnosisCodes: diagnosisCodes
              .split(",")
              .map((code) => code.trim())
              .filter(Boolean),
          }
        : {}),
    };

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
        New HealthCheck Entry
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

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

      <TextField
        fullWidth
        required
        label="Health Check Rating (0-3)"
        type="number"
        value={healthCheckRating}
        onChange={({ target }) => setHealthCheckRating(Number(target.value))}
        margin="dense"
      />

      <TextField
        fullWidth
        label="Diagnosis Codes (comma-separated)"
        value={diagnosisCodes}
        onChange={({ target }) => setDiagnosisCodes(target.value)}
        margin="dense"
      />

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
