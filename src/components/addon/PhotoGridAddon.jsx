import { useState } from "react";
import { FiMaximize2 } from "react-icons/fi";
import PhotoViewer from "./PhotoViewer";

export default function PhotoGridAddon({ photos }) {
  const [index, setIndex] = useState(null);
  const images = photos.map((url) => ({ url }));
  return <section className="photo-section">
    <h3>Bildgalleri</h3>
    <div className="photo-grid">{photos.map((photo, i) => <button key={photo + i} onClick={() => setIndex(i)} aria-label={`Visa bild ${i + 1}`}>
      <img src={photo} alt="" loading="lazy" /><span><FiMaximize2 /></span>
    </button>)}</div>
    <PhotoViewer images={images} index={index} setIndex={setIndex} />
  </section>;
}
