import { createContext, useContext } from "react";

export const WeatherContext = createContext({ data: null, status: "loading" });
export function useWeather() { return useContext(WeatherContext); }
