import { discoverAddonSet1, discoverAddonSet2, discoverAddonSet3, discoverAddonSet4, discoverAddonSet5, discoverAddonSet6 } from "../data/DiscoverAddonSet";
import { activitySlides1, activitySlides2, activitySlides3, activitySlides4, activitySlides5, activitySlides6 } from "../data/ActivityAddonSet";
import { galleryAddonSet1, galleryAddonSet2, galleryAddonSet3, galleryAddonSet4, galleryAddonSet5, galleryAddonSet6 } from "../data/GalleryAddonSet";

const notes = [
  ...[discoverAddonSet1, discoverAddonSet2, discoverAddonSet3, discoverAddonSet4, discoverAddonSet5, discoverAddonSet6].flat(),
  ...[activitySlides1, activitySlides2, activitySlides3, activitySlides4, activitySlides5, activitySlides6].flat(),
  ...[galleryAddonSet1, galleryAddonSet2, galleryAddonSet3, galleryAddonSet4, galleryAddonSet5, galleryAddonSet6].flat(),
];

export default function PlaceNotes({ path }) {
  const entries = notes.filter((item) => item.link === path);
  if (!entries.length) return null;
  return <section className="place-notes" data-reveal>
    <div className="notes-heading"><div className="eyebrow">Bildberättelse</div><h2>Fler bilder och berättelser</h2></div>
    <div className="notes-grid">{entries.map((item, index) => <figure key={index}>
      <img src={item.image || item.src || item.url} alt="" loading="lazy" />
      <figcaption><span className="note-number">{String(index + 1).padStart(2, "0")}</span>{item.text || item.description}</figcaption>
    </figure>)}</div>
  </section>;
}
