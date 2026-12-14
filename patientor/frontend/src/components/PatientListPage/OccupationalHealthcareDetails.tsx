import WorkIcon from "@mui/icons-material/Work";
import { Typography } from "@mui/material";
import { Diagnosis, OccupationalHealthcareEntry } from "../../types";
import EntryFrame from "./EntryFrame";

interface Props {
  entry: OccupationalHealthcareEntry;
  diagnoses: Diagnosis[];
}

const OccupationalHealthcareDetails = ({ entry, diagnoses }: Props) => (
  <EntryFrame
    entry={entry}
    diagnoses={diagnoses}
    icon={<WorkIcon />}
    headerExtra={entry.employerName}
  >
    {entry.sickLeave && (
      <Typography>
        sick leave: {entry.sickLeave.startDate} to {entry.sickLeave.endDate}
      </Typography>
    )}
  </EntryFrame>
);

export default OccupationalHealthcareDetails;
