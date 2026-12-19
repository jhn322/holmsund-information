import { useState } from "react";
import { Link } from "react-router-dom";
export default function Cookies() {
  const [visible, setVisible] = useState(() => !localStorage.getItem("acceptedCookies"));
  const choose = (choice) => { localStorage.setItem("acceptedCookies", choice); setVisible(false); };
  if (!visible) return null;
  return <aside className="cookie-notice" aria-label="Cookieinformation">
    <p>Vi använder cookies för att förbättra din upplevelse. Läs mer i vår <Link to="/cookiepolicy">cookiepolicy</Link>.</p>
    <div><button className="button-secondary" onClick={() => choose("declined")}>Avvisa</button><button className="button-primary" onClick={() => choose("true")}>Jag samtycker</button></div>
  </aside>;
}
