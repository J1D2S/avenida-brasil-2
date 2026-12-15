import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Swiper, SwiperSlide, useSwiper } from 'swiper/react';
import { mediaUrl } from '../data/media';
import 'swiper/css';

const polls = [
  {
    id: 'cadinho',
    title: 'Cadinho e suas três mulheres',
    image: 'cadinho.jpg',
    alt: 'Cadinho abraçado a Verônica, Noêmia e Alexia',
    caption: 'Cadinho, Verônica, Noêmia e Alexia',
    question: 'Como termina a história dos quatro em 2012?',
    endings: [
      'Escolhe ficar só com Verônica.',
      'Casa com Verônica, Noêmia e Alexia.',
      'Vai embora do Divino e termina sozinho.',
      'Não lembro.',
    ],
    correct: 1,
    predictions: ['Sim, os quatro voltam.', 'Só alguns voltam.', 'Nenhum volta.', 'Ainda não sei.'],
    result: <>
        <p><strong>Cadinho (Alexandre Borges) termina a novela casado com Verônica, Noêmia e Alexia.</strong></p>
        <ol>
          <li>Jimmy (Felipe Abib) dá um golpe em Cadinho e fica com sua fortuna. Sem dinheiro, Cadinho vai morar no Divino com as três famílias.</li>
          <li>Com a promessa de uma vida de luxo, Jimmy convence Verônica, Noêmia e Alexia a morar com ele.</li>
          <li>Indignadas com as exigências sexuais de Jimmy, as três o abandonam.</li>
          <li>Elas voltam para Cadinho de corpo e alma, com uma condição: querem um casamento de verdade.</li>
        </ol>
        <p>Diógenes (Otávio Augusto) celebra a união no Divino Futebol Clube. Cadinho se declara às três, e Leleco e Muricy emprestam o dinheiro da festa. Pilar (Betty Faria), mãe de Alexia, pega o buquê e desperta o interesse de Diógenes.</p>
        <p>Cadinho termina a novela com suas três mulheres, três filhos e uma família nada convencional.</p>
    </>,
  },
  {
    id: 'tessalia',
    title: 'Tessália, Darkson e Leleco',
    image: 'tessalia-darkson-leleco.webp',
    alt: 'Tessália entre Leleco e Darkson durante uma discussão',
    caption: 'Leleco, Tessália e Darkson',
    question: 'Com quem Tessália termina a novela em 2012?',
    endings: ['Com Darkson.', 'Com Leleco.', 'Com nenhum dos dois.', 'Não lembro.'],
    correct: 0,
    predictions: ['Sim, os três voltam.', 'Só alguns voltam.', 'Nenhum volta.', 'Ainda não sei.'],
    result: <>
      <p><strong>Tessália (Débora Nascimento)</strong><br />
        Termina com <strong>Darkson</strong>. Depois de descobrir que Leleco havia contratado Darkson para tentar seduzi-la e testar sua fidelidade, ela abandona o relacionamento. Mais tarde, aproxima-se de Darkson, que sempre foi apaixonado por ela.</p>
      <p><strong>Darkson (José Loreto)</strong><br />
        Consegue conquistar Tessália e termina a novela ao lado dela. É o final feliz do personagem, que passa boa parte da trama tentando conquistá-la.</p>
      <p><strong>Leleco (Marcos Caruso)</strong><br />
        Depois de seu relacionamento com Tessália e de toda a confusão envolvendo Muricy e Adauto, acaba se reconciliando com <strong>Muricy</strong>, sua antiga esposa. Os dois retomam o casamento.</p>
    </>,
  },
];

function readVote(storageKey, endings, predictions) {
  try {
    const vote = JSON.parse(localStorage.getItem(storageKey));
    return endings.includes(vote?.ending) && predictions.includes(vote?.prediction) ? vote : null;
  } catch {
    return null;
  }
}

function PollSlide({ poll, active }) {
  const { endings, predictions } = poll;
  const storageKey = 'avenida-brasil:enquete:' + poll.id;
  const swiper = useSwiper();
  const [vote, setVote] = useState(() => readVote(storageKey, endings, predictions));
  const result = useRef(null);
  const submitted = useRef(false);

  useEffect(() => {
    if (vote && submitted.current) {
      swiper.updateAutoHeight();
      result.current?.focus();
    }
  }, [vote, swiper]);

  function submitVote(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const answer = { ending: data.get('ending'), prediction: data.get('prediction') };
    submitted.current = true;
    try {
      localStorage.setItem(storageKey, JSON.stringify(answer));
    } catch {
      // The result remains available while this page is open.
    }
    setVote(answer);
  }

  return <div className="story-poll-grid" ref={(node) => { if (node) node.inert = !active; }}>
    <figure>
      <img src={mediaUrl('images/editorial/' + poll.image)} loading="lazy" alt={poll.alt} />
      <figcaption>{poll.caption} em Avenida Brasil (2012)</figcaption>
    </figure>
    {vote ? <div className="story-poll-result">
      <h3 ref={result} tabIndex={-1}>{vote.ending === endings[poll.correct] ? 'Você acertou!' : 'Relembre o desfecho'}</h3>
      {poll.result}
      <p className="story-poll-prediction"><strong>Seu palpite para a nova novela</strong><br />{vote.prediction}</p>
    </div> : <form className="story-poll-form" onSubmit={submitVote}>
      <h3>{poll.title}</h3>
      {[
        ['ending', poll.question, endings],
        ['prediction', 'Você acha que eles voltam na nova novela?', predictions],
      ].map(([name, question, options]) => <fieldset key={name}>
        <legend>{question}</legend>
        {options.map((option) => <label key={option}>
          <input type="radio" name={name} value={option} required />
          <span>{option}</span>
        </label>)}
      </fieldset>)}
      <button type="submit" className="button">Responder e ver o desfecho</button>
    </form>}
  </div>;
}

export function StoryPoll() {
  const swiper = useRef(null);
  const [current, setCurrent] = useState(0);

  return <section id="enquete" className="story-poll" aria-labelledby="poll-title" aria-roledescription="carrossel">
    <div className="section-heading">
      <p className="eyebrow">Enquete</p>
      <h2 id="poll-title">Você lembra <em>como terminou?</em></h2>
      <div className="carousel-controls">
        <button type="button" className="icon-button" aria-label="Enquete anterior" onClick={() => swiper.current.slidePrev()}><ChevronLeft /></button>
        <span aria-live="polite" aria-atomic="true">
          {current + 1} / {polls.length}
          <span className="story-announcement"> — {polls[current].title}</span>
        </span>
        <button type="button" className="icon-button" aria-label="Próxima enquete" onClick={() => swiper.current.slideNext()}><ChevronRight /></button>
      </div>
    </div>
    <Swiper rewind autoHeight slidesPerView={1} onSwiper={(instance) => { swiper.current = instance; }}
      onSlideChange={(instance) => setCurrent(instance.activeIndex)}>
      {polls.map((poll, index) => <SwiperSlide key={poll.id}>
        <PollSlide poll={poll} active={index === current} />
      </SwiperSlide>)}
    </Swiper>
  </section>;
}
