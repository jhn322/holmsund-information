import { useEffect, useState } from "react";
import { FiCloud, FiCloudRain, FiCloudSnow, FiSun } from "react-icons/fi";
import { WeatherContext, useWeather } from "./weatherState";

export function WeatherProvider({ children }) {
  const [weather, setWeather] = useState({ data: null, status: "loading" });
  useEffect(() => {
    const controller = new AbortController();
    const key = import.meta.env.VITE_API_KEY;
    if (!key) {
      setWeather({ data: null, status: "error" });
      return () => controller.abort();
    }
    fetch(`https://api.weatherapi.com/v1/forecast.json?key=${key}&q=Holmsund&days=3`, { signal: controller.signal })
      .then((response) => { if (!response.ok) throw new Error("Weather unavailable"); return response.json(); })
      .then((data) => setWeather({ data, status: "ready" }))
      .catch((error) => { if (error.name !== "AbortError") setWeather({ data: null, status: "error" }); });
    return () => controller.abort();
  }, []);
  return <WeatherContext.Provider value={weather}>{children}</WeatherContext.Provider>;
}

export function ConditionIcon({ condition = "" }) {
  const text = condition.toLowerCase();
  const Icon = /snow|sleet|blizzard/.test(text) ? FiCloudSnow : /rain|drizzle|thunder/.test(text) ? FiCloudRain : /sun|clear/.test(text) ? FiSun : FiCloud;
  return <Icon aria-hidden="true" />;
}

export function CurrentWeatherIcon() {
  const { data } = useWeather();
  return <ConditionIcon condition={data?.current?.condition?.text} />;
}
