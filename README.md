# 🧠 Imolate — Analisador e buscador de seeds Balatro

Ferramenta no navegador para analisar uma seed de **Balatro** ante por ante e caçar seeds com IA evolutiva, usando o RNG exato do jogo (1.0.1o): `pseudohash` + streams nomeadas `pseudoseed` + Tausworthe TW223 do LuaJIT.

**▶ Abrir no navegador:** https://vyg7ujk.github.io/imolate/

## O que faz

- **Analisador estilo The Soul**: seed, deck e desbloqueios do perfil → antes 1–8 com Boss Blind, voucher, tags de skip, fila da loja com edições e pacotes com conteúdo, incluindo The Soul → Joker lendário.
- **Ghost Deck + White Stake** como padrão, com espectrais na loja.
- **Seletor de desbloqueios** dos 150 jokers e 32 vouchers, salvo no navegador. Ajuste ao seu perfil: item bloqueado sorteado é redesenhado no mesmo slot, como no jogo.
- **IA evolutiva** que busca seeds reais de 8 caracteres por objetivo exato: The Soul/lendário, Perkeo, joker-alvo na loja do ante 1, raro, espectral na loja Ghost ou voucher-alvo.
- **Biblioteca de seeds** salva no navegador, com busca e exportação.

## Premissas da rota

A análise mostra a rota sem compras nem rerolls: cada pacote é hipotético e independente, e efeitos de voucher comprado não são aplicados aos antes seguintes. Comprar, rerollar ou usar consumível muda os pools seguintes no jogo.

## Validação

- Vetor do LuaJIT: `randomseed(144)` + 100.000 sorteios → próximo valor exato.
- Seed `DFRU5D52`: primeiro joker do primeiro Buffoon Pack = Foil Blueprint.
- Conferência contra analisador público em 3 seeds: bosses e vouchers dos 8 antes batendo.

Projeto pessoal de fã, sem afiliação com LocalThunk ou Playstack. Algoritmo do LuaJIT sob licença MIT, com atribuição no código.
