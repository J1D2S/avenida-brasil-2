import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Menu, Play, Volume2, VolumeX, X } from 'lucide-react';
import { mediaUrl, photos, release } from '../data/media';
import { Photo, Wordmark } from './Media';

const links = [
  ['trama', 'A trama'], ['personagens', 'Personagens'], ['curiosidades', 'Curiosidades'],
];

function SoundToggle() {
  const audio = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  async function toggleSound() {
    const track = audio.current;
    if (!track.paused) return track.pause();
    setFailed(false);
    try {
      await track.play();
    } catch (error) {
      if (error.name !== 'AbortError') setFailed(true);
    }
  }

  return <div className="sound-control">
    <audio ref={audio} src={mediaUrl('audio/danza-kuduro.mp3')} preload="none" loop
      onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} />
    <button type="button" className="icon-button" aria-label="Som de fundo" aria-pressed={playing}
      title={playing ? 'Desativar som' : 'Ativar som'} onClick={toggleSound}>
      {playing ? <Volume2 size={20} /> : <VolumeX size={20} />}
    </button>
    {failed && <span role="status">Áudio indisponível</span>}
  </div>;
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 30);
    const close = (event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('keydown', close);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('keydown', close);
    };
  }, [open]);

  return <header className={['site-header', (scrolled || open) && 'solid'].filter(Boolean).join(' ')}>
    <div className="header-inner">
      <a href="#inicio" aria-label="Avenida Brasil 2, início" onClick={() => setOpen(false)}><Wordmark /></a>
      <SoundToggle />
      <button ref={toggle} className="icon-button menu-toggle" type="button" aria-controls="site-navigation"
        aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <nav id="site-navigation" className={open ? 'open' : ''} aria-label="Navegação principal">
        {links.map(([id, label]) => <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="header-cta" href="#estreia" onClick={() => setOpen(false)}>Assista <ArrowUpRight size={15} /></a>
      </nav>
    </div>
  </header>;
}

export function Hero({ onTeaser }) {
  return <section className="hero" id="inicio" aria-labelledby="hero-title">
    <div className="hero-art">
      <Photo photo={photos.mansao} className="hero-house" eager />
      <Photo photo={photos.elenco} className="hero-cast" eager sizes="(max-width: 720px) 155vw, 100vw" />
    </div>
    <div className="hero-shade" />
    <div className="hero-content">
      <p className="eyebrow hero-motion"><span /> De volta ao Divino <span /></p>
      <h1 id="hero-title" className="hero-motion"><Wordmark /></h1>
      <p className="hero-line hero-motion">O passado nunca vai embora.<br />Só espera a hora certa de voltar.</p>
      <button className="button hero-motion" type="button" onClick={onTeaser}><Play size={17} fill="currentColor" /> Clique aqui para começar</button>
    </div>
    <a className="scroll-cue" href="#trama" aria-label="Rolar para a trama"><ArrowDown size={21} /></a>
  </section>;
}

export function PremiereCTA() {
  return <section id="estreia" className="premiere" aria-labelledby="premiere-title">
    <Photo photo={photos.palco} className="premiere-photo" />
    <div className="party-lights" aria-hidden="true" />
    <div className="premiere-content" data-reveal>
      <Wordmark />
      <h2 id="premiere-title">O Divino está esperando por você.</h2>
      <Photo photo={photos.pista} className="party-highlight" />
      <div className="premiere-details">
        <p className="premiere-date">
          {release.confirmed ? 'Estreia em ' : 'Previsão de estreia em '}
          <time dateTime={release.startsAt || undefined}>{release.month} · {release.time}</time>
        </p>
        {release.globoplay
          ? <a className="button" href={release.globoplay}>Assista no Globoplay <ArrowUpRight size={15} /></a>
          : <><button className="button" disabled>Assista no Globoplay <ArrowUpRight size={15} /></button><small>Link oficial a confirmar</small></>}
      </div>
    </div>
  </section>;
}
