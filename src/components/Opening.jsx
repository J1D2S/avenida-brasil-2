import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Menu, Play, X } from 'lucide-react';
import { photos, release } from '../data/media';
import { Photo, Wordmark } from './Media';
import { PremiereCountdown } from './PremiereCountdown';

const links = [
  ['trama', 'A trama'], ['personagens', 'Personagens'], ['galeria', 'Galeria'], ['videos', 'Vídeos'],
];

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
    <div className="hero-portraits">
      {[photos.nina, photos.carminha, photos.jorginho].map((photo) => (
        <div className="hero-panel" key={photo.src}><Photo photo={photo} eager sizes="(max-width: 600px) 40vw, 34vw" /></div>
      ))}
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
    <Photo photo={photos.jorginho} className="premiere-photo" />
    <div className="premiere-content" data-reveal>
      <Wordmark />
      <h2 id="premiere-title">O Divino está esperando por você.</h2>
      <PremiereCountdown startsAt={release.startsAt} />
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
