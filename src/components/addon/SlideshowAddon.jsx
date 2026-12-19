import { useState } from "react";
import { FiChevronLeft, FiChevronRight, FiMaximize2 } from "react-icons/fi";
import PhotoViewer from "./PhotoViewer";

export default function SlideshowAddon({ images }) {
  const [slide, setSlide] = useState(0);
  const [index, setIndex] = useState(null);
  if (!images?.length) return null;
  const move = (step) => setSlide((current) => (current + step + images.length) % images.length);
  return <section className="slideshow">
    <h3>Bilder</h3>
    <button className="slide-image" onClick={() => setIndex(slide)} aria-label="Visa bilden i större format">
      <img src={images[slide].url} alt={images[slide].text || ""} loading="lazy" /><span><FiMaximize2 /></span>
    </button>
    <div className="slide-caption"><p>{images[slide].text}</p>
      <div className="viewer-controls"><button className="icon-button" onClick={() => move(-1)} aria-label="Föregående bild"><FiChevronLeft /></button>
        <span>{slide + 1} av {images.length}</span><button className="icon-button" onClick={() => move(1)} aria-label="Nästa bild"><FiChevronRight /></button></div>
    </div>
    <PhotoViewer images={images} index={index} setIndex={setIndex} />
  </section>;
}
