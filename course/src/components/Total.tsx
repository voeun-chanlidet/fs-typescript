import type { JSX } from "react";
import type { TotalProps } from "../types";

const Total = (props: TotalProps): JSX.Element => {
  return <p>Number of exercises {props.totalExercises}</p>;
};

export default Total;
