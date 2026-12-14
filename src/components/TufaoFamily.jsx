import { mediaUrl } from '../data/media';

const mansionPhotos = [
  { file: 'mansao-portao.jpg', alt: 'Vista da mansão de Tufão a partir do portão aberto' },
  { file: 'mansao-jardim.jpg', alt: 'Jardim da mansão de Tufão com os morros ao fundo' },
  { file: 'mansao-fachada.jpg', alt: 'Arcos e torres da fachada da mansão de Tufão' },
];

export function TufaoFamily() {
  const familyPhoto = mediaUrl('images/editorial/familia-tufao.jpg');
  const smallFamilyPhoto = mediaUrl('images/editorial/familia-tufao-768.jpg');

  return <section id="familia-de-tufao" className="tufao-family" aria-labelledby="tufao-family-title">
    <header className="tufao-family-heading">
      <h2 id="tufao-family-title">A família de Tufão<em>O coração de Avenida Brasil 2</em></h2>
      <p>A mansão mais famosa do Divino continua sendo o ponto de encontro da família, entre festas, brigas e palpites na vida uns dos outros.</p>
    </header>
    <img className="tufao-family-photo" src={familyPhoto} srcSet={smallFamilyPhoto + ' 768w, ' + familyPhoto + ' 1920w'}
      sizes="100vw" width="1920" height="1280" alt="Tufão e sua família reunidos no Divino Futebol Clube" loading="lazy" />
    <div className="tufao-family-content">
      <div className="tufao-family-stories">
        <article>
          <h3>Tufão e Monalisa</h3>
          <p>Tufão (Murilo Benício) triplicou a fortuna com novos negócios e segue ligado ao Divino F.C. Depois da traição de Carminha, refez a vida com Monalisa (Heloisa Périssé), empresária e voz forte no clube, que hoje convive bem com a sogra.</p>
        </article>
        <article>
          <h3>Muricy e Leleco</h3>
          <p>Muricy (Eliane Giardini) propõe abrir o casamento, mas o ciúme logo a faz vigiar Leleco (Marcos Caruso). Entre as confusões do casal, ele assume um papel ativo na diretoria do Divino F.C.</p>
        </article>
        <article>
          <h3>Ivana e Ágatha</h3>
          <p>Ivana (Leticia Isnard) comanda as finanças da família e revê suas prioridades quando Carminha volta a se aproximar. Ágatha (Karol Lannes), que sempre encontrou apoio em Tufão, acredita na mudança da mãe. Nas redes, exibe o romance com o atacante Nuno (Antonio Rockenbach) enquanto enfrenta a bulimia em silêncio.</p>
        </article>
      </div>
      <figure className="tufao-mansion">
        <div className="tufao-mansion-grid">
          {mansionPhotos.map(({ file, alt }) => <img key={file} src={mediaUrl('images/editorial/' + file)} alt={alt} loading="lazy" />)}
        </div>
        <figcaption>A mansão de Tufão, do portão à fachada.</figcaption>
      </figure>
    </div>
  </section>;
}
