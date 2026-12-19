import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FiArrowRight, FiArrowUp, FiArrowUpRight, FiChevronDown, FiMenu, FiSearch, FiX, FiMapPin } from "react-icons/fi";
import { FaGithub, FaInstagram, FaFacebook, FaTiktok, FaXTwitter } from "react-icons/fa6";
import { categories, utilityPages } from "../data/PlaceCatalog";
import Cookies from "./Cookies";
import originalLogo from "../../assets/logo/navLogo.png";
import PageMotion from "./PageMotion";
import { CurrentWeatherIcon } from "./WeatherContext";

export function Brand() {
  return <Link className="brand" to="/" aria-label="Holmsund Information, hem">
    <img className="original-logo" src={originalLogo} alt="" />
  </Link>;
}

const socialLinks = [
  ["GitHub", "https://github.com/jhn322", FaGithub],
  ["Twitter/X", "https://x.com/search?q=%23holmsund&src=typeahead_click", FaXTwitter],
  ["Instagram", "https://www.instagram.com/explore/locations/240089071/holmsund-vasterbottens-lan-sweden/", FaInstagram],
  ["Facebook", "https://www.facebook.com/groups/415551751837063/?locale=sv_SE", FaFacebook],
  ["TikTok", "https://www.tiktok.com/discover/Holmsund", FaTiktok],
];

function SearchDialog({ dialogRef }) {
  const [query, setQuery] = useState("");
  const { pathname } = useLocation();
  useEffect(() => {
    dialogRef.current?.close();
    setQuery("");
  }, [pathname, dialogRef]);
  const entries = [...categories.flatMap((group) => [
    { title: group.title, path: group.path, category: "Kategori" },
    ...group.items.map((item) => ({ ...item, category: group.title })),
  ]), ...utilityPages.map((item) => ({ ...item, category: "Information" }))];
  const normalize = (value) => value.toLocaleLowerCase("sv").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const results = entries.filter((entry) => normalize(entry.title + " " + entry.category).includes(normalize(query.trim())));
  return <dialog ref={dialogRef} className="search-dialog" onClose={() => setQuery("")}
    onClick={(event) => { if (event.target === event.currentTarget) dialogRef.current.close(); }}>
    <div className="search-inner">
      <div className="dialog-heading"><h2>Sök i Holmsund</h2><button className="icon-button" onClick={() => dialogRef.current.close()} aria-label="Stäng sökning"><FiX /></button></div>
      <label className="search-field"><FiSearch /><input autoFocus aria-label="Sök efter en plats eller kategori" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Sök efter en plats eller kategori" /></label>
      <div className="search-results">
        {results.length ? results.map((entry) => <Link key={entry.path} to={entry.path} onClick={() => dialogRef.current.close()}>
          <span>{entry.title}<small>{entry.category}</small></span><FiArrowRight />
        </Link>) : <p>Inga träffar. Prova ett annat sökord.</p>}
      </div>
    </div>
  </dialog>;
}

function SiteNav() {
  const { pathname } = useLocation();
  const [openGroup, setOpenGroup] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef(null);
  const dialogRef = useRef(null);
  useEffect(() => { setOpenGroup(null); setMobileOpen(false); }, [pathname]);
  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const wide = window.matchMedia("(min-width: 851px)");
    const close = () => { if (wide.matches) setMobileOpen(false); };
    wide.addEventListener("change", close);
    return () => { document.body.style.overflow = previous; wide.removeEventListener("change", close); };
  }, [mobileOpen]);
  useEffect(() => {
    const outside = (event) => { if (!navRef.current?.contains(event.target)) setOpenGroup(null); };
    const escape = (event) => { if (event.key === "Escape") { setOpenGroup(null); setMobileOpen(false); } };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, []);
  const search = () => { setOpenGroup(null); setMobileOpen(false); dialogRef.current?.showModal(); };
  return <>
    <header className="site-header" ref={navRef}>
      <div className="nav-inner">
        <Brand />
        <nav className={`primary-nav ${mobileOpen ? "mobile-open" : ""}`} aria-label="Huvudnavigation">
          <NavLink to="/" end onClick={() => { setMobileOpen(false); setOpenGroup(null); }}>Hem</NavLink>
          {categories.map((group) => <div className="nav-group" key={group.path}>
            <div className={`nav-group-label ${pathname === group.path || group.items.some((item) => item.path === pathname) ? "current" : ""}`}>
              <button aria-expanded={openGroup === group.path}
                onClick={() => setOpenGroup(openGroup === group.path ? null : group.path)}>{group.title}<FiChevronDown /></button>
            </div>
            {openGroup === group.path && <div className="nav-dropdown">
              <Link className="dropdown-overview" to={group.path} onClick={() => { setOpenGroup(null); setMobileOpen(false); }}>Översikt · {group.title} <FiArrowRight /></Link>
              {group.items.map((item) => <Link key={item.path} to={item.path} onClick={() => { setOpenGroup(null); setMobileOpen(false); }}>{item.title}</Link>)}
            </div>}
          </div>)}
          <div className="nav-divider" />
          {utilityPages.map((page) => <NavLink key={page.path} to={page.path} onClick={() => { setMobileOpen(false); setOpenGroup(null); }}>{page.title}</NavLink>)}
        </nav>
        <div className="nav-actions">
          <button className="icon-button" onClick={search} aria-label="Sök"><FiSearch /></button>
          <button className="icon-button mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? "Stäng meny" : "Öppna meny"} aria-expanded={mobileOpen}>{mobileOpen ? <FiX /> : <FiMenu />}</button>
        </div>
      </div>
    </header>
    <SearchDialog dialogRef={dialogRef} />
  </>;
}

function SiteFooter() {
  const revealFooter = () => {
    const sheet = document.querySelector(".page-sheet");
    if (!sheet || sheet.getBoundingClientRect().bottom <= window.innerHeight) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: reduced ? "instant" : "smooth" });
  };
  return <footer className="site-footer" onFocusCapture={revealFooter}>
    <div className="footer-inner">
      <div className="footer-brand"><Brand />
        <h3>Din guide till Holmsund</h3>
        <p>Upptäck platser, aktiviteter och berättelser från kusten i Västerbotten. Här hittar du inspiration inför ditt besök.</p>
      </div>
      <div className="footer-column"><h3>Upptäck</h3>
        {categories.map((group) => <Link key={group.path} to={group.path}>{group.title}</Link>)}
      </div>
      <div className="footer-column"><h3>Praktiskt</h3>
        {utilityPages.map((page) => <Link key={page.path} to={page.path}>{page.title}</Link>)}
        <Link to="/om-oss">Om oss</Link><Link to="/cookiepolicy">Cookiepolicy</Link><Link to="/anvandarvillkor">Användarvillkor</Link>
      </div>
      <div className="footer-column"><h3>Platser att upptäcka</h3>
        {[categories[0].items[0], categories[1].items[3], categories[2].items[0]].map((place) =>
          <Link key={place.path} to={place.path}>{place.title}</Link>)}
      </div>
      <div className="footer-column"><h3>Följ Holmsund</h3>
        <div className="social-links">{socialLinks.map(([label, url, Icon]) => <a key={label} href={url} target="_blank" rel="noreferrer" aria-label={label}><Icon /></a>)}</div>
      </div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Holmsund Information</span>
      <button onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}>Till toppen <FiArrowUp /></button>
    </div>
  </footer>;
}

export default function SiteShell({ children }) {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [pathname]);
  return <><PageMotion /><a className="skip-link" href="#content">Hoppa till innehåll</a><SiteNav />
    <div className="page-sheet">{children}</div>
    <SiteFooter /><Cookies /></>;
}

export function UtilityLinks() {
  return <div className="utility-links">
    <Link to="/vader"><CurrentWeatherIcon /> Väder <FiArrowRight /></Link>
    <Link to="/kartor"><FiMapPin /> Kartor <FiArrowRight /></Link>
  </div>;
}

export function ExternalLink({ href, children }) {
  return <a href={href} target="_blank" rel="noreferrer">{children} <FiArrowUpRight aria-hidden="true" /></a>;
}
