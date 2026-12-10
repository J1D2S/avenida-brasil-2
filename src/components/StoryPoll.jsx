import { useEffect, useRef, useState } from 'react';

const storageKey = 'avenida-brasil:enquete:cadinho';
const endings = [
  'Escolhe ficar só com Verônica.',
  'Casa com Verônica, Noêmia e Alexia.',
  'Vai embora do Divino e termina sozinho.',
  'Não lembro.',
];
const predictions = ['Sim, os quatro voltam.', 'Só alguns voltam.', 'Nenhum volta.', 'Ainda não sei.'];

function readVote() {
  try {
    const vote = JSON.parse(localStorage.getItem(storageKey));
    return endings.includes(vote?.ending) && predictions.includes(vote?.prediction) ? vote : null;
  } catch {
    return null;
  }
}

export function StoryPoll() {
  const [vote, setVote] = useState(readVote);
  const result = useRef(null);
  const submitted = useRef(false);

  useEffect(() => {
    if (vote && submitted.current) result.current?.focus();
  }, [vote]);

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

  return <section id="enquete" className="story-poll section-shell" aria-labelledby="poll-title">
    <div className="section-heading">
      <p className="eyebrow">Enquete</p>
      <h2 id="poll-title">Você lembra <em>como terminou?</em></h2>
    </div>
    <div className="story-poll-grid">
      <figure>
        <img src={import.meta.env.BASE_URL + 'images/editorial/cadinho.jpg'}
          width="1440" height="993" loading="lazy" alt="Cadinho abraçado a Verônica, Noêmia e Alexia" />
        <figcaption>Cadinho, Verônica, Noêmia e Alexia em Avenida Brasil (2012)</figcaption>
      </figure>
      {vote ? <div className="story-poll-result">
        <h3 ref={result} tabIndex={-1}>{vote.ending === endings[1] ? 'Você acertou!' : 'Relembre o desfecho'}</h3>
        <p><strong>Cadinho (Alexandre Borges) termina a novela casado com Verônica, Noêmia e Alexia.</strong></p>
        <ol>
          <li>Jimmy (Felipe Abib) dá um golpe em Cadinho e fica com sua fortuna. Sem dinheiro, Cadinho vai morar no Divino com as três famílias.</li>
          <li>Com a promessa de uma vida de luxo, Jimmy convence Verônica, Noêmia e Alexia a morar com ele.</li>
          <li>Indignadas com as exigências sexuais de Jimmy, as três o abandonam.</li>
          <li>Elas voltam para Cadinho de corpo e alma, com uma condição: querem um casamento de verdade.</li>
        </ol>
        <p>Diógenes (Otávio Augusto) celebra a união no Divino Futebol Clube. Cadinho se declara às três, e Leleco e Muricy emprestam o dinheiro da festa. Pilar (Betty Faria), mãe de Alexia, pega o buquê e desperta o interesse de Diógenes.</p>
        <p>Cadinho termina a novela com suas três mulheres, três filhos e uma família nada convencional.</p>
        <p className="story-poll-prediction"><strong>Seu palpite para a nova novela</strong><br />{vote.prediction}</p>
      </div> : <form className="story-poll-form" onSubmit={submitVote}>
        <h3>Cadinho e suas três mulheres</h3>
        {[
          ['ending', 'Como termina a história dos quatro em 2012?', endings],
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
    </div>
  </section>;
}
