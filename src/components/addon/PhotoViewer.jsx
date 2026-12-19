import { useEffect, useRef } from "react";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";

export default function PhotoViewer({ images, index, setIndex }) {
  const ref = useRef(null);
  const open = index !== null;
  const move = (step) => setIndex((current) => (current + step + images.length) % images.length);
  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);
  return <dialog ref={ref} className="photo-dialog" onClose={() => setIndex(null)}
    onClick={(event) => { if (event.target === event.currentTarget) setIndex(null); }}
    onKeyDown={(event) => {
      if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
      if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
    }}>
    {open && <div className="photo-dialog-inner">
      <button className="viewer-close icon-button" onClick={() => setIndex(null)} aria-label="Stäng bild"><FiX /></button>
      <img src={images[index].url} alt={images[index].text || `Bild ${index + 1}`} />
      <div className="viewer-controls">
        <button className="icon-button" onClick={() => move(-1)} aria-label="Föregående bild"><FiChevronLeft /></button>
        <span>{index + 1} av {images.length}</span>
        <button className="icon-button" onClick={() => move(1)} aria-label="Nästa bild"><FiChevronRight /></button>
      </div>
      {images[index].text && <p>{images[index].text}</p>}
    </div>}
  </dialog>;
}
