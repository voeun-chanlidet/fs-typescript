import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Patient, Gender, Diagnosis, NewEntry } from "../../types";
import patientService from "../../services/patients";
import diagnosesService from "../../services/diagnoses";
import EntryDetails from "./EntryDetails";
import AddEntryForm from "./AddEntryForm";

import { Box, Typography, Button } from "@mui/material";
import FemaleIcon from "@mui/icons-material/Female";
import MaleIcon from "@mui/icons-material/Male";
import TransgenderIcon from "@mui/icons-material/Transgender";

const PatientPage = () => {
  const { id } = useParams();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [diagnoses, setDiagnoses] = useState<Diagnosis[]>([]);
  const [showForm, setShowForm] = useState(false);
  const genderIcon = (gender: Gender) => {
    switch (gender) {
      case Gender.Male:
        return <MaleIcon />;
      case Gender.Female:
        return <FemaleIcon />;
      default:
        return <TransgenderIcon />;
    }
  };

  useEffect(() => {
    if (!id) return;
    const fetchPatient = async () => {
      const fetchedPatient = await patientService.getById(id);
      setPatient(fetchedPatient);
    };

    void fetchPatient();
  }, [id]);

  useEffect(() => {
    const fetchDiagnoses = async () => {
      const fetchedDiagnoses = await diagnosesService.getAll();
      setDiagnoses(fetchedDiagnoses);
    };
    void fetchDiagnoses();
  }, []);

  const submitNewEntry = async (values: NewEntry) => {
    if (!id) return;

    const newEntry = await patientService.createEntry(id, values);

    setPatient((prev) => {
      if (!prev) return prev;

      return {
        ...prev,
        entries: prev.entries.concat(newEntry),
      };
    });
  };

  if (!patient) {
    return <div>Loading...</div>;
  }
  return (
    <>
      <Box sx={{ mt: 3 }}>
        <Typography
          variant="h5"
          component="h2"
          sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}
        >
          {patient.name} {genderIcon(patient.gender)}
        </Typography>
        <Typography>ssn: {patient.ssn}</Typography>
        <Typography>occupation: {patient.occupation}</Typography>
        <Typography>date of birth: {patient.dateOfBirth}</Typography>
      </Box>
      <Box sx={{ mt: 3 }}>
        <Typography
          variant="h5"
          component="h2"
          sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}
        >
          entries
        </Typography>
        {patient.entries.map((entry) => (
          <EntryDetails key={entry.id} entry={entry} diagnoses={diagnoses} />
        ))}
      </Box>
      <Button
        variant="contained"
        onClick={() => setShowForm(!showForm)}
        sx={{ mt: 2 }}
      >
        {showForm ? "Cancel" : "Add New Entry"}
      </Button>

      {showForm && (
        <AddEntryForm
          onSubmit={submitNewEntry}
          onCancel={() => setShowForm(false)}
          diagnoses={diagnoses}
        />
      )}
    </>
  );
};

export default PatientPage;
