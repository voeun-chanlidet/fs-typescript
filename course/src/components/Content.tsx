import type { JSX } from "react";
import type { ContentProps } from "../types";
import Part from "./Part";

const Content = (props: ContentProps): JSX.Element => {
  const courseParts = props.courseParts;
  return (
    <div>
      {courseParts.map((part) => (
        <div key={part.name} style={{ marginBottom: 12 }}>
          <Part part={part} />
        </div>
      ))}
    </div>
  );
};

export default Content;
