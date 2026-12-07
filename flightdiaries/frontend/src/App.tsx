import { useState, useEffect } from "react";
import diaryService from "./services/diaryService";
import type { NonSensitiveDiary, Visibility, Weather } from "./types";
import { weatherOptions, visibilityOptions } from "./types";
import axios from "axios";

function App() {
  const [diaries, setDiaries] = useState<NonSensitiveDiary[]>([]);
  const [date, setDate] = useState("");
  const [weather, setWeather] = useState("");
  const [visibility, setVisibility] = useState("");
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    diaryService.getAll().then((initialDiaries) => {
      setDiaries(initialDiaries);
    });
  }, []);

  const diaryCreation = async (event: React.SyntheticEvent) => {
    event.preventDefault();
    const newDiary = {
      date: date,
      weather: weather as Weather,
      visibility: visibility as Visibility,
      comment: comment,
    };
    try {
      const returnedDiary = await diaryService.create(newDiary);
      setDiaries(diaries.concat(returnedDiary));
      setDate("");
      setWeather("");
      setVisibility("");
      setComment("");
    } catch (e) {
      if (axios.isAxiosError<{ error: { message: string }[] }>(e)) {
        setError(e.response?.data.error[0]?.message ?? e.message);
      } else {
        setError("Something went wrong!");
      }

      setTimeout(() => {
        setError("");
      }, 3000);
    }
  };

  return (
    <div>
      <h2>Add new entry</h2>
      <form onSubmit={diaryCreation}>
        {error && <p style={{ color: "red" }}>Error: {error}</p>}
        <div>
          <label>
            date
            <input
              type="date"
              placeholder="YYYY-MM-DD"
              value={date}
              onChange={(event) => setDate(event.target.value)}
            />
          </label>
        </div>
        <div>
          visibility:
          {visibilityOptions.map((option) => (
            <label key={option}>
              {option}
              <input
                type="radio"
                name="visibility"
                value={option}
                checked={visibility === option}
                onChange={() => setVisibility(option)}
              />
            </label>
          ))}
        </div>
        <div>
          weather:
          {weatherOptions.map((option) => (
            <label key={option}>
              {option}
              <input
                type="radio"
                name="weather"
                value={option}
                checked={weather === option}
                onChange={() => setWeather(option)}
              />
            </label>
          ))}
        </div>
        <div>
          <label>
            comment
            <input
              placeholder="Optional comment"
              value={comment}
              onChange={(event) => setComment(event.target.value)}
            />
          </label>
        </div>
        <button type="submit">add</button>
      </form>
      <h2>Diary entries</h2>
      {diaries.map((d) => (
        <div key={d.id}>
          <h3>{d.date}</h3>
          <p>visibility: {d.visibility}</p>
          <p>weather: {d.weather}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
