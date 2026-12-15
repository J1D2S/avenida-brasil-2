# Avenida Brasil 2

Landing page editorial em React e Vite. Requer Node.js 20.19+ ou 22.12+.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

## Atualizar o conteúdo

| Arquivo | O que configurar |
| --- | --- |
| `src/data/media.js` | Logo oficial, MP4 do teaser, URL oficial do Globoplay, mês e horário de estreia. Atualize `confirmed` após a confirmação da data. |
| `src/data/characters.js` | Fotos de 2012 e 2027 em `past` e `current` para os seis comparadores. |
| `src/data/editorial.js` | Fotografias dos núcleos e depoimentos. Em `curiosities`, cada card usa `title` e `image`. Acrescente `text` para exibir um texto ou `video` para reproduzir um MP4. |

Coloque arquivos locais em `public/` e use caminhos relativos a essa pasta, como `videos/teaser/oficial.mp4`. Cada foto recebe `src`, `alt` e, opcionalmente, `position`. Para incluir uma versão reduzida, preencha `small` e `widths` com as larguras reais da imagem menor e da maior, nessa ordem.

A abertura usa três retratos em painéis individuais. As cinco fotos fornecidas foram preservadas em `fotos/` e as versões redimensionadas usadas pelo site ficam em `public/images/editorial/`. Ainda faltam o logo, o teaser, os vídeos verticais, a URL do Globoplay, a confirmação da estreia, as fotos de 2012 e os retratos restantes. Os componentes exibem o estado correspondente até a mídia ser cadastrada.
