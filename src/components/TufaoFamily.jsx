import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { mediaUrl } from '../data/media';

const mansionPhotos = [
  { file: 'mansao-portao.jpg', alt: 'Vista da mansão de Tufão a partir do portão aberto' },
  { file: 'mansao-jardim.jpg', alt: 'Jardim da mansão de Tufão com os morros ao fundo' },
  { file: 'mansao-fachada.jpg', alt: 'Arcos e torres da fachada da mansão de Tufão' },
];

// Coordinates follow the uncropped family photo, in percentages.
const members = [
  {
    name: 'Leleco', x: 24, y: 29,
    text: 'Leleco (Marcos Caruso) assume um papel ativo na diretoria do Divino F.C.',
  },
  {
    name: 'Muricy', x: 17, y: 55,
    text: 'Muricy (Eliane Giardini) propõe abrir o casamento, mas o ciúme logo a faz vigiar Leleco (Marcos Caruso).',
  },
  {
    name: 'Ágatha', x: 35, y: 59,
    text: 'Ágatha (Karol Lannes), que sempre encontrou apoio em Tufão, acredita na mudança da mãe. Nas redes, exibe o romance com o atacante Nuno (Antonio Rockenbach) enquanto enfrenta a bulimia em silêncio.',
  },
  {
    name: 'Tufão', x: 57, y: 54,
    text: 'Tufão (Murilo Benício) triplicou a fortuna com novos negócios e segue ligado ao Divino F.C. Depois da traição de Carminha, refez a vida com Monalisa (Heloisa Périssé).',
  },
  {
    name: 'Monalisa', x: 65, y: 38,
    text: 'Monalisa (Heloisa Périssé), empresária e voz forte no clube, hoje convive bem com a sogra.',
  },
  {
    name: 'Ivana', x: 75, y: 34,
    text: 'Ivana (Leticia Isnard) comanda as finanças da família e revê suas prioridades quando Carminha volta a se aproximar.',
  },
  {
    name: 'Nina', x: 41, y: 41,
    text: 'Nina (Débora Falabella) quer voltar ao Brasil ao saber do retorno de Carminha.',
  },
  {
    name: 'Jorginho', x: 51, y: 34,
    text: 'Jorginho (Cauã Reymond) e Nina vivem uma crise após a perda do filho.',
  },
];

export function TufaoFamily() {
  const [selected, setSelected] = useState(0);
  const member = members[selected];
  const familyPhoto = mediaUrl('images/editorial/familia-tufao.jpg');
  const smallFamilyPhoto = mediaUrl('images/editorial/familia-tufao-768.jpg');

  return <section id="familia-de-tufao" className="tufao-family" aria-labelledby="tufao-family-title">
    <div className="family-map">
      <div className="family-scene">
        <img className="tufao-family-photo" src={familyPhoto} srcSet={smallFamilyPhoto + ' 768w, ' + familyPhoto + ' 1920w'}
          sizes="100vw" width="1920" height="1280" alt="Tufão e sua família reunidos no Divino Futebol Clube" loading="lazy" />
        <header className="tufao-family-heading">
          <h2 id="tufao-family-title">A família de Tufão<em>O coração de Avenida Brasil 2</em></h2>
        </header>
        <span className="family-line" aria-hidden="true" style={{ left: member.x + '%', top: member.y + '%' }} />
        {members.map(({ name, x, y }, index) => (
          <button key={name} type="button" className="family-point" style={{ left: x + '%', top: y + '%' }}
            aria-label={`${index + 1}. Ler sobre ${name}`} aria-controls="family-description"
            aria-pressed={selected === index} onClick={() => setSelected(index)}>
            {index + 1}
          </button>
        ))}
      </div>
      <div className="tufao-family-stories">
        <article id="family-description" aria-live="polite" aria-atomic="true">
          <h3>{member.name}</h3>
          <p>{member.text}</p>
        </article>
        <div className="family-controls">
          <button type="button" className="icon-button" aria-label="Personagem anterior" onClick={() => setSelected((selected + members.length - 1) % members.length)}><ChevronLeft /></button>
          <span>{selected + 1} / {members.length}</span>
          <button type="button" className="icon-button" aria-label="Próximo personagem" onClick={() => setSelected((selected + 1) % members.length)}><ChevronRight /></button>
        </div>
      </div>
    </div>
    <div className="tufao-family-content">
      <p>A mansão mais famosa do Divino continua sendo o ponto de encontro da família, entre festas, brigas e palpites na vida uns dos outros.</p>
      <figure className="tufao-mansion">
        <div className="tufao-mansion-grid">
          {mansionPhotos.map(({ file, alt }) => <img key={file} src={mediaUrl('images/editorial/' + file)} alt={alt} loading="lazy" />)}
        </div>
        <figcaption>A mansão de Tufão, do portão à fachada.</figcaption>
      </figure>
    </div>
  </section>;
}
