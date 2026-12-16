import { useState } from 'react';
import { UserRound } from 'lucide-react';
import jussielePortrait from '../../fotos/novos-personagens/jussiele.png';
import lipePortrait from '../../fotos/novos-personagens/lipe.png';
import renanPortrait from '../../fotos/novos-personagens/Renan.png';

const profiles = [
  {
    name: 'Renan Vitória', actor: 'Thomás Aquino', photo: renanPortrait, framed: true,
    bio: 'Carismático e articulado, Renan se apresenta como coach motivacional para esconder um passado sombrio. Ele se aproxima de Tufão e da diretoria do Divino F.C. com um plano: assumir o controle do clube e usar sua influência no bairro para entrar na política.',
  },
  {
    name: 'Úrsula', actor: 'Karine Teles',
    bio: 'Batalhadora, Úrsula conhece bem o caráter de Renan, com quem teve Juninho. Ela mantém distância e recusa até as ofertas de ajuda financeira.',
  },
  {
    name: 'Juninho', actor: 'Drico Alves',
    bio: 'Filho de Úrsula e Renan, Juninho segue a posição da mãe. Ele evita contato com o pai e também rejeita as propostas de ajuda financeira.',
  },
  {
    name: 'Jussiele', actor: 'Mel Maia', photo: jussielePortrait, framed: true,
    bio: 'Carismática e de língua afiada, Jussiele quer se casar com um jogador famoso, viajar pelo mundo e viver como influenciadora. Seu namorado é Lipe, atacante do Divino F.C.',
  },
  {
    name: 'Lipe', actor: 'Fábio Scalon', photo: lipePortrait, framed: true,
    bio: 'Jovem atacante do Divino F.C. e namorado de Jussiele, Lipe vê no time da segunda divisão carioca a chance de realizar seu sonho de jogar por um grande clube.',
  },
];

export function DivinoNews() {
  const [selected, setSelected] = useState('Lipe');
  const profile = profiles.find(({ name }) => name === selected);

  return <section id="novidades-no-divino" className="divino-news section-shell" aria-labelledby="divino-news-title">
    <div className="section-heading">
      <h2 id="divino-news-title">Novidades <em>no Divino</em></h2>
      <p>Conheça as novas presenças do bairro em Avenida Brasil 2</p>
    </div>
    <div className="divino-news-options" role="group" aria-label="Escolha um personagem">
      {profiles.map(({ name }) => <button key={name} type="button" aria-pressed={name === selected}
        aria-controls="divino-profile" onClick={() => setSelected(name)}>{name}</button>)}
    </div>
    <article id="divino-profile" className="divino-profile" aria-live="polite" aria-atomic="true">
      <div key={selected} className={profile.framed ? 'divino-portrait framed' : 'divino-portrait'}>
        {profile.photo ? <img src={profile.photo} alt={profile.actor + ' como ' + profile.name} loading="lazy"
          onLoad={(event) => event.currentTarget.classList.add('loaded')} />
          : <div className="divino-portrait-placeholder"><UserRound size={38} aria-hidden="true" /><span>Foto indisponível</span></div>}
      </div>
      <div key={selected + '-copy'} className="divino-profile-copy">
        <p className="eyebrow">{profile.actor}</p>
        <h3>{profile.name}</h3>
        <p>{profile.bio}</p>
      </div>
    </article>
  </section>;
}
