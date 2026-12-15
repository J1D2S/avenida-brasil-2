export function mediaUrl(path) {
  if (!path || /^(https?:|blob:)/i.test(path)) return path;
  return import.meta.env.BASE_URL + path.replace(/^\//, '');
}

const photo = (name, alt, widths, position = 'center 32%') => ({
  src: 'images/editorial/' + name + '.jpg',
  small: 'images/editorial/' + name + '-700.jpg',
  widths,
  alt,
  position,
});

export const photos = {
  palco: { src: 'images/editorial/festa-palco.webp', alt: 'Silhuetas dançam no palco sob luzes azuis e rosas' },
  pista: { src: 'images/editorial/festa-pista.webp', alt: 'Casal dança na pista lotada sob luzes alaranjadas' },
  mansao: {
    src: 'images/header/mansao-1672.webp', small: 'images/header/mansao-960.webp',
    widths: [960, 1672], alt: '',
  },
  elenco: {
    src: 'images/header/elenco-2160.webp', small: 'images/header/elenco-960.webp',
    widths: [960, 2160], alt: 'Carminha à frente de Jorginho e Nina, com a mansão ao fundo ao pôr do sol',
  },
  encontro: photo('av1', 'Nina e Carminha no Divino Futebol Clube', [466, 966]),
  carminha: photo('av2', 'Carminha com a camiseta da ONG Mãe Lucinda', [466, 966], 'center 23%'),
  jorginho: photo('av3', 'Jorginho entre os troféus do Divino Futebol Clube', [700, 1450], 'center 26%'),
  nina: photo('av4', 'Nina no Divino Futebol Clube, com vestido verde', [466, 966]),
  casal: photo('av5', 'Jorginho e Nina no Divino Futebol Clube', [500, 1035], 'center 25%'),
};

export const release = {
  logo: 'images/identidade/logo.webp',
  teaser: null,
  globoplay: null,
  month: '25 de janeiro de 2027',
  time: '21h (Brasília)',
  startsAt: '2027-01-25T21:00:00-03:00',
  confirmed: true,
};
