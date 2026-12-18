"use strict";
/* Testes do motor exato de seeds (Balatro 1.0.1f).
   Vetores conferidos contra casos públicos conhecidos e contra
   o analisador The Soul (SpectralPack) na seed MAXPALAR. */
const test = require("node:test");
const assert = require("node:assert/strict");
const { LuaRandom, analyze, fmtCard } = require("./script.js");

const GHOST = { spectralRate: 2, startingConsumables: ["c_hex"] };

test("LuaJIT TW223: randomseed(144), 100000 sorteios", () => {
  const rng = new LuaRandom(144);
  for (let i = 0; i < 100000; i++) rng.random();
  assert.equal(rng.random(), 0.587154017020378);
});

test("DFRU5D52: primeiro joker do primeiro Buffoon Pack é Foil Blueprint", () => {
  const ante1 = analyze("DFRU5D52", {})[0];
  const buffoon = ante1.shops
    .flatMap((shop) => shop.packs)
    .find((pack) => pack.name.includes("Buffoon"));
  assert.ok(buffoon, "ante 1 deve ter um Buffoon Pack");
  assert.equal(fmtCard(buffoon.contents[0]), "Foil Blueprint");
});

test("ALEEB no Ghost Deck, ante 1", () => {
  const ante1 = analyze("ALEEB", GHOST)[0];
  assert.equal(ante1.boss, "The Window");
  assert.equal(ante1.voucher, "Magic Trick");
  assert.deepEqual(ante1.tags, ["Speed Tag", "Speed Tag"]);
  assert.equal(fmtCard(ante1.queue[0]), "Trading Card");
  assert.equal(fmtCard(ante1.queue[1]), "Rocket");
});

test("MAXPALAR no Ghost Deck, ante 1 (conferido com o The Soul)", () => {
  const ante1 = analyze("MAXPALAR", GHOST)[0];
  assert.equal(ante1.boss, "The Club");
  assert.equal(ante1.voucher, "Hieroglyph");
  assert.deepEqual(ante1.tags, ["Rare Tag", "Foil Tag"]);
  assert.equal(fmtCard(ante1.queue[0]), "Flash Card");
});

test("MAXPALAR fila completa igual ao The Soul (Credit Card repete)", () => {
  const ante1 = analyze("MAXPALAR", {...GHOST, cardsPerAnte:[15]})[0];
  assert.deepEqual(ante1.queue.map(fmtCard), [
    "Flash Card","Joker","Mad Joker","Runner","Golden Joker","Credit Card",
    "Reserved Parking","Credit Card","Madness","Supernova","The Hierophant",
    "Riff-raff","Smiley Face","Blackboard","The Empress"
  ]);
});
