import { useLayoutEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Minus, Play, Plus } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { characters } from '../data/characters';
import { curiosities } from '../data/editorial';
import { Photo, Player } from './Media';
import 'swiper/css';

export function StoryCarousel({ threads }) {
  const swiper = useRef(null);
  const [current, setCurrent] = useState(0);

  function navigate(event) {
    if (event.key === 'ArrowLeft') swiper.current.slidePrev();
    if (event.key === 'ArrowRight') swiper.current.slideNext();
  }

  return <section id="historias" className="story-carousel" aria-label="Histórias da trama"
    aria-roledescription="carrossel" onKeyDown={navigate} data-reveal>
    <Swiper rewind spaceBetween={32} onSwiper={(instance) => { swiper.current = instance; }}
      onSlideChange={(instance) => setCurrent(instance.activeIndex)}>
      {threads.map(({ title, text, image }, index) => (
        <SwiperSlide key={title} aria-hidden={current !== index}>
          <article className="story-thread">
            <Photo photo={image} sizes="(max-width: 720px) 90vw, 420px" />
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </article>
        </SwiperSlide>
      ))}
    </Swiper>
    <div className="carousel-controls">
      <button className="icon-button" aria-label="História anterior" onClick={() => swiper.current.slidePrev()}><ChevronLeft /></button>
      <span aria-live="polite" aria-atomic="true">
        {current + 1} / {threads.length}
        <span className="story-announcement"> — {threads[current].title}</span>
      </span>
      <button className="icon-button" aria-label="Próxima história" onClick={() => swiper.current.slideNext()}><ChevronRight /></button>
    </div>
  </section>;
}

function PhotoGallery({ title, image, gallery, expanded, toggle }) {
  const [current, setCurrent] = useState(0);
  const start = useRef(null);
  const move = (step) => setCurrent((i) => (i + step + gallery.length) % gallery.length);
  const Icon = expanded ? Minus : Plus;

  return <article className={expanded ? 'curiosity scene-gallery swiper-no-swiping' : 'curiosity'}
    onKeyDown={(event) => {
      if (!expanded || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }}>
    <button type="button" className="curiosity-toggle" aria-expanded={expanded}
      aria-label={(expanded ? 'Recolher ' : 'Expandir ') + title + ', ' + gallery.length + ' fotos'}
      onClick={() => { setCurrent(0); toggle(); }}
      onTouchStart={(event) => { start.current = event.touches[0]; }}
      onTouchEnd={(event) => {
        if (!expanded || !start.current) return;
        const end = event.changedTouches[0];
        const dx = end.clientX - start.current.clientX;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(end.clientY - start.current.clientY)) {
          move(dx < 0 ? 1 : -1);
        }
      }}>
      <span className="scene-frame">
        <Photo photo={expanded ? gallery[current] : image} />
        {expanded && <span className="scene-caption">{gallery[current].caption}</span>}
      </span>
      <span className="curiosity-label">{title}<Icon aria-hidden="true" /></span>
    </button>
    {expanded && <div className="carousel-controls">
      <button className="icon-button" aria-label="Foto anterior" onClick={() => move(-1)}><ChevronLeft /></button>
      <span aria-live="polite" aria-atomic="true">
        {current + 1} / {gallery.length}
        <span className="story-announcement"> — {gallery[current].alt}</span>
      </span>
      <button className="icon-button" aria-label="Próxima foto" onClick={() => move(1)}><ChevronRight /></button>
    </div>}
  </article>;
}

export function Curiosities() {
  const swiper = useRef(null);
  const [open, setOpen] = useState(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const sync = (instance) => setEdges({ start: instance.isBeginning, end: instance.isEnd });

  useLayoutEffect(() => {
    const instance = swiper.current;
    if (!instance || instance.destroyed) return;
    const target = open ?? instance.activeIndex;
    instance.update();
    instance.slideTo(target, 0);
    sync(instance);
  }, [open]);

  return <section id="curiosidades" className="curiosities section-shell" aria-labelledby="curiosities-title"
    onKeyDown={(event) => {
      if (event.key === 'Escape' && open !== null) {
        swiper.current.slides[open].querySelector('button').focus();
        setOpen(null);
      }
    }}>
    <div className="section-heading heading-with-controls" data-reveal>
      <h2 id="curiosities-title">Curiosidades</h2>
      <div className="carousel-controls">
        <button className="icon-button" aria-label="Curiosidade anterior" disabled={edges.start} onClick={() => swiper.current.slidePrev()}><ChevronLeft /></button>
        <button className="icon-button" aria-label="Próxima curiosidade" disabled={edges.end} onClick={() => swiper.current.slideNext()}><ChevronRight /></button>
      </div>
    </div>
    <Swiper slidesPerView="auto" spaceBetween={18} onSwiper={(instance) => { swiper.current = instance; sync(instance); }}
      onResize={sync} onSlideChange={sync} onTransitionStart={(instance) => instance.el.querySelector('video')?.pause()}>
      {curiosities.map(({ title, image, text, video, gallery }, index) => {
        const expanded = open === index;
        const toggle = () => setOpen(expanded ? null : index);
        const Icon = expanded ? Minus : video ? Play : Plus;
        return <SwiperSlide key={title} className={expanded ? 'expanded' : ''}>
          {gallery ? <PhotoGallery title={title} image={image} gallery={gallery} expanded={expanded} toggle={toggle} />
          : <article className="curiosity">
            <button type="button" className="curiosity-toggle" aria-expanded={expanded}
              aria-label={(expanded ? 'Recolher ' : 'Expandir ') + title}
              onClick={toggle}>
              {!(expanded && video) && <Photo photo={image} sizes={expanded ? '80vw' : '(max-width: 720px) 68vw, 27vw'} />}
              <span className="curiosity-label">{title}<Icon aria-hidden="true" /></span>
              {expanded && text && !video && <span className="curiosity-text">{text}</span>}
            </button>
            {expanded && video && <Player src={video} label={title} poster={image.src} autoPlay />}
          </article>}
        </SwiperSlide>;
      })}
    </Swiper>
  </section>;
}

function Comparison({ character }) {
  const [position, setPosition] = useState(50);
  return <article className="comparison">
    <div className="comparison-stage" style={{ '--position': position + '%' }}>
      <Photo photo={character.current} className="comparison-now" label="Fotografia de 2027 a confirmar" sizes="(max-width: 720px) 100vw, 35vw" />
      <div className="comparison-then">
        <Photo photo={character.past} label="Fotografia de 2012 a confirmar" sizes="(max-width: 720px) 100vw, 35vw" />
      </div>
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
  return <section id="antes-e-depois" className="before-after section-shell" aria-labelledby="comparison-title">
    <div className="section-heading" data-reveal>
      <h2 id="comparison-title">14 anos depois. <em>O que mudou?</em></h2>
      <p>Arraste o controle para comparar as duas épocas.</p>
    </div>
    <div className="comparison-grid">
      {['carminha', 'nina', 'jorginho', 'tufao', 'muricy', 'agatha'].map((id) => <Comparison key={id} character={characters[id]} />)}
    </div>
  </section>;
}
