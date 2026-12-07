export const weatherOptions = [
  "sunny",
  "rainy",
  "cloudy",
  "stormy",
  "windy",
] as const;
export const visibilityOptions = ["great", "good", "ok", "poor"] as const;

export type Weather = (typeof weatherOptions)[number];
export type Visibility = (typeof visibilityOptions)[number];

export interface Diary {
  id: number;
  date: string;
  weather: Weather;
  visibility: Visibility;
  comment?: string;
}

export type NonSensitiveDiary = Omit<Diary, "comment">;

export type NewDiary = Omit<Diary, "id">;
