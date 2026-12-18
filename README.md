# 🧠 Imolate — Analisador e buscador de seeds Balatro

Ferramenta no navegador para analisar uma seed de **Balatro** ante por ante e caçar seeds com IA evolutiva, usando o RNG exato do jogo (1.0.1o): `pseudohash` + streams nomeadas `pseudoseed` + Tausworthe TW223 do LuaJIT.

**▶ Abrir no navegador:** https://vyg7ujk.github.io/imolate/

## O que faz

- **Analisador estilo The Soul**: seed, deck e desbloqueios do perfil → antes 1–8 com Boss Blind, voucher, tags de skip, fila da loja com edições e pacotes com conteúdo, incluindo The Soul → Joker lendário.
- **Ghost Deck + White Stake** como padrão, com espectrais na loja.
- **Seletor de desbloqueios** dos 150 jokers e 32 vouchers, salvo no navegador. Ajuste ao seu perfil: item bloqueado sorteado é redesenhado no mesmo slot, como no jogo.
- **IA evolutiva** que busca seeds reais de 8 caracteres por objetivo exato: The Soul/lendário, Perkeo, joker-alvo, voucher-alvo e ante-alvo (1–8) digitados pelo usuário — os objetivos valem até o ante-alvo, inclusive — além de raro e espectral na loja Ghost.
- **Biblioteca de seeds** salva no navegador, com busca e exportação.
- **Sprites locais do usuário** (opcional): em “Usar meus sprites (local)”, imagens do próprio usuário são casadas com os itens pelo nome do arquivo (ex.: `j_blueprint.png`, `blueprint.png` ou `Blueprint.png`), ou as sprite sheets inteiras dele (`Jokers.png`, `Tarots.png`, `Vouchers.png`, `tags.png`, `BlindChips.png`, `Enhancers.png`, `Editions.png`, `8BitDeck.png`, `stickers.png`) são fatiadas localmente no navegador dele pelas posições de grade de cada item; substituem as fotinhas originais onde há correspondência. Ficam salvas só no navegador dele (IndexedDB), nunca são enviadas a servidor nenhum e não fazem parte do projeto/repo; o botão “Remover meus sprites” volta às fotinhas originais.

## Premissas da rota

A análise mostra a rota sem compras nem rerolls: cada pacote é hipotético e independente, e efeitos de voucher comprado não são aplicados aos antes seguintes. Comprar, rerollar ou usar consumível muda os pools seguintes no jogo.

## Validação

- Vetor do LuaJIT: `randomseed(144)` + 100.000 sorteios → próximo valor exato.
- Seed `DFRU5D52`: primeiro joker do primeiro Buffoon Pack = Foil Blueprint.
- Conferência contra analisador público em 3 seeds: bosses e vouchers dos 8 antes batendo.

Projeto pessoal de fã, sem afiliação com LocalThunk ou Playstack. Algoritmo do LuaJIT sob licença MIT, com atribuição no código.

## Créditos

Visual e conceito inspirados no [The Soul](https://spectralpack.github.io/TheSoul/), analisador de seeds do [SpectralPack](https://github.com/SpectralPack) — obrigado por abrir o caminho da análise de seeds de Balatro. Projeto de fã, sem afiliação com o SpectralPack, com a LocalThunk ou com a Playstack; o código é original, sem cópia de código, imagens ou fontes do The Soul. As fotinhas das cartas são ícones originais em SVG gerados por código (paleta e símbolo determinísticos a partir da chave/nome de cada item: rostinho de palhaço para jokers, símbolo de tarô, planeta, fantasma espectral, ticket de voucher, ficha de boss, etiqueta de tag e envelope de pacote), sem arte, sprites ou fontes do jogo ou do The Soul. Edições (Foil/Holographic/Polychrome/Negative) e selos são efeitos em CSS.
