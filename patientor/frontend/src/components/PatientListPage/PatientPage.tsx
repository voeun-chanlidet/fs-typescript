import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Patient, Gender, Diagnosis } from "../../types";
import patientService from "../../services/patients";
import diagnosesService from "../../services/diagnoses";

import { Box, Typography } from "@mui/material";
import FemaleIcon from "@mui/icons-material/Female";
import MaleIcon from "@mui/icons-material/Male";
import TransgenderIcon from "@mui/icons-material/Transgender";

const PatientPage = () => {
  const { id } = useParams();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [diagnoses, setDiagnoses] = useState<Diagnosis[]>([]);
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
          <Box key={entry.id} sx={{ mb: 2 }}>
            <Typography>
              {entry.date} {entry.description}
            </Typography>
            {entry.diagnosisCodes && (
              <Box component="ul" sx={{ ml: 3, mt: 1 }}>
                {entry.diagnosisCodes.map((code) => {
                  const diagnosis = diagnoses.find((d) => d.code === code);
                  return (
                    <li key={code}>
                      {code} {diagnosis?.name}
                    </li>
                  );
                })}
              </Box>
            )}
          </Box>
        ))}
      </Box>
    </>
  );
};

export default PatientPage;
