import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiChevronLeft, FiChevronRight, FiCompass, FiImage, FiMapPin, FiPause, FiPlay, FiX } from "react-icons/fi";
import { LuMountain } from "react-icons/lu";
import { categories } from "../data/PlaceCatalog";
import { PlaceCard } from "../layouts/EditorialPage";
import { ExternalLink } from "../common/SiteShell";
import { CurrentWeatherIcon } from "../common/WeatherContext";
import headerSet from "../data/HeaderSet";
import { discoverData, insipiredData } from "../data/DiscoverSet";
import { activitySet } from "../data/ActivitySet";
import { gallerySet } from "../data/GallerySet";
import swimmingPhoto from "../../assets/activity/staticActivity.jpg";

const descriptions = Object.fromEntries([...discoverData, ...insipiredData, ...activitySet, ...gallerySet]
  .map((item) => [item.link, item.description || item.text]));
const featurePaths = { "/utforska": "/branteberget", "/galleri": "/osterfjarden" };
const categoryIcons = { "/utforska": FiCompass, "/aktiviteter": LuMountain, "/galleri": FiImage };
let categoryNavDismissed = false;

function shuffled(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function currentSeason() {
  const month = new Date().getMonth();
  return month >= 2 && month <= 4 ? "Vår" : month >= 5 && month <= 7 ? "Sommar" : month >= 8 && month <= 10 ? "Höst" : "Vinter";
}

export default function HomeExperience() {
  const heroRef = useRef(null);
  const pageRef = useRef(null);
  const [categoryNav, setCategoryNav] = useState({ visible: false, active: null });
  const [categoryNavOpen, setCategoryNavOpen] = useState(() => !categoryNavDismissed);
  const [slide, setSlide] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [tabVisible, setTabVisible] = useState(() => !document.hidden);
  const [picks] = useState(() => shuffled(categories.flatMap((group) =>
    group.items.map((item) => ({ ...item, label: group.title })))).slice(0, 3));
  const season = currentSeason();
  const photos = headerSet[season];

  useEffect(() => {
    if (!categoryNavOpen) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const height = window.innerHeight;
      const hero = heroRef.current?.getBoundingClientRect();
      const page = pageRef.current?.getBoundingClientRect();
      if (!hero || !page) return;
      const visible = hero.bottom < height - 75 && page.bottom > height - 65;
      let active = null;
      for (const group of categories) {
        const section = document.getElementById(`category-${group.path.slice(1)}`);
        if (section && section.getBoundingClientRect().top <= height * .42) active = group.path;
      }
      setCategoryNav((previous) => previous.visible === visible && previous.active === active ? previous : { visible, active });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [categoryNavOpen]);

  useEffect(() => {
    const updateVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => document.removeEventListener("visibilitychange", updateVisibility);
  }, []);
  useEffect(() => {
    if (!playing || !tabVisible || photos.length < 2) return;
    const timer = window.setTimeout(() => setSlide((current) => (current + 1) % photos.length), 5000);
    return () => window.clearTimeout(timer);
  }, [playing, tabVisible, slide, photos.length]);
  return <main id="content" className="home-page page-width" ref={pageRef}>
    <section className="home-hero" ref={heroRef}>
      <div className="hero-copy">
        <div className="hero-kicker"><FiMapPin /> Västerbotten, Sverige</div>
        <h1>Upptäck<br /><em>Holmsund</em></h1>
        <p>En lokal guide till platser, aktiviteter och upplevelser vid kusten.</p>
        <div className="hero-actions">
          <Link className="button-primary" to="/utforska">Utforska Holmsund <FiArrowRight /></Link>
        </div>
      </div>
      <figure className="hero-photo">
        {photos.map((photo, index) => <img key={photo} src={photo}
          className={index === slide ? "hero-slide active" : "hero-slide"}
          alt={index === slide ? season + " i Holmsund" : ""} aria-hidden={index !== slide}
          fetchPriority={index === 0 ? "high" : "auto"} />)}
        <figcaption><span className="caption-dot" /> {season} i Holmsund</figcaption>
        <div className="hero-controls">
          <button onClick={() => setPlaying(!playing)} aria-label={playing ? "Pausa bildspelet" : "Spela bildspelet"}>{playing ? <FiPause /> : <FiPlay />}</button>
          <button onClick={() => setSlide((slide + photos.length - 1) % photos.length)} aria-label="Föregående bild"><FiChevronLeft /></button>
          <span>{slide + 1} / {photos.length}</span>
          <button onClick={() => setSlide((slide + 1) % photos.length)} aria-label="Nästa bild"><FiChevronRight /></button>
        </div>
      </figure>
    </section>
    <div id="upptack" className="home-stories">
      {categories.map((group, index) => {
        const featured = group.items.find((item) => item.path === featurePaths[group.path]);
        const swimming = group.items.find((item) => item.path === "/storsjohallen");
        const others = group.items.filter((item) => item !== featured && item !== swimming);
        const items = [featured, swimming, ...others].filter(Boolean).slice(0, 3);
        return <section id={`category-${group.path.slice(1)}`} className={"home-section story-section story-" + index + (featured ? " story-feature" : "")} key={group.path}>
          <div className="section-heading" data-reveal>
            <div><h2>{group.title}</h2><p>{group.description}</p></div>
            <Link className="text-link" to={group.path}>Visa alla · {group.title} <FiArrowRight /></Link>
          </div>
          <div className="card-grid story-grid">{items.map((item) =>
            <PlaceCard key={item.path} item={{ ...item, description: descriptions[item.path], image: item === swimming ? swimmingPhoto : item.image }} reveal />)}</div>
        </section>;
      })}
    </div>
    <div className="home-dark-band">
      <section className="practical-panel" data-reveal>
        <div><div className="eyebrow">Inför besöket</div><h2>Praktisk information</h2></div>
        <div className="practical-links">
          <Link to="/vader"><CurrentWeatherIcon /><span>Väder i Holmsund</span><FiArrowRight /></Link>
          <Link to="/kartor"><FiMapPin /><span>Kartor</span><FiArrowRight /></Link>
        </div>
      </section>
      <section className="share-panel" data-reveal>
        <div><div className="eyebrow">#Holmsund</div><h2>Dela din story</h2></div>
        <ExternalLink href="https://www.instagram.com/explore/locations/240089071/holmsund-vasterbottens-lan-sweden/">Upptäck på Instagram</ExternalLink>
      </section>
    </div>
    <section className="home-section home-suggestions">
      <div className="section-heading" data-reveal><h2>Mer att upptäcka</h2></div>
      <div className="card-grid">{picks.map((pick) => <PlaceCard key={pick.path} item={pick} label={pick.label} reveal />)}</div>
    </section>
    {categoryNav.visible && categoryNavOpen && <div className="floating-categories">
      <button className="category-toggle" onClick={() => { categoryNavDismissed = true; setCategoryNavOpen(false); }}
        aria-label="Stäng kategorier" title="Stäng kategorier">
        <FiX aria-hidden="true" />
      </button>
      <nav aria-label="Hoppa till kategori">
        {categories.map((group) => {
          const Icon = categoryIcons[group.path];
          return <a key={group.path} href={`#category-${group.path.slice(1)}`}
            aria-label={group.title} title={group.title}
            aria-current={categoryNav.active === group.path ? "location" : undefined}>
            <Icon aria-hidden="true" />
          </a>;
        })}
      </nav>
    </div>}
  </main>;
}
