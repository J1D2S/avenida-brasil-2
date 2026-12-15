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
      <div className="story-lucinda-box" data-reveal>
        <div className="story-lucinda-copy">
          {story.opening.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <figure className="story-lucinda">
          <div className="story-lucinda-photos">
            <img src={mediaUrl('images/editorial/casa-mae-lucinda.jpg')} alt="Mãe Lucinda diante da casa revestida de latas no antigo lixão" width="1000" height="666" loading="lazy" />
            <img src={mediaUrl('images/editorial/mae-lucinda.jpg')} alt="Retrato de Vera Holtz como Mãe Lucinda" width="1000" height="666" loading="lazy" />
          </div>
          <figcaption>Vera Holtz como Mãe Lucinda em Avenida Brasil (2012).</figcaption>
        </figure>
      </div>
      <figure id="fala-carminha" className="story-quote" data-story-fade>
        <blockquote>“{story.quote}”</blockquote>
        <figcaption>Adriana Esteves, intérprete de Carminha</figcaption>
      </figure>
      <StoryCarousel threads={story.threads} />
      <p className="story-question" data-story-fade>Carminha realmente mudou?</p>
    </div>
  </section>;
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
      <h2 id="characters-title">Os núcleos <em>da novela.</em></h2>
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
        <SwiperSlide key={nucleus.id} aria-hidden={current !== index}>
          <article className={'nucleus nucleus-' + nucleus.id}>
            <div className="nucleus-image">
              <Photo photo={nucleus.image} sizes="(max-width: 820px) 100vw, 45vw" />
            </div>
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
  return <section className="testimonials section-shell" aria-labelledby="testimonials-title">
    <div className="section-heading" data-reveal>
      <h2 id="testimonials-title">Uma história que <em>nunca terminou.</em></h2>
    </div>
    <div className="quotes">
      {testimonials.map((item) => <article className="quote" key={item.name} data-reveal>
        <div className="quote-author">
          <Photo photo={item.image} label="Retrato a confirmar" />
          <div><h3>{item.name}</h3><p className="eyebrow">{item.role}</p></div>
        </div>
        <blockquote>“{item.quote}”</blockquote>
        <p>{item.summary}</p>
      </article>)}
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
