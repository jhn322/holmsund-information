import { useEffect } from "react";
import { FiArrowUpRight, FiFileText } from "react-icons/fi";
import { PageTrail } from "../layouts/EditorialPage";
import { setDocumentTitle } from "../utils/setDocumentTitle";

const documents = [
  ["Karta över Holmsunds Förbundsområde", "https://www.umea.se/download/18.2bd9ced91726ea4d7b4e0/1591359485936/Karta%20%C3%B6ver%20f%C3%B6rbudsomr%C3%A5de,%20Holmsund.pdf"],
  ["Översiktsplan för Holmsund", "https://www.umea.se/download/18.1b050b4218a5de7f11e1969/1694097655160/%C3%96versiktsplan%20f%C3%B6r%20Holmsund%20och%20Obbola%20%E2%80%93%20samr%C3%A5d.pdf"],
  ["Holmsunds plankarta", "https://www.umea.se/download/18.670b9ed18a0718f46c1fe86/1692698499312/Plankarta%20F%C3%B6p%20Holmsund-Obbola%20%E2%80%93%20samr%C3%A5d.pdf"],
];
export default function MapPage() {
  useEffect(() => { setDocumentTitle("Kartor"); }, []);
  return <main id="content" className="utility-page page-width">
    <PageTrail title="Kartor" />
    <header className="utility-heading"><h1>Kartor</h1>
      <p>Här kan du se en vy över Holmsund genom att använda denna karta. Utforska kustorten, kartan erbjuder en praktisk översikt för att navigera och få en känsla för Holmsund.</p>
    </header>
    <div className="map-frame"><iframe title="Karta av Holmsund" loading="lazy" allowFullScreen src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d43502.27002035805!2d20.358895128173327!3d63.70981450424567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x467c51664f312b5f%3A0x4034506de8c8530!2sHolmsund%2C%20Sweden!5e0!3m2!1sen!2sse!4v1697549523948!5m2!1sen!2sse&hl=sv" /></div>
    <section className="utility-source"><h2>Kartor och dokument</h2><p>Källa: <a href="https://www.umea.se/">Umeå kommun</a></p>
      <div className="document-list">{documents.map(([label, url]) => <a key={url} href={url} target="_blank" rel="noreferrer"><FiFileText /> {label} <FiArrowUpRight /></a>)}</div>
    </section>
  </main>;
}
