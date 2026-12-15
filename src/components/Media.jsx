import { useState } from 'react';
import { ImageIcon, Play } from 'lucide-react';
import { mediaUrl, release } from '../data/media';

export function Photo({ photo, className = '', eager = false, sizes = '100vw', label = 'Fotografia a confirmar' }) {
  const [failedSource, setFailedSource] = useState(null);
  if (!photo || failedSource === photo.src) {
    return <div className={'media-placeholder ' + className}>
      <ImageIcon size={20} aria-hidden="true" /><span>{label}</span>
    </div>;
  }

  return <img
    className={className}
    src={mediaUrl(photo.src)}
    srcSet={photo.small && photo.widths ? `${mediaUrl(photo.small)} ${photo.widths[0]}w, ${mediaUrl(photo.src)} ${photo.widths[1]}w` : undefined}
    sizes={sizes}
    alt={photo.alt}
    loading={eager ? 'eager' : 'lazy'}
    fetchPriority={eager ? 'high' : undefined}
    decoding="async"
    style={{ objectPosition: photo.position, transformOrigin: photo.origin, scale: photo.zoom }}
    onError={() => setFailedSource(photo.src)}
  />;
}

export function Wordmark({ className = '' }) {
  const [failed, setFailed] = useState(false);
  return release.logo && !failed
    ? <img className={'wordmark ' + className} src={mediaUrl(release.logo)} alt="Avenida Brasil 2" onError={() => setFailed(true)} />
    : <span className={'wordmark ' + className}>Avenida Brasil <span>2</span></span>;
}

export function Player({ src, poster, label, ...events }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return <div className="player-status">
    <Play size={30} aria-hidden="true" />
    <p>{failed ? 'O vídeo não pôde ser carregado.' : 'Teaser oficial ainda indisponível.'}</p>
  </div>;
  return <video aria-label={label} src={mediaUrl(src)} poster={mediaUrl(poster)} controls playsInline preload="none"
    onError={() => setFailed(true)} {...events} />;
}
