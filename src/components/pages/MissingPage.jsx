import { useEffect } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { setDocumentTitle } from "../utils/setDocumentTitle";
export default function MissingPage() {
  useEffect(() => { setDocumentTitle("Sidan hittades inte"); }, []);
  return <main id="content" className="missing-page page-width">
    <div className="eyebrow">404</div><h1>Sidan hittades inte</h1>
    <p>Vi kunde inte hitta sidan du letade efter.</p>
    <Link className="button-primary" to="/">Gå tillbaka hem <FiArrowRight /></Link>
  </main>;
}
