import { ArrowUp } from 'lucide-react';
import { credits, nuclei, story, testimonials } from '../data/editorial';
import { characters } from '../data/characters';
import { mediaUrl } from '../data/media';
import { Photo, Wordmark } from './Media';

export function Story() {
  return <section id="trama" className="story section-shell" aria-labelledby="story-title">
    <div className="section-heading" data-story-fade>
      <h2 id="story-title">O passado está <em>de volta</em></h2>
    </div>
    <ol className="timeline" aria-label="Linha do tempo" data-story-fade>
      <li><time dateTime="2012">2012</time><span>O início de uma história inesquecível.</span></li>
      <li><time dateTime="2027">2027</time><span>O retorno ao Divino.</span></li>
    </ol>
    <div className="story-copy">
      <p className="story-lead" data-story-fade>{story.lead}</p>
      <div className="story-lucinda-box" data-story-fade>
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
      <figure className="story-quote" data-story-fade>
        <blockquote>“{story.quote}”</blockquote>
        <figcaption>Adriana Esteves, intérprete de Carminha</figcaption>
      </figure>
      {story.threads.map(({ title, text }) => <div className="story-thread" key={title} data-story-fade>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>)}
      <p className="story-question" data-story-fade>Carminha realmente mudou?</p>
    </div>
  </section>;
}

export function Characters() {
  return <section id="personagens" className="nuclei section-shell" aria-labelledby="characters-title">
    <div className="section-heading" data-reveal>
      <h2 id="characters-title">Os núcleos <em>da novela.</em></h2>
    </div>
    {nuclei.map((nucleus) => <article className={'nucleus nucleus-' + nucleus.id} key={nucleus.id}>
      <div className="nucleus-image">
        <Photo photo={nucleus.image} label="Fotografia da família de Tufão a confirmar" sizes="(max-width: 720px) 100vw, 48vw" />
      </div>
      <div className="nucleus-copy" data-reveal>
        <p className="eyebrow">{nucleus.name}</p>
        <h3>{nucleus.title}</h3>
        {nucleus.copy.map((text) => <p key={text}>{text}</p>)}
        <ul className="cast">{nucleus.cast.map((id) => <li key={id}><strong>{characters[id].name}</strong> <span>{characters[id].actor}</span></li>)}</ul>
      </div>
    </article>)}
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
    <div className="footer-head"><Wordmark /><a href="#inicio" className="icon-button" aria-label="Voltar ao topo"><ArrowUp /></a></div>
    <h2>Créditos</h2>
    <dl>{credits.map(([title, names]) => <div key={names}><dt>{title}</dt><dd>{names}</dd></div>)}</dl>
    <p className="footer-end">TV Globo</p>
  </footer>;
}
