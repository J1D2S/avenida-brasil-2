import joaoPortrait from '../../fotos/sessao-frases/joao-emanuel.png';
import ricardoPortrait from '../../fotos/sessao-frases/ricardo-waddington.png';
import { photos } from './media';

export const story = {
  lead: [
    'Quatorze anos depois dos acontecimentos que abalaram o Divino, no subúrbio carioca,',
    'Carminha (Adriana Esteves) volta com fama de mulher redimida.',
  ],
  gallery: [
    { src: 'images/editorial/moldura-trama-principal-2.webp', alt: 'Mãe Lucinda sorri com as crianças ao redor de uma gaiola no lixão' },
    { src: 'images/editorial/moldura-trama-principal-3.webp', alt: 'Casa de Mãe Lucinda revestida de latas, com rodas de bicicleta no quintal' },
    { src: 'images/editorial/moldura-trama-principal.webp', alt: 'Rita ainda criança corre pelo lixão com um saco nas mãos' },
  ],
  opening: [
    'Depois de cumprir pena pela morte de Max (Marcello Novaes), Carminha transformou a casa de Mãe Lucinda (Vera Holtz) em uma ONG. A instituição acolhe pessoas que ficaram desamparadas com o fechamento do antigo lixão.',
    'Longe do Divino, Carmen Lúcia Araújo conquistou o respeito da comunidade e virou exemplo de superação na imprensa. Quando vê na televisão uma homenagem ao trabalho da ex-nora, Muricy (Eliane Giardini) passa a defendê-la diante de uma família que ainda desconfia dela.',
  ],
  ocean: {
    title: 'Do outro lado do oceano',
    text: 'Nina (Débora Falabella) e Jorginho (Cauã Reymond) tentam reconstruir a vida longe do Divino. Mesmo a um oceano de distância, a notícia da volta de Carminha abala Nina, que ainda carrega as marcas da infância e dos anos que dedicou à vingança contra a ex-madrasta.',
  },
};

export const nuclei = [
  {
    id: 'divino', name: 'O Divino', title: 'O Divino continua sendo o Divino.',
    images: [
      photos.jorginho,
      { src: 'images/editorial/divino-silas.jpg', alt: 'Silas ao microfone em um carro decorado com balões de coração' },
      { src: 'images/editorial/divino-caminhonete.jpg', alt: 'Caminhonete vermelha do Mensagens do Silas nas ruas do Divino', position: 'right top' },
      { src: 'images/editorial/divino-suelen.jpg', alt: 'Suelen com uma bolsa no ombro', position: 'center top' },
    ],
    cast: ['salome', 'renan', 'jade'],
    copy: [
      'O cotidiano do subúrbio carioca volta a ser o cenário de encontros, fofocas, romances, rivalidades e disputas.',
      'Entre velhos conhecidos e novos moradores, o bairro ganha novas histórias sem perder sua essência.',
    ],
  },
  {
    id: 'futebol', name: 'Divino F.C.', title: 'O Futebol no Divino',
    images: [
      { src: 'images/editorial/futebol-divino-jorginho.jpg', alt: 'Débora e Tufão conversam com Jorginho à beira do campo' },
      { src: 'images/editorial/futebol-divino-treino.jpg', alt: 'Jorginho, Iran, Roni e Leandro treinam no campo do Divino F.C.' },
    ],
    cast: ['jorginho', 'tufao', 'renan'],
    copy: [
      'Foi com a camisa do Divino F.C. que Jorginho dividiu o campo com Iran, Roni e Leandro. Até na hora do treino, os problemas do coração chegavam ao gramado.',
      'Anos depois, a disputa é pelo comando do clube. Renan Vitória se aproxima de Tufão e da diretoria para assumir o controle do Divino F.C.',
    ],
  },
  {
    id: 'loja', name: 'A Elegância', title: 'A loja do Diógenes',
    images: [
      { src: 'images/editorial/loja-darkson.jpg', alt: 'Darkson anuncia as ofertas de biquíni, calça roxa e salto alto' },
      { src: 'images/editorial/loja-vitrine.jpg', alt: 'Darkson chama a atenção de quem passa na porta da loja' },
      { src: 'images/editorial/loja-suelen.jpg', alt: 'Suelen sorri com a camiseta da loja A Elegância' },
      { src: 'images/editorial/loja-diogenes.jpg', alt: 'Diógenes abraça Leandro e Roni' },
      { src: 'images/editorial/loja-leandro-roni.jpg', alt: 'Leandro e Roni com as camisetas da loja' },
    ],
    cast: ['diogenes', 'darkson', 'suelen', 'leandro', 'roni'],
    copy: [
      'Na porta da loja de moda feminina de Diógenes, Darkson transforma a calçada em passarela. De microfone na mão e salto alto, ele mesmo desfila as peças para atrair a freguesia.',
      'Suelen, Leandro e Roni também vestem a camisa da loja. E, quando os três se juntam, o bairro ganha assunto para o dia inteiro.',
    ],
  },
  {
    id: 'lixao', name: 'Rita e Batata', title: 'O lixão',
    images: [
      { src: 'images/editorial/lixao-rita.jpg', alt: 'Rita corre pelo lixão carregando um saco' },
      { src: 'images/editorial/lixao-lucinda.jpg', alt: 'Mãe Lucinda ri com as crianças em volta de uma gaiola' },
      { src: 'images/editorial/lixao-despedida.jpg', alt: 'Rita acena pela janela de um carro azul' },
      { src: 'images/editorial/lixao-batata.jpg', alt: 'Carminha oferece chocolate a Batata no lixão' },
      { src: 'images/editorial/lixao-casamento.jpg', alt: 'Batata beija a testa de Rita no casamento de brincadeira' },
    ],
    cast: ['rita', 'batata', 'lucinda', 'carminha'],
    copy: [
      'Abandonada por Carminha no lixão, Rita encontra abrigo na casa de Mãe Lucinda. É ali que conhece Batata, seu primeiro amor.',
      'Com flores de papel e corações de papelão, os dois se casam de brincadeira. Anos depois, quando voltarem a se encontrar, Rita será Nina e Batata será Jorginho.',
    ],
  },
];

const scenePhotos = [
  ['10', 'Nina e Carminha se enfrentam na festa.'],
  ['13', 'Carminha encurrala Nina à mesa.'],
  ['16_a', 'Carminha agarra o braço da noiva.'],
  ['16', 'A câmera registra a briga de perto.'],
  ['17_a', 'Nina tenta se soltar de Carminha.'],
  ['18_a', 'Nina e Jorginho se beijam em meio à briga.'],
  ['19_a', 'Carminha arrasta Nina pela festa.'],
  ['39', 'Mãe Lucinda aplaude os noivos.'],
].map(([id, caption]) => ({ id, src: 'images/editorial/cena-marcante/' + id + '.webp', alt: caption, caption }));

export const curiosities = [
  { title: 'Cena Marcante', image: { ...scenePhotos.find(photo => photo.id === '19_a'), position: '43% center' }, gallery: scenePhotos },
  { title: 'Esquenta do elenco', image: { src: 'images/editorial/Bast1.jpg', alt: 'Atriz de branco sorri ao receber aplausos no auditório' }, text: story.opening[0] },
  { title: 'Carauto é novidade.', image: { src: 'images/editorial/Bast2.jpg', alt: 'Atriz ergue o punho diante da faixa “Pra sempre Tufão”', position: '22% center' } },
  { title: 'Video Show passou por aqui', image: { src: 'images/editorial/Bast3.jpg', alt: 'Dois atores ao lado de um sofá e uma televisão no cenário do lixão' }, text: 'A notícia da reaproximação de Carminha com a família de Tufão faz Nina querer voltar ao Brasil.' },
  { title: 'Apresentação no Municipal', image: { src: 'images/editorial/Bast4.jpg', alt: 'Elenco no palco diante do painel “O Divino está de volta”' } },
];

export const testimonials = [
  {
    name: 'João Emanuel Carneiro', role: 'Autor', image: joaoPortrait,
    quote: 'A trama gira em torno de Carminha, que reaparece anos depois com um discurso de redenção, admirada por todos e tratada como exemplo de superação.',
    summary: 'O autor explica que a história permite reencontrar personagens conhecidos, descobrir novos rostos e acompanhar o que aconteceu com cada um deles ao longo dos anos.',
  },
  {
    name: 'Ricardo Waddington', role: 'Direção artística', image: ricardoPortrait,
    quote: "'Avenida Brasil 2' é uma continuação e mantém a marca que sempre definiu a obra: velocidade de trama, acontecimento a cada capítulo, uma história que não para de andar.",
    summary: 'A continuação mantém o ritmo característico da obra original, agora explorando novos conflitos e dinâmicas provocadas pela chegada de novos personagens ao Divino.',
  },
];

export const credits = [
  ['Conteúdo', ['xxxxxxxx']],
  ['Coordenador de Conteúdo', ['xxxxxxx']],
  ['Analista de Produto', ['xxxxxxx', 'xxxxxxx']],
  ['Coordenador de Produtos', ['xxxxxxx']],
  ['Design', ['xxxxxxx', 'xxxxxxx']],
  ['Desenvolvimento', ['xxxxxxx']],
  ['Produtor de Design', ['xxxxxxx']],
];
