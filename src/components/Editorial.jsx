import { StoryCarousel } from './Collections';
import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { credits, nuclei, story, testimonials } from '../data/editorial';
import { characters } from '../data/characters';
import { mediaUrl } from '../data/media';
import { Photo } from './Media';

export function Story() {
  return <section id="trama" className="story section-shell" aria-labelledby="story-title">
    <div className="section-heading">
      <h2 id="story-title">O passado está <em>de volta</em></h2>
    </div>
    <ol className="timeline" aria-label="Linha do tempo">
      <li><time dateTime="2012">2012</time><span>O início de uma história inesquecível.</span></li>
      <li><time dateTime="2027">2027</time><span>O retorno ao Divino.</span></li>
    </ol>
    <div className="story-portrait">
      <div className="portrait-slot">
        <img src={mediaUrl('images/editorial/carminha-ong.webp')} width="663" height="1350"
          alt="Carminha de braços cruzados com a camiseta da ONG Mãe Lucinda" />
      </div>
      <p><span>{story.lead[0]}</span>{' '}<span>{story.lead[1]}</span></p>
    </div>
    <div className="story-copy">
      <div className="story-lucinda-box">
        <StoryCarousel photos={story.gallery} />
        <div className="story-lucinda-copy" data-reveal>
          {story.opening.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </div>
      <article id="historias" className="story-thread" data-reveal>
        <h3>{story.ocean.title}</h3>
        <p>{story.ocean.text}</p>
      </article>
      <p className="story-question" data-story-fade>Carminha realmente mudou?</p>
    </div>
  </section>;
}

function NucleusGallery({ images }) {
  const [index, setIndex] = useState(0);
  const count = images.length;

  function move(step) {
    setIndex((current) => (current + step + count) % count);
  }

  function navigate(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.stopPropagation();
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  }

  return <div className="nucleus-image">
    <Photo photo={images[index]} sizes="(max-width: 820px) 100vw, 45vw" />
    {count > 1 && <div className="nucleus-photo-controls swiper-no-swiping" role="group" aria-label="Fotos do núcleo" onKeyDown={navigate}>
      <button type="button" className="icon-button" aria-label="Foto anterior" onClick={() => move(-1)}><ChevronLeft /></button>
      <span aria-live="polite" aria-atomic="true">
        {index + 1} / {count}
        <span className="story-announcement"> — {images[index].alt}</span>
      </span>
      <button type="button" className="icon-button" aria-label="Próxima foto" onClick={() => move(1)}><ChevronRight /></button>
    </div>}
  </div>;
}

export function Characters() {
  const swiper = useRef(null);
  const [current, setCurrent] = useState(0);

  function navigate(event) {
    if (event.key === 'ArrowLeft') swiper.current.slidePrev();
    if (event.key === 'ArrowRight') swiper.current.slideNext();
  }

  return <section id="personagens" className="nuclei section-shell" aria-labelledby="characters-title"
    aria-roledescription="carrossel" onKeyDown={navigate}>
    <div className="section-heading heading-with-controls" data-reveal>
      <h2 id="characters-title">Os núcleos <em>da novela</em></h2>
      <div className="carousel-controls">
        <button type="button" className="icon-button" aria-label="Núcleo anterior" onClick={() => swiper.current.slidePrev()}><ChevronLeft /></button>
        <span aria-live="polite" aria-atomic="true">
          {current + 1} / {nuclei.length}
          <span className="story-announcement"> — {nuclei[current].name}</span>
        </span>
        <button type="button" className="icon-button" aria-label="Próximo núcleo" onClick={() => swiper.current.slideNext()}><ChevronRight /></button>
      </div>
    </div>
    <Swiper rewind autoHeight spaceBetween={24} onSwiper={(instance) => { swiper.current = instance; }}
      onSlideChange={(instance) => setCurrent(instance.activeIndex)}>
      {nuclei.map((nucleus, index) => (
        <SwiperSlide key={nucleus.id} inert={current !== index}>
          <article className={'nucleus nucleus-' + nucleus.id}>
            <NucleusGallery images={nucleus.images} />
            <div className="nucleus-copy">
              <p className="eyebrow">{nucleus.name}</p>
              <h3>{nucleus.title}</h3>
              {nucleus.copy.map((text) => <p key={text}>{text}</p>)}
              <ul className="cast">{nucleus.cast.map((id) => <li key={id}><strong>{characters[id].name}</strong> <span>{characters[id].actor}</span></li>)}</ul>
            </div>
          </article>
        </SwiperSlide>
      ))}
    </Swiper>
  </section>;
}

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const item = testimonials[index];
  const count = testimonials.length;

  function move(step) {
    setIndex((current) => (current + step + count) % count);
  }

  return <section className="testimonials section-shell" aria-labelledby="testimonials-title">
    <div className="section-heading" data-reveal>
      <h2 id="testimonials-title">Uma história que <em>nunca terminou</em></h2>
    </div>
    <div className="quotes" data-reveal>
      <div className="carousel-controls">
        <button type="button" className="icon-button" aria-label="Depoimento anterior" aria-controls="quote" onClick={() => move(-1)}>
          <ChevronLeft />
        </button>
        <span>{index + 1} / {count}</span>
        <button type="button" className="icon-button" aria-label="Próximo depoimento" aria-controls="quote" onClick={() => move(1)}>
          <ChevronRight />
        </button>
      </div>
      <article className="quote" id="quote" aria-live="polite" aria-atomic="true">
        <div className="quote-author">
          {item.image && <img src={item.image} alt="" loading="lazy" width="1505" height="1300" />}
          <div><h3>{item.name}</h3><p className="eyebrow">{item.role}</p></div>
        </div>
        <blockquote>“{item.quote}”</blockquote>
        <p>{item.summary}</p>
      </article>
    </div>
  </section>;
}

export function Footer() {
  return <footer className="footer section-shell">
    <h2>Créditos</h2>
    <dl>
      {credits.map(([title, names]) => (
        <div key={title}>
          <dt>{title}:</dt>
          {names.map((name, index) => <dd key={index}>{name}</dd>)}
        </div>
      ))}
    </dl>
  </footer>;
}
