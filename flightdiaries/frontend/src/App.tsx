import { useState, useEffect } from "react";
import diaryService from "./services/diaryService";
import type { NonSensitiveDiary } from "./types";

function App() {
  const [diaries, setDiaries] = useState<NonSensitiveDiary[]>([]);

  useEffect(() => {
    diaryService.getAll().then((initialDiaries) => {
      setDiaries(initialDiaries);
    });
  }, []);

  return (
    <div>
      <h2>Diary entries</h2>
      {diaries.map((d) => (
        <div key={d.id}>
          <h3>{d.date}</h3>
          <p>weather: {d.weather}</p>
          <p>visibility: {d.visibility}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
