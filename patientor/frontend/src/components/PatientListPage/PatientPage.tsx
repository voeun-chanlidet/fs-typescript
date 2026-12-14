import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Patient, Gender } from "../../types";
import patientService from "../../services/patients";

import { Box, Typography } from "@mui/material";
import FemaleIcon from "@mui/icons-material/Female";
import MaleIcon from "@mui/icons-material/Male";
import TransgenderIcon from "@mui/icons-material/Transgender";

const PatientPage = () => {
  const { id } = useParams();
  const [patient, setPatient] = useState<Patient | null>(null);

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
        <Typography>
          {patient.entries.map((entry) => {
            return (
              <div key={entry.id}>
                <Typography>
                  {entry.date} {entry.description}
                </Typography>
                <Typography sx={{ ml: 5, mt: 2 }}>
                  {entry.diagnosisCodes && (
                    <ul>
                      {entry.diagnosisCodes.map((code) => (
                        <li key={code}>{code}</li>
                      ))}
                    </ul>
                  )}
                </Typography>
              </div>
            );
          })}
        </Typography>
      </Box>
    </>
  );
};

export default PatientPage;
