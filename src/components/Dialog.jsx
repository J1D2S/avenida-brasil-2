import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { release } from '../data/media';
import { Player } from './Media';

function Dialog({ children, onClose, label }) {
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

  return <dialog ref={ref} className="dialog" aria-label={label}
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
