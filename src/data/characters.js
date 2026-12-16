import { photos } from './media';

const portrait2012 = (alt, origin) => ({
  src: 'images/editorial/nina-carminha-2012.webp', alt, origin, zoom: 2, position: 'center top',
});

export const characters = {
  carminha: { name: 'Carminha', actor: 'Adriana Esteves', past: portrait2012('Carminha em 2012, de vestido rosa', '92% 15%'), current: { ...photos.carminha, position: 'center top', zoom: 1.5, origin: '50% 6%' } },
  nina: { name: 'Nina', actor: 'Débora Falabella', past: portrait2012('Nina em 2012, de uniforme vermelho', '0% 42%'), current: { ...photos.nina, position: 'center top', zoom: 1.85, origin: '58% 26%' } },
  jorginho: {
    name: 'Jorginho', actor: 'Cauã Reymond',
    past: {
      src: 'images/editorial/jorginho-2012.webp', alt: 'Jorginho treinando com o colete laranja do Divino F.C.',
      position: 'center top', zoom: 2.5, origin: '41.5% 0%',
    },
    current: { ...photos.jorginho, position: '55% center', zoom: 2.15, origin: '50% 2.5%' },
  },
  tufao: {
    name: 'Tufão', actor: 'Murilo Benício',
    past: {
      src: 'images/editorial/tufao-2012.webp', alt: 'Tufão de camiseta azul no carro de som',
      position: '68% center', zoom: 2.15, origin: '50% 0%',
    },
    current: {
      src: 'images/editorial/tufao-2027.webp', alt: 'Tufão ao lado dos troféus do Divino Futebol Clube',
      position: '46% center', zoom: 2.08, origin: '50% 16%',
    },
  },
  muricy: { name: 'Muricy', actor: 'Eliane Giardini', past: null, current: null },
  leleco: {
    name: 'Leleco', actor: 'Marcos Caruso',
    past: { src: 'images/editorial/leleco-2012.webp', alt: 'Leleco sorrindo, de regata azul e óculos na testa' },
    current: { src: 'images/editorial/leleco-2027.webp', alt: 'Leleco de regata laranja no Divino Futebol Clube' },
  },
  agatha: {
    name: 'Ágatha', actor: 'Karol Lannes',
    past: {
      src: 'images/editorial/agatha-2012.webp', alt: 'Karol Lannes no prêmio Melhores do Ano',
      position: 'center top', zoom: 2, origin: '39% 0%',
    },
    current: {
      src: 'images/editorial/agatha-2027.webp', alt: 'Karol Lannes como Ágatha no Divino Futebol Clube',
      position: 'center top', zoom: 1.32, origin: '82% 20%',
    },
  },
  rita: { name: 'Rita', actor: 'Mel Maia' },
  batata: { name: 'Batata', actor: 'Bernardo Simões' },
  lucinda: { name: 'Mãe Lucinda', actor: 'Vera Holtz' },
  diogenes: { name: 'Diógenes', actor: 'Otávio Augusto' },
  darkson: { name: 'Darkson', actor: 'José Loreto' },
  suelen: { name: 'Suelen', actor: 'Isis Valverde' },
  leandro: { name: 'Leandro', actor: 'Thiago Martins' },
  roni: { name: 'Roni', actor: 'Daniel Rocha' },
  salome: { name: 'Salomé', actor: 'Thalita Carauta' },
  renan: { name: 'Renan Vitória', actor: 'Thomás Aquino' },
  jade: { name: 'Jade', actor: 'Jéssica Ellen' },
};
