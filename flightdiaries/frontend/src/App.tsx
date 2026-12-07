import { useState, useEffect } from "react";
import diaryService from "./services/diaryService";
import type { NonSensitiveDiary, Visibility, Weather } from "./types";

function App() {
  const [diaries, setDiaries] = useState<NonSensitiveDiary[]>([]);
  const [date, setDate] = useState("");
  const [weather, setWeather] = useState("");
  const [visibility, setVisibility] = useState("");
  const [comment, setComment] = useState("");

  useEffect(() => {
    diaryService.getAll().then((initialDiaries) => {
      setDiaries(initialDiaries);
    });
  }, []);

  const diaryCreation = (event: React.SyntheticEvent) => {
    event.preventDefault();
    const newDiary = {
      date: date,
      weather: weather as Weather,
      visibility: visibility as Visibility,
      comment: comment,
    };
    diaryService.create(newDiary).then((returnedDiary) => {
      setDiaries(diaries.concat(returnedDiary));
      setDate("");
      setWeather("");
      setVisibility("");
      setComment("");
    });
  };

  return (
    <div>
      <h2>Diary entries</h2>
      <form onSubmit={diaryCreation}>
        <div>
          <label>
            Date
            <input
              placeholder="YYYY-MM-DD"
              value={date}
              onChange={(event) => setDate(event.target.value)}
            />
          </label>
        </div>
        <div>
          <label>
            Weather
            <input
              placeholder="sunny, rainy, cloudy, stormy or windy"
              value={weather}
              onChange={(event) => setWeather(event.target.value)}
            />
          </label>
        </div>
        <div>
          <label>
            Visibility
            <input
              placeholder="great, good, ok or poor"
              value={visibility}
              onChange={(event) => setVisibility(event.target.value)}
            />
          </label>
        </div>
        <div>
          <label>
            Comment
            <input
              placeholder="Optional comment"
              value={comment}
              onChange={(event) => setComment(event.target.value)}
            />
          </label>
        </div>
        <button type="submit">add</button>
      </form>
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
