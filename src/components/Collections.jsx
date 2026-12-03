import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize, Minus, Play } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { characters } from '../data/characters';
import { gallery, videos } from '../data/editorial';
import { mediaUrl } from '../data/media';
import { Photo, Player } from './Media';
import 'swiper/css';

export function Gallery({ onSelect }) {
  return <section id="galeria" className="gallery section-shell" aria-labelledby="gallery-title">
    <div className="section-heading" data-reveal>
      <p className="eyebrow"><Minus size={22} /> Galeria</p>
      <h2 id="gallery-title">O Divino está <em>de volta.</em></h2>
    </div>
    <div className="gallery-grid">
      {gallery.map((item, index) => <button className="gallery-item" key={item.title}
        aria-label={'Ampliar foto de ' + item.title} onClick={() => onSelect(index)}>
        <Photo photo={item.image} sizes="(max-width: 720px) 85vw, 45vw" />
        <span className="gallery-caption"><span><strong>{item.title}</strong><small>{item.actors}</small></span><Maximize size={19} /></span>
      </button>)}
    </div>
  </section>;
}

function VideoCard({ item, onPlay }) {
  const [enabled, setEnabled] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const card = ref.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.7) card.querySelector('video')?.pause();
    }, { threshold: 0.7 });
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  return <article ref={ref} className="video-card">
    <div className="video-frame">
      {enabled ? <Player src={item.src} poster={item.image?.src} label={item.title} onPlay={onPlay} /> : <>
        <Photo photo={item.image} sizes="(max-width: 720px) 58vw, 27vw" />
        {item.src
          ? <button className="icon-button video-play" onClick={() => setEnabled(true)} aria-label={'Carregar ' + item.title}><Play /></button>
          : item.url
            ? <a className="icon-button video-play" href={mediaUrl(item.url)} aria-label={'Abrir vídeo oficial: ' + item.title}><Play /></a>
            : <span className="video-pending">Vídeo a confirmar</span>}
      </>}
    </div>
    <h3>{item.title}</h3>
  </article>;
}

export function VideoCarousel() {
  const ref = useRef(null);
  const swiper = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const sync = (instance) => setEdges({ start: instance.isBeginning, end: instance.isEnd });

  function pauseOthers(event) {
    const current = event.currentTarget;
    ref.current.querySelectorAll('video').forEach((video) => { if (video !== current) video.pause(); });
  }

  return <section id="videos" className="videos section-shell" ref={ref} aria-labelledby="videos-title">
    <div className="section-heading heading-with-controls" data-reveal>
      <div><p className="eyebrow"><Minus size={22} /> Vídeos</p><h2 id="videos-title">Novidades direto <em>do Divino.</em></h2></div>
      <div className="carousel-controls">
        <button className="icon-button" aria-label="Vídeos anteriores" disabled={edges.start} onClick={() => swiper.current.slidePrev()}><ChevronLeft /></button>
        <button className="icon-button" aria-label="Próximos vídeos" disabled={edges.end} onClick={() => swiper.current.slideNext()}><ChevronRight /></button>
      </div>
    </div>
    <Swiper slidesPerView={1.6} spaceBetween={14} watchSlidesProgress
      breakpoints={{ 600: { slidesPerView: 2.6, spaceBetween: 18 }, 1000: { slidesPerView: 3.7, spaceBetween: 24 } }}
      onSwiper={(instance) => { swiper.current = instance; sync(instance); }} onResize={sync} onSlideChange={sync}>
      {videos.map((item) => <SwiperSlide key={item.title}><VideoCard item={item} onPlay={pauseOthers} /></SwiperSlide>)}
    </Swiper>
  </section>;
}

function Comparison({ character }) {
  const [position, setPosition] = useState(50);
  return <article className="comparison">
    <div className="comparison-stage" style={{ '--position': position + '%' }}>
      <Photo photo={character.current} className="comparison-now" label="Fotografia de 2027 a confirmar" sizes="(max-width: 720px) 100vw, 35vw" />
      <Photo photo={character.past} className="comparison-then" label="Fotografia de 2012 a confirmar" sizes="(max-width: 720px) 100vw, 35vw" />
      <span className="year then">2012</span><span className="year now">2027</span>
      <div className="comparison-divider" aria-hidden="true"><span><ChevronLeft size={15} /><ChevronRight size={15} /></span></div>
      <input type="range" min="0" max="100" value={position}
        aria-label={'Comparar ' + character.name + ' em 2012 e 2027'}
        aria-valuetext={position + '% de 2012'}
        onChange={(event) => setPosition(Number(event.target.value))} />
    </div>
    <div className="comparison-caption"><h3>{character.name}</h3><p>{character.actor}</p></div>
  </article>;
}

export function BeforeAfter() {
  return <section className="before-after section-shell" aria-labelledby="comparison-title">
    <div className="section-heading" data-reveal>
      <p className="eyebrow"><Minus size={22} /> 2012 / 2027</p>
      <h2 id="comparison-title">14 anos depois. <em>O que mudou?</em></h2>
      <p>Arraste o controle para comparar as duas épocas.</p>
    </div>
    <div className="comparison-grid">
      {['carminha', 'nina', 'jorginho', 'tufao', 'muricy', 'agatha'].map((id) => <Comparison key={id} character={characters[id]} />)}
    </div>
  </section>;
}
