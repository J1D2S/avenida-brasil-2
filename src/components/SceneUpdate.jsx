import { createPortal } from 'react-dom';
import { useRef, useState } from 'react';
import { BellRing, Play, X } from 'lucide-react';
import { Photo } from './Media';

export function SceneUpdate({ scene, onReopen }) {
  const interacted = useRef(false);
  const [dismissed, setDismissed] = useState(false);

  function dismiss() {
    interacted.current = true;
    setDismissed(true);
  }

  function reopen() {
    onReopen();
    setDismissed(false);
  }

  if (dismissed) return <button type="button" className="icon-button scene-reopen"
    title="Rever novidade" aria-label="Rever novidade" autoFocus={interacted.current} onClick={reopen}>
    <BellRing size={21} aria-hidden="true" />
  </button>;

  return createPortal(<aside className="scene-update" aria-labelledby="scene-update-title">
    <div className="scene-update-photo">
      <Photo photo={scene.photo} sizes="224px" />
    </div>
    <div className="scene-update-copy">
      <button type="button" className="icon-button" aria-label="Fechar aviso da novela" autoFocus={interacted.current} onClick={dismiss}>
        <X size={20} />
      </button>
      <time dateTime={scene.date}>
        {new Date(scene.date).toLocaleDateString('pt-BR', { timeZone: 'UTC' })}
      </time>
      <p className="eyebrow">{scene.label || 'Fofoca'}</p>
      <h2 id="scene-update-title">{scene.title}</h2>
      <a href={scene.url} target="_blank" rel="noopener noreferrer">
        <Play size={15} fill="currentColor" aria-hidden="true" /> Assistir à cena no Globoplay
      </a>
    </div>
  </aside>, document.body);
}
