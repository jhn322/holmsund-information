import { useEffect } from "react";
import { FiWind, FiDroplet, FiArrowUpRight } from "react-icons/fi";
import { PageTrail } from "../layouts/EditorialPage";
import { setDocumentTitle } from "../utils/setDocumentTitle";
import { ConditionIcon } from "../common/WeatherContext";
import { useWeather } from "../common/weatherState";

function SkyArtwork({ condition = "partly cloudy", id }) {
  const text = condition.toLowerCase();
  const snow = /snow|sleet|blizzard/.test(text);
  const rain = /rain|drizzle|thunder/.test(text) && !snow;
  const clear = /sunny|clear/.test(text);
  const sun = clear || /partly|few clouds/.test(text);
  return <svg className="sky-art" viewBox="0 0 360 200" aria-hidden="true">
    <defs><linearGradient id={`sun-wash-${id}`} x2="0" y2="1"><stop stopColor="#f4da91"/><stop offset="1" stopColor="#dba75e"/></linearGradient></defs>
    {sun && <circle cx="224" cy="76" r="44" fill={`url(#sun-wash-${id})`} />}
    {!clear && <path d="M75 143c0-15 13-27 29-27 5-23 23-38 46-38 22 0 41 13 49 32 6-4 14-6 22-6 20 0 36 15 38 34h17c10 0 18 7 18 16H75Z" fill="#e1eadc" />}
    {rain && <path d="m125 157-8 13m41-13-8 13m41-13-8 13m41-13-8 13" stroke="#8db8c1" strokeWidth="5" strokeLinecap="round" />}
    {snow && [120, 157, 194, 231].map((x) => <circle key={x} cx={x} cy="166" r="4" fill="#f3f5ed" />)}
    <path d="M45 169c64-13 104 13 167 0s93-4 123 0M58 183c60-11 110 10 169 0s85-5 112 0" fill="none" stroke="#b2c8b3" strokeWidth="2" />
  </svg>;
}

export default function WeatherPage() {
  const { data, status } = useWeather();
  useEffect(() => {
    setDocumentTitle("Väder");
  }, []);
  const translateCondition = (condition) => {
    const lowerCaseCondition = condition.toLowerCase();

    // Translated weather conditions
    const conditionMappings = {
      sunny: "Soligt",
      "partly cloudy": "Delvis molnigt",
      cloudy: "Molnigt",
      overcast: "Mulet",
      mist: "Dimma",
      "patchy rain possible": "Lätt regn möjligt",
      "light rain": "Lätt regn",
      "heavy rain": "Kraftigt regn",
      "moderate rain": "Måttligt regn",
      "light snow": "Lätt snö",
      "heavy snow": "Kraftig snö",
      "moderate snow": "Måttlig snö",
      "thundery outbreaks possible": "Åskskurar möjligt",
      fog: "Dimma",
      clear: "Klart",
      "patchy light rain": "Fläckvis lätt regn",
      "patchy rain nearby": "Fläckvis regn i närheten",
      blizzard: "Snöstorm",
      "light freezing rain": "Lätt snöstorm",
      "freezing rain": "Snöstorm",
      "heavy freezing rain": "Kraftigt snöstorm",
      "light sleet": "Lätt snöblandat regn",
      "moderate or heavy sleet": "Snöblandat regn",
      "heavy sleet": "Kraftigt snöblandat regn",
      "possible small hail": "Möjligt liten hagel",
      "possible hail": "Möjligt hagel",
      "possible heavy hail": "Möjligt kraftigt hagel",
      "light drizzle": "Lätt duggregn",
      "moderate drizzle": "Måttligt duggregn",
      "dense drizzle": "Större duggregn",
      "light freezing drizzle": "Lätt snöstorm",
      "dense freezing drizzle": "Större snöstorm",
      "shallow freezing drizzle": "Lätt snöstorm",
      "slight freezing drizzle": "Lätt snöstorm",
      "moderate or heavy freezing drizzle": "Snöstorm",
      "heavy freezing drizzle": "Kraftigt snöstorm",
      "light rain shower": "Lätt regnskura",
      shower: "Regnskura",
      "heavy rain shower": "Kraftigt regnskura",
      "ragged shower": "Regnskura",
      "shower rain": "Regnskura",
      sleet: "Snöblandat regn",
      "shower sleet": "Snöblandat regn",
      snow: "Snö",
      "snow flurry": "Snöbyar",
      "light snow shower": "Lätt snöstorm",
      "blowing snow": "Snöstorm",
      "snow shower": "Snöstorm",
      thunderstorm: "Åskskura",
      "thunderstorm with light rain": "Åskskura med lätt regn",
      "thunderstorm with rain": "Åskskura med regn",
      "thunderstorm with heavy rain": "Åskskura med kraftigt regn",
    };

    for (const key in conditionMappings) {
      if (lowerCaseCondition.includes(key)) {
        return conditionMappings[key];
      }
    }

    return condition;
  };


  return <main id="content" className="utility-page page-width">
    <PageTrail title="Väder" />
    <header className="weather-hero"><div className="utility-heading"><div className="eyebrow">Praktisk information</div><h1>Väder i Holmsund</h1>
      <p>Här kan du få den senaste väderinformationen för Holmsund, både för idag och de kommande tre dagarna. Håll dig uppdaterad med aktuella prognoser för att planera dina aktiviteter på bästa sätt.</p>
    </div><SkyArtwork condition={data?.current.condition.text} id="header" /></header>
    {status === "loading" && <p role="status">Hämtar väderprognosen…</p>}
    {status === "error" && <div className="notice" role="status">Väderprognosen kunde inte hämtas just nu. Du kan se aktuell prognos hos SMHI nedan.</div>}
    {data && <section className="weather-layout">
      <div className="weather-current"><div className="eyebrow"><ConditionIcon condition={data.current.condition.text} /> Nuvarande väder</div>
        <SkyArtwork condition={data.current.condition.text} id="current" />
        <div className="temperature">{data.current.temp_c}°</div>
        <p>{translateCondition(data.current.condition.text)}</p>
        <div className="weather-stats"><span><FiWind /> {data.current.wind_kph} km/h</span><span><FiDroplet /> {data.current.humidity}%</span></div>
      </div>
      <div className="forecast-list"><h2>Tre dagars prognos</h2>
        {data.forecast.forecastday.map((day) => <div className="forecast-row" key={day.date}>
          <div><strong>{new Date(day.date + "T12:00:00").toLocaleDateString("sv-SE", { weekday: "long" })}</strong><small>{day.date}</small></div>
          <span className="forecast-condition"><ConditionIcon condition={day.day.condition.text} />{translateCondition(day.day.condition.text)}</span><strong>{day.day.mintemp_c}° / {day.day.maxtemp_c}°</strong>
        </div>)}
      </div>
    </section>}
    <section className="utility-source"><h2>Mer väderinformation</h2><p>SMHI erbjuder detaljerade prognoser och varningar för att planera aktiviteter utomhus.</p>
      <a className="text-link" href="https://www.smhi.se/vader/prognoser/ortsprognoser/q/Holmsund/Ume%C3%A5/605676" target="_blank" rel="noreferrer">Prognos hos SMHI <FiArrowUpRight /></a>
    </section>
  </main>;
}
