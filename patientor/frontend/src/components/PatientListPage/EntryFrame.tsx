import { ReactNode } from "react";
import { Box, Typography } from "@mui/material";
import { Diagnosis, Entry } from "../../types";

interface Props {
  entry: Entry;
  diagnoses: Diagnosis[];
  icon: ReactNode;
  headerExtra?: string;
  children?: ReactNode;
}

const EntryFrame = ({
  entry,
  diagnoses,
  icon,
  headerExtra,
  children,
}: Props) => (
  <Box sx={{ border: 1, borderRadius: 2, p: 1, mb: 2 }}>
    <Typography sx={{ display: "flex", alignItems: "center", gap: 1 }}>
      {entry.date} {icon}
      {headerExtra && <i>{headerExtra}</i>}
    </Typography>
    <Typography>
      <i>{entry.description}</i>
    </Typography>

    {entry.diagnosisCodes && (
      <Box component="ul" sx={{ ml: 3, mt: 1 }}>
        {entry.diagnosisCodes.map((code) => (
          <li key={code}>
            {code} {diagnoses.find((d) => d.code === code)?.name}
          </li>
        ))}
      </Box>
    )}

    {children}
    <Typography>diagnose by {entry.specialist}</Typography>
  </Box>
);

export default EntryFrame;
