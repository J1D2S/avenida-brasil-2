import { useLayoutEffect, useRef, useState } from 'react';
import { Play, Volume2, VolumeX, X } from 'lucide-react';
import { release } from '../data/media';
import { Player } from './Media';

function Dialog({ children, onClose, label, className = '' }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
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

  return <dialog ref={ref} className={'dialog ' + className} aria-label={label}
    onCancel={(event) => { event.preventDefault(); onClose?.(); }}
    onClick={(event) => { if (event.target === event.currentTarget) onClose?.(); }}>
    <div className="dialog-body">
      {onClose && <button type="button" autoFocus className="icon-button dialog-close" aria-label="Fechar" onClick={onClose}><X /></button>}
      {children}
    </div>
  </dialog>;
}

export function TeaserModal({ onClose }) {
  return <Dialog label="Teaser oficial" onClose={onClose}>
    <Player src={release.teaser} label="Teaser oficial de Avenida Brasil 2" />
  </Dialog>;
}

export function AudioWelcome({ onStart }) {
  const [enabled, setEnabled] = useState(true);
  const Icon = enabled ? Volume2 : VolumeX;

  return <Dialog className="audio-welcome" label="Aviso de áudio">
    <h2>Esta página contém <em>áudio</em></h2>
    <button type="button" className="audio-option" aria-label="Som de fundo" aria-pressed={enabled}
      title={enabled ? 'Desativar som' : 'Ativar som'} onClick={() => setEnabled(!enabled)}>
      <Icon size={28} aria-hidden="true" />
      {enabled ? 'Som ativo' : 'Som desativado'}
    </button>
    <button type="button" className="button" onClick={() => onStart(enabled)}>
      <Play size={16} fill="currentColor" aria-hidden="true" /> Iniciar Navegação
    </button>
  </Dialog>;
}
