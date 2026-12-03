import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { release } from '../data/media';
import { Photo, Player } from './Media';
import { gallery } from '../data/editorial';

function Dialog({ children, onClose, className = '', label, onKeyDown }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    const focused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      focused?.focus({ preventScroll: true });
    };
  }, []);

  return <dialog ref={ref} className={'dialog ' + className} aria-label={label} onKeyDown={onKeyDown}
    onCancel={(event) => { event.preventDefault(); onClose(); }}
    onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <div className="dialog-body">
      <button type="button" autoFocus className="icon-button dialog-close" aria-label="Fechar" onClick={onClose}><X /></button>
      {children}
    </div>
  </dialog>;
}

export function TeaserModal({ onClose }) {
  return <Dialog label="Teaser oficial" onClose={onClose}>
    <Player src={release.teaser} label="Teaser oficial de Avenida Brasil 2" />
  </Dialog>;
}

export function Lightbox({ index, onChange, onClose }) {
  const item = gallery[index];
  const shift = (step) => onChange((index + step + gallery.length) % gallery.length);
  return <Dialog label="Galeria ampliada" onClose={onClose} className="lightbox" onKeyDown={(event) => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        shift(event.key === 'ArrowLeft' ? -1 : 1);
      }
    }}>
    <div className="lightbox-layout">
      <button className="icon-button light-prev" aria-label="Foto anterior" onClick={() => shift(-1)}><ChevronLeft /></button>
      <figure>
        <Photo key={item.image.src} photo={item.image} eager sizes="(max-width: 720px) 95vw, 800px" />
        <figcaption aria-live="polite"><strong>{item.title}</strong> <span>{item.actors}</span><small>{index + 1} / {gallery.length}</small></figcaption>
      </figure>
      <button className="icon-button light-next" aria-label="Próxima foto" onClick={() => shift(1)}><ChevronRight /></button>
    </div>
  </Dialog>;
}
