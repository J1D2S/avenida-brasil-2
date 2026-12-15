import { photos } from './media';

export const story = {
  lead: [
    'Quatorze anos depois dos acontecimentos que abalaram o Divino, no subúrbio carioca,',
    'Carminha (Adriana Esteves) volta com fama de mulher redimida.',
  ],
  opening: [
    'Depois de cumprir pena pela morte de Max (Marcello Novaes), Carminha transformou a casa de Mãe Lucinda (Vera Holtz) em uma ONG. A instituição acolhe pessoas que ficaram desamparadas com o fechamento do antigo lixão.',
    'Longe do Divino, Carmen Lúcia Araújo conquistou o respeito da comunidade e virou exemplo de superação na imprensa. Quando vê na televisão uma homenagem ao trabalho da ex-nora, Muricy (Eliane Giardini) passa a defendê-la diante de uma família que ainda desconfia dela.',
  ],
  quote: 'A Carminha volta como presidente da ONG Mãe Lucinda e começa a se reaproximar da família do Tufão.',
  threads: [
    {
      title: 'Um convite para voltar',
      image: { src: 'images/editorial/mansao-fachada.jpg', alt: 'Fachada da mansão de Tufão' },
      text: 'A defesa de Muricy logo vira convite. Ao perceber a falta que Carminha faz a Ágatha (Karol Lannes), ela chama a ex-nora para o almoço de aniversário da neta, na casa de Tufão (Murilo Benício). Carminha sabe que Jorginho não estará lá. O convite é a oportunidade de se aproximar da filha no início da vida adulta.',
    },
    {
      title: 'Do outro lado do oceano',
      image: { ...photos.casal, position: 'center 5%' },
      text: 'Nina (Débora Falabella) e Jorginho (Cauã Reymond) tentam reconstruir a vida longe do Divino. Mesmo a um oceano de distância, a notícia da volta de Carminha abala Nina, que ainda carrega as marcas da infância e dos anos que dedicou à vingança contra a ex-madrasta.',
    },
  ],
};

export const nuclei = [
  {
    id: 'divino', name: 'O Divino', title: 'O Divino continua sendo o Divino.', image: photos.jorginho,
    cast: ['salome', 'renan', 'jade'],
    copy: [
      'O cotidiano do subúrbio carioca volta a ser o cenário de encontros, fofocas, romances, rivalidades e disputas.',
      'Entre velhos conhecidos e novos moradores, o bairro ganha novas histórias sem perder sua essência.',
    ],
  },
  {
    id: 'familia', name: 'A família de Tufão', title: 'Algumas feridas nunca cicatrizam.',
    image: { src: 'images/editorial/familia-tufao.jpg', alt: 'A família de Tufão reunida no Divino Futebol Clube' },
    cast: ['tufao', 'muricy', 'agatha'],
    copy: [
      'Tufão construiu uma vida ainda mais bem-sucedida, mas a chegada de Carminha ameaça a tranquilidade da família.',
      'Enquanto Muricy acredita na transformação da antiga nora, os demais integrantes não escondem suas desconfianças.',
    ],
  },
  {
    id: 'carminha', name: 'Carminha', title: 'Uma nova mulher. O mesmo passado?', image: { ...photos.carminha, position: 'center 7%' },
    cast: ['carminha', 'renan', 'agatha'],
    copy: [
      'Depois de cumprir pena pela morte de Max, Carminha retorna com uma imagem completamente diferente.',
      'À frente da ONG Mãe Lucinda, ela conquista reconhecimento público e começa a se reaproximar da família de Tufão.',
      'Mas existe uma dúvida: sua transformação é verdadeira ou faz parte de um novo plano?',
    ],
  },
  {
    id: 'casal', name: 'Nina e Jorginho', title: 'Nem todo recomeço é fácil.', image: { ...photos.casal, position: 'center 5%' },
    cast: ['nina', 'jorginho'],
    copy: [
      'Depois de construírem uma família no Catar, Nina e Jorginho enfrentam uma perda devastadora.',
      'A morte do único filho provoca uma crise no casamento, enquanto Nina abandona a carreira e se fecha emocionalmente.',
      'A notícia da reaproximação de Carminha com a família de Tufão faz Nina querer voltar ao Brasil.',
      'O retorno ao Divino pode representar uma nova chance, mas também traz de volta os fantasmas do passado.',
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
  { title: 'A ONG Mãe Lucinda', image: photos.carminha, text: story.opening[0] },
  { title: 'Jorginho no Divino', image: photos.jorginho },
  { title: 'A volta de Nina', image: photos.nina, text: 'A notícia da reaproximação de Carminha com a família de Tufão faz Nina querer voltar ao Brasil.' },
  { title: 'Nina e Jorginho', image: photos.casal },
];

export const testimonials = [
  {
    name: 'João Emanuel Carneiro', role: 'Autor', image: null,
    quote: 'A trama gira em torno de Carminha, que reaparece anos depois com um discurso de redenção, admirada por todos e tratada como exemplo de superação.',
    summary: 'O autor explica que a história permite reencontrar personagens conhecidos, descobrir novos rostos e acompanhar o que aconteceu com cada um deles ao longo dos anos.',
  },
  {
    name: 'Ricardo Waddington', role: 'Direção artística', image: null,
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
