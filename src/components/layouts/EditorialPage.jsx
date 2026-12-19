import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiArrowRight, FiChevronRight, FiClock } from "react-icons/fi";
import { categories, findPlace } from "../data/PlaceCatalog";
import discoverCover from "../../assets/header/header1.jpg";
import activityCover from "../../assets/header/header5.jpg";
import galleryCover from "../../assets/header/header9.jpg";

const PlaceNotes = lazy(() => import("./PlaceNotes"));

export function PageTrail({ category, title }) {
  return <nav className="page-trail" aria-label="Brödsmulor">
    <Link to="/">Hem</Link><FiChevronRight aria-hidden="true" />
    {category && <><Link to={category.path}>{category.title}</Link><FiChevronRight aria-hidden="true" /></>}
    <span aria-current="page">{title}</span>
  </nav>;
}

function useReadingProgress(ref, pathname) {
  const [reading, setReading] = useState({ minutes: 1, progress: 0 });
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let frame = 0;
    let words = 0;
    const measure = () => {
      words = element.innerText.trim().split(/\s+/).filter(Boolean).length;
    };
    const update = () => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      const start = rect.top + window.scrollY - 90;
      const end = rect.bottom + window.scrollY - window.innerHeight;
      const progress = Math.round(Math.max(0, Math.min(1, (window.scrollY - start) / Math.max(1, end - start))) * 100) / 100;
      const minutes = Math.max(1, Math.ceil(words / 200));
      setReading((previous) => previous.progress === progress && previous.minutes === minutes ? previous : { minutes, progress });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = new ResizeObserver(() => { measure(); schedule(); });
    observer.observe(element);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    measure();
    update();
    return () => { observer.disconnect(); cancelAnimationFrame(frame); window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); };
  }, [ref, pathname]);
  return reading;
}

export default function EditorialPage({ title, image, children, reading = true }) {
  const { pathname } = useLocation();
  const place = findPlace(pathname);
  const bodyRef = useRef(null);
  const { minutes, progress } = useReadingProgress(bodyRef, pathname);
  const category = place?.category;
  const [suggestions, setSuggestions] = useState([]);
  useEffect(() => {
    if (!category) return;
    const candidates = category.items.filter((item) => item.path !== pathname);
    for (let i = candidates.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
    }
    setSuggestions(candidates.slice(0, 3));
  }, [category, pathname]);
  return <main id="content" className="editorial-page page-width">
    {reading && <div className="reading-progress" aria-hidden="true"><span style={{ transform: `scaleX(${progress})` }} /></div>}
    <PageTrail category={category} title={title} />
    <header className="article-heading">
      <h1>{title}</h1>
      {reading && <div className="reading-time"><FiClock /> {minutes} min läsning</div>}
    </header>
    {image && <div className="article-cover"><img src={image} alt="" /></div>}
    <div ref={bodyRef} className="article-body">{children}</div>
    {place && <Suspense fallback={null}><PlaceNotes path={pathname} /></Suspense>}
    {category && <section className="related-section" data-reveal>
      <div className="section-heading"><h2>Mer att upptäcka</h2><Link to={category.path}>Visa alla <FiArrowRight /></Link></div>
      <div className="card-grid">{suggestions.map((item) => <PlaceCard key={item.path} item={item} />)}</div>
    </section>}
  </main>;
}

export function PlaceCard({ item, label, reveal = false }) {
  return <Link className="place-card" to={item.path} data-reveal={reveal ? "" : undefined}>
    <div className="card-image"><img src={item.image} alt="" loading="lazy" /></div>
    <div className="card-content">{label && <span className="eyebrow">{label}</span>}
      <div className="card-title"><h3>{item.title}</h3><span className="card-arrow"><FiArrowRight /></span></div>
      {item.description && <p>{item.description}</p>}
    </div>
  </Link>;
}

export function CategoryPage({ path }) {
  const group = categories.find((entry) => entry.path === path);
  const cover = { "/utforska": discoverCover, "/aktiviteter": activityCover, "/galleri": galleryCover }[path];
  return <main id="content" className="category-page page-width">
    <PageTrail title={group.title} />
    <header className="category-hero">
      <img src={cover || group.image} alt="" />
      <div><h1>{group.title}</h1></div>
    </header>
    <div className="category-intro" data-reveal><p>{group.intro}</p></div>
    <div className="card-grid category-list">{group.items.map((item) => <PlaceCard key={item.path} item={item} />)}</div>
    <section className="category-more" data-reveal><h2>Fortsätt utforska</h2>
      <div className="category-previews">{categories.filter((entry) => entry.path !== path).map((entry) =>
        <div className="category-preview" key={entry.path}>
          <div className="preview-heading"><div><h3>{entry.title}</h3><p>{entry.description}</p></div>
            <Link className="text-link" to={entry.path}>Se alla <FiArrowRight /></Link></div>
          <div className="preview-grid">{entry.items.slice(0, 2).map((item) => <PlaceCard key={item.path} item={item} />)}</div>
        </div>)}</div>
    </section>
  </main>;
}
