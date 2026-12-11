# Akedah Podcast — prompts para regerar as ilustrações

> **Atualização (11/12/2026): o podcast tem um único apresentador, o homem.** A mulher não faz parte do programa.
>
> - As cenas do topo, "Em poucas palavras", Patrocinadores e Contato foram refeitas só com ele, no Google Flow (Nano Banana 3). Para isso, as ilustrações antigas foram usadas como referência, com o pedido de remover a personagem. Os originais estão em `art-source/podcast-solo/`.
> - A personagem aparece apenas em Bastidores, como convidada ao microfone.
> - Ao gerar novas cenas, use só o bloco do "Host 2, the man" abaixo e não inclua a mulher.

## Por que regerar

As ilustrações atuais foram recortadas de cenas prontas, em que os personagens estão misturados com fitas, arcos, estrelas e o fundo. Por isso aparecem:

- **cortes retos**, onde a cena acabava (base da arte de contato, fitas cortadas na borda);
- **sobras do fundo original**, como a cunha marrom ao lado do cabelo;
- **bordas esfumaçadas**, que foram a tentativa de disfarçar as fitas cortadas.

A solução é gerar **só os personagens e objetos, isolados**, com o corpo inteiro dentro do quadro e uma margem em volta. As fitas, ondas e enfeites ficam no site como vetor desenhado em código, que é o mesmo vetor do fundo. Assim nada é cortado e nada fica esfumaçado.

Os retratos da agenda já foram corrigidos direto no vetor do `.ai`. Não precisam ser regerados.

## Como gerar

| | ChatGPT (imagem) | Nano Banana |
|---|---|---|
| Fundo | Peça **fundo transparente**. Se vier com fundo, gere de novo usando a linha do Nano Banana. | **Verde chapado #00FF00**. Ele não faz transparência de forma confiável. |
| Referência | Anexe a imagem indicada em cada prompt. | Anexe a mesma imagem. |
| Tamanho | Paisagem 1536×1024 ou quadrado 1024×1024, na maior qualidade. | 2K, na proporção indicada. |

Dicas:

1. Comece cada imagem em um **chat novo**, com a imagem de referência anexada. Assim o personagem continua o mesmo.
2. Gere de 2 a 4 variações e escolha a que tiver o **contorno mais limpo** e **nada encostando na borda**.
3. Não use upscalers que "adicionam detalhe", porque eles colocam textura de volta.
4. Salve em **PNG** com o nome exato indicado, na pasta `art-source/podcast/` na raiz do projeto.

As imagens de referência estão em `public/akedah/` (`hero.png`, `words.png`, `backstage.png`, `sponsors.png`, `contact.png`, `player.png`).

---

## 1. Bloco de estilo: cole no início de TODOS os prompts

```
Flat vector illustration for a podcast website, keeping exactly the two characters and the drawing style of the attached reference image, but cleaner and sharper.
Style: bold, uniform dark-brown outlines (#3E1C10) of consistent weight; flat cel-shaded colour fills with at most 3 tones per surface; crisp hard edges; looks like a clean Illustrator vector. No gradients, no texture, no grain, no paper effect, no blur, no glow, no soft shadows, no airbrush.
Palette only: cream #FBE6C3, light peach #F7C48E, orange #FE8A2C, deep orange #E55717, burnt orange #C44A0A, chocolate brown #3E1C10, tan #D69A69, plus natural warm skin tones.
Isolated subject only: no background scenery, no ribbons, no swirls, no sound-wave arcs, no stars, no sparkles, no dots, no stripes, no frame, no border, no text, no logo, no watermark.
Composition: the entire subject fits inside the canvas with an empty margin of at least 8% on every side; nothing touches or is cut by the image edges.

Characters (keep them identical to the reference):
- Host 1, the woman: Brazilian woman in her late 20s, long voluminous wavy dark-brown hair with honey-blonde highlights in a loose half-up ponytail, warm tan skin, big joyful smile, small gold hoop earrings, black criss-cross halter top, fine-line floral tattoos (roses and leaves) on both arms, orange over-ear headphones with cream ear cushions.
- Host 2, the man: Brazilian man in his early 30s, short dark curly hair with faded sides, trimmed mustache and short goatee, warm tan skin, friendly open smile, orange over-ear headphones with cream ear cushions, black analog wristwatch on his left wrist.
```

Depois do bloco, cole **uma** das linhas de fundo:

- ChatGPT: `Background: fully transparent (PNG with alpha channel).`
- Nano Banana: `Background: one perfectly flat solid pure green (#00FF00) from edge to edge, with no shadow, no floor and no gradient. Do not use any green on the characters or objects.`

E por fim cole o prompt da cena (abaixo).

---

## 2. As cenas

### `hosts-hero.png`: topo da página inicial
Referência: `hero.png` · Proporção: **3:2 paisagem**

```
Scene: both hosts are seated behind a thick rounded walnut-brown desk top, shown from the waist up. The whole desk top is visible, including both rounded ends and its front edge, with no legs and no floor, so the illustration has a clean, complete bottom edge. Each host speaks into their own vintage orange-and-chrome broadcast microphone on a short desk stand. They are turned toward each other mid-conversation, laughing, gesturing with open hands. The woman is on the left, the man on the right. The man wears a rust-brown button-up shirt with the sleeves rolled up.
```

### `hosts-words.png`: "Em poucas palavras"
Referência: `words.png` · Proporção: **3:2 paisagem**

```
Scene: both hosts sit behind the same thick rounded walnut-brown desk top (fully visible, both rounded ends inside the frame, no legs, no floor), shown from the waist up. They lean toward ONE shared vintage orange broadcast microphone standing in the centre of the desk. Each one gestures with an open palm, as if trading a quick idea, mid-sentence and expressive. The woman is on the left, the man on the right. The man wears a beige overshirt over a rust-red t-shirt.
```

### `backstage.png`: "Bastidores"
Referência: `backstage.png` · Proporção: **1:1 quadrada**

```
Scene: behind the scenes of the podcast studio, as one compact isolated group of objects. On the left, a DSLR camera on a tripod points at the woman, and its small rear screen shows her. In the centre, the woman sits at a walnut-brown desk, talking into a vintage orange microphone. In front on the right, the man adjusts an audio mixer with sliders, knobs and small orange buttons on the desk. A takeaway coffee cup sits on the desk. Behind the man is a square softbox studio light on a stand. Every object is complete inside the frame: the tripod legs, the light stand base and both ends of the desk are visible. No floor and no back wall. The man wears a rust-brown button-up shirt.
```

### `hosts-sponsors.png`: patrocinadores
Referência: `sponsors.png` · Proporção: **3:2 paisagem**

```
Scene: the two hosts shake hands over the thick rounded walnut-brown desk top (fully visible, no legs, no floor), shown from the waist up, smiling at each other. The handshake sits EXACTLY at the horizontal centre of the image. Just behind the clasped hands stands a small tan cylindrical podium holding a vintage orange microphone. The woman is on the left, the man on the right. The man wears a beige overshirt over a rust-red t-shirt.
```

> A posição central do aperto de mão importa: no site as duas metades da imagem deslizam uma em direção à outra até se encontrarem nesse ponto.

### `hosts-contact.png`: "Vamos conversar?"
Referência: `contact.png` · Proporção: **3:2 paisagem**

```
Scene: the hosts sit behind the thick rounded walnut-brown desk top (fully visible, no legs, no floor), shown from the waist up. The woman, on the left, holds a large cream speech bubble with three dark dots in front of her chest and smiles. The man, on the right, talks into a vintage orange microphone with one hand raised in an open gesture. Floating above and between them: a cream paper envelope and two small chat bubbles with three dots, one orange and one cream. All of these are complete and clear of the edges. The man wears a rust-orange jacket over a cream t-shirt.
```

### `guest-avatar.png`: foto do convidado (círculo)
Referência: `player.png` (o retrato no card da direita) · Proporção: **1:1 quadrada**

```
Scene: head-and-shoulders portrait of Host 2, the man, alone, in a three-quarter view with a warm smile and no headphones. He wears a rust-brown button-up shirt. Centred, with the whole head inside the central 70% of the canvas, because it will be cropped into a circle.
```

### `tv-poster.png`: tela da TV (opcional)
Referência: `player.png` (a cena dentro da TV) · Proporção: **16:9** (Nano Banana) ou **3:2** (ChatGPT)

Esta é a única imagem **com fundo**, porque preenche a tela da TV. Não use as linhas de fundo transparente ou verde nela.

```
Scene: both hosts seated at the walnut-brown desk with their vintage microphones and two cream mugs, talking and laughing, seen from the front. Background: a warm dark-brown studio backdrop with large, simple flat orange wave shapes. Keep the centre of the image calm, because a round play button will sit in the middle. Same flat vector style; this image fills the whole canvas edge to edge.
```

---

## 3. Depois de gerar

1. Salve os arquivos em `art-source/podcast/` com os nomes acima: `hosts-hero.png`, `hosts-words.png`, `backstage.png`, `hosts-sponsors.png`, `hosts-contact.png`, `guest-avatar.png` e, se quiser, `tv-poster.png`.
2. Me avise. Eu rodo `python tools/podcast-art/process_art.py`, que:
   - remove o fundo (transparente ou verde) com borda nítida, só o anti-alias do traço e sem degradê;
   - limpa o verde que vaza nas bordas;
   - apara a imagem e salva em `public/akedah/art/*.webp`.
3. Em seguida eu desenho as fitas laranja em vetor no site, com o mesmo gradiente do fundo, passando atrás dos personagens. Depois reposiciono as cenas e confiro em todas as larguras de tela.

### Opcional: vetor de verdade (SVG)
Se quiser os personagens em vetor editável, abra o PNG no Illustrator e use **Image Trace** com estes ajustes:

- Modo: Color
- Paleta: Limited
- Cores: 16–24
- Paths: 75%
- Corners: 50%
- Noise: 8 px
- Método: Abutting

Depois clique em Expand e exporte como SVG. O site aceita SVG no lugar do WebP sem mudanças.
