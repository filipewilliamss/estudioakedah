# Akedah Podcast — conteúdo do YouTube

Tudo o que vem do YouTube fica num só arquivo: `src/components/podcast/util.ts`.

| O quê | Onde | Hoje |
|---|---|---|
| Canal contado (inscritos, botão "Inscrever-se") | `PODCAST_CHANNEL` | @PodcastAkedah |
| Episódio da TV e do bloco "Neste episódio" | `FEATURED` | #161, ao vivo, com Letícia Silva |
| Foto do convidado | `FEATURED.guest.photo` | `public/akedah/photos/leticia-silva.webp` |
| Imagem da tela da TV | `FEATURED.poster` | foto de estúdio da mesma gravação |
| Cards de "Cortes do canal" | `CUTS` | três vídeos do quadro "Em Poucas Palavras" |

Para trocar o episódio, mude `FEATURED.videoId`, o nome, a foto, o texto e o link do convidado. Para trocar os cortes, mude os `videoId` em `CUTS`. As miniaturas são carregadas do próprio YouTube.

Observação: os botões gerais do site ("Ver cortes no YouTube", ícone do YouTube no menu) ainda apontam para `YOUTUBE` (@EstudioAkedah), que hoje não tem vídeos. Defina qual canal é o oficial e ajuste as duas constantes.

## Ligar o contador de inscritos e curtidas

Sem chave, o site mostra os números salvos em `FEATURED.fallbackStats`, tirados do canal em 06/12/2026: 446 inscritos e 20 curtidas no episódio. Para os números ao vivo:

1. No [Google Cloud Console](https://console.cloud.google.com/), crie um projeto, ative a **YouTube Data API v3** e crie uma **chave de API**.
2. Restrinja a chave:
   - **Restrições de aplicativo:** sites (referenciadores HTTP), com os domínios do site, por exemplo `estudioakedah.lovable.app/*` e o domínio definitivo.
   - **Restrições de API:** somente YouTube Data API v3.
3. Adicione a variável `VITE_YOUTUBE_API_KEY=<sua chave>` ao ambiente do site (`.env` ou as variáveis do Lovable) e publique de novo.

O site busca os inscritos do canal e as curtidas do episódio em destaque uma vez por visita. Se a chamada falhar, continua mostrando os números salvos. O YouTube arredonda a contagem pública de inscritos.
