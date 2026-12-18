
/* Imolate v2 — motor exato de seeds do Balatro 1.0.1o (implementação original).
   RNG: pseudohash/pseudoseed públicos + Tausworthe TW223 do LuaJIT
   (algoritmo do LuaJIT, licença MIT — adaptado aqui em JavaScript original).
   Tabelas de pools/ordem conferidas com a referência MIT Forkei/BalatroAI.
   Nomes de cartas são fatos do jogo. Sem código do TheSoul/Blueprint/Immolate. */
"use strict";
const DATA={"JOKERS":[["j_joker","Joker",1,2,true,true],["j_greedy_joker","Greedy Joker",1,5,true,false],["j_lusty_joker","Lusty Joker",1,5,true,false],["j_wrathful_joker","Wrathful Joker",1,5,true,false],["j_gluttenous_joker","Gluttonous Joker",1,5,true,false],["j_jolly","Jolly Joker",1,3,true,false],["j_zany","Zany Joker",1,4,true,false],["j_mad","Mad Joker",1,4,true,false],["j_crazy","Crazy Joker",1,4,true,false],["j_droll","Droll Joker",1,4,true,false],["j_sly","Sly Joker",1,3,true,false],["j_wily","Wily Joker",1,4,true,false],["j_clever","Clever Joker",1,4,true,false],["j_devious","Devious Joker",1,4,true,false],["j_crafty","Crafty Joker",1,4,true,false],["j_half","Half Joker",1,5,true,false],["j_stencil","Joker Stencil",2,8,true,false],["j_four_fingers","Four Fingers",2,7,true,false],["j_mime","Mime",2,5,true,false],["j_credit_card","Credit Card",1,1,true,false],["j_ceremonial","Ceremonial Dagger",2,6,true,false],["j_banner","Banner",1,5,true,false],["j_mystic_summit","Mystic Summit",1,5,true,false],["j_marble","Marble Joker",2,6,true,false],["j_loyalty_card","Loyalty Card",2,5,true,false],["j_8_ball","8 Ball",1,5,true,false],["j_misprint","Misprint",1,4,true,false],["j_dusk","Dusk",2,5,true,false],["j_raised_fist","Raised Fist",1,5,true,false],["j_chaos","Chaos the Clown",1,4,true,false],["j_fibonacci","Fibonacci",2,8,true,false],["j_steel_joker","Steel Joker",2,7,true,false],["j_scary_face","Scary Face",1,4,true,false],["j_abstract","Abstract Joker",1,4,true,false],["j_delayed_grat","Delayed Gratification",1,4,true,false],["j_hack","Hack",2,6,true,false],["j_pareidolia","Pareidolia",2,5,true,false],["j_gros_michel","Gros Michel",1,5,true,false],["j_even_steven","Even Steven",1,4,true,false],["j_odd_todd","Odd Todd",1,4,true,false],["j_scholar","Scholar",1,4,true,false],["j_business","Business Card",1,4,true,false],["j_supernova","Supernova",1,5,true,false],["j_ride_the_bus","Ride the Bus",1,6,true,false],["j_space","Space Joker",2,5,true,false],["j_egg","Egg",1,4,true,false],["j_burglar","Burglar",2,6,true,false],["j_blackboard","Blackboard",2,6,true,false],["j_runner","Runner",1,5,true,false],["j_ice_cream","Ice Cream",1,5,true,false],["j_dna","DNA",3,8,true,false],["j_splash","Splash",1,3,true,false],["j_blue_joker","Blue Joker",1,5,true,false],["j_sixth_sense","Sixth Sense",2,6,true,false],["j_constellation","Constellation",2,6,true,false],["j_hiker","Hiker",2,5,true,false],["j_faceless","Faceless Joker",1,4,true,false],["j_green_joker","Green Joker",1,4,true,false],["j_superposition","Superposition",1,4,true,false],["j_todo_list","To Do List",1,4,true,false],["j_cavendish","Cavendish",1,4,true,false],["j_card_sharp","Card Sharp",2,6,true,false],["j_red_card","Red Card",1,5,true,false],["j_madness","Madness",2,7,true,false],["j_square","Square Joker",1,4,true,false],["j_seance","Seance",2,6,true,false],["j_riff_raff","Riff-raff",1,6,true,false],["j_vampire","Vampire",2,7,true,false],["j_shortcut","Shortcut",2,7,true,false],["j_hologram","Hologram",2,7,true,false],["j_vagabond","Vagabond",3,8,true,false],["j_baron","Baron",3,8,true,false],["j_cloud_9","Cloud 9",2,7,true,false],["j_rocket","Rocket",2,6,true,false],["j_obelisk","Obelisk",3,8,true,false],["j_midas_mask","Midas Mask",2,7,true,false],["j_luchador","Luchador",2,5,true,false],["j_photograph","Photograph",1,5,true,false],["j_gift","Gift Card",2,6,true,false],["j_turtle_bean","Turtle Bean",2,6,true,false],["j_erosion","Erosion",2,6,true,false],["j_reserved_parking","Reserved Parking",1,6,true,false],["j_mail","Mail-In Rebate",1,4,true,false],["j_to_the_moon","To the Moon",2,5,true,false],["j_hallucination","Hallucination",1,4,true,false],["j_fortune_teller","Fortune Teller",1,6,true,false],["j_juggler","Juggler",1,4,true,false],["j_drunkard","Drunkard",1,4,true,false],["j_stone","Stone Joker",2,6,true,false],["j_golden","Golden Joker",1,6,true,false],["j_lucky_cat","Lucky Cat",2,6,true,false],["j_baseball","Baseball Card",3,8,true,false],["j_bull","Bull",2,6,true,false],["j_diet_cola","Diet Cola",2,6,true,false],["j_trading","Trading Card",2,6,true,false],["j_flash","Flash Card",2,5,true,false],["j_popcorn","Popcorn",1,5,true,false],["j_trousers","Spare Trousers",2,6,true,false],["j_ancient","Ancient Joker",3,8,true,false],["j_ramen","Ramen",2,6,true,false],["j_walkie_talkie","Walkie Talkie",1,4,true,false],["j_selzer","Seltzer",2,6,true,false],["j_castle","Castle",2,6,true,false],["j_smiley","Smiley Face",1,4,true,false],["j_campfire","Campfire",3,9,true,false],["j_ticket","Golden Ticket",1,5,false,false],["j_mr_bones","Mr. Bones",2,5,false,false],["j_acrobat","Acrobat",2,6,false,false],["j_sock_and_buskin","Sock and Buskin",2,6,false,false],["j_swashbuckler","Swashbuckler",1,4,false,false],["j_troubadour","Troubadour",2,6,false,false],["j_certificate","Certificate",2,6,false,false],["j_smeared","Smeared Joker",2,7,false,false],["j_throwback","Throwback",2,6,false,false],["j_hanging_chad","Hanging Chad",1,4,false,false],["j_rough_gem","Rough Gem",2,7,false,false],["j_bloodstone","Bloodstone",2,7,false,false],["j_arrowhead","Arrowhead",2,7,false,false],["j_onyx_agate","Onyx Agate",2,7,false,false],["j_glass","Glass Joker",2,6,false,false],["j_ring_master","Showman",2,5,false,false],["j_flower_pot","Flower Pot",2,6,false,false],["j_blueprint","Blueprint",3,10,false,false],["j_wee","Wee Joker",3,8,false,false],["j_merry_andy","Merry Andy",2,7,false,false],["j_oops","Oops! All 6s",2,4,false,false],["j_idol","The Idol",2,6,false,false],["j_seeing_double","Seeing Double",2,6,false,false],["j_matador","Matador",2,7,false,false],["j_hit_the_road","Hit the Road",3,8,false,false],["j_duo","The Duo",3,8,false,false],["j_trio","The Trio",3,8,false,false],["j_family","The Family",3,8,false,false],["j_order","The Order",3,8,false,false],["j_tribe","The Tribe",3,8,false,false],["j_stuntman","Stuntman",3,7,false,false],["j_invisible","Invisible Joker",3,8,false,false],["j_brainstorm","Brainstorm",3,10,false,false],["j_satellite","Satellite",2,6,false,false],["j_shoot_the_moon","Shoot the Moon",1,5,false,false],["j_drivers_license","Driver's License",3,7,false,false],["j_cartomancer","Cartomancer",2,6,false,false],["j_astronomer","Astronomer",2,8,false,false],["j_burnt","Burnt Joker",3,8,false,false],["j_bootstraps","Bootstraps",2,7,false,false],["j_caino","Canio",4,20,false,false],["j_triboulet","Triboulet",4,20,false,false],["j_yorick","Yorick",4,20,false,false],["j_chicot","Chicot",4,20,false,false],["j_perkeo","Perkeo",4,20,false,false]],"TAROTS":[["c_fool","The Fool",0,3,false,false],["c_magician","The Magician",0,3,false,false],["c_high_priestess","The High Priestess",0,3,false,false],["c_empress","The Empress",0,3,false,false],["c_emperor","The Emperor",0,3,false,false],["c_heirophant","The Hierophant",0,3,false,false],["c_lovers","The Lovers",0,3,false,false],["c_chariot","The Chariot",0,3,false,false],["c_justice","Justice",0,3,false,false],["c_hermit","The Hermit",0,3,false,false],["c_wheel_of_fortune","The Wheel of Fortune",0,3,false,false],["c_strength","Strength",0,3,false,false],["c_hanged_man","The Hanged Man",0,3,false,false],["c_death","Death",0,3,false,false],["c_temperance","Temperance",0,3,false,false],["c_devil","The Devil",0,3,false,false],["c_tower","The Tower",0,3,false,false],["c_star","The Star",0,3,false,false],["c_moon","The Moon",0,3,false,false],["c_sun","The Sun",0,3,false,false],["c_judgement","Judgement",0,3,false,false],["c_world","The World",0,3,false,false]],"PLANETS":[["c_mercury","Mercury",0,3,false,false],["c_venus","Venus",0,3,false,false],["c_earth","Earth",0,3,false,false],["c_mars","Mars",0,3,false,false],["c_jupiter","Jupiter",0,3,false,false],["c_saturn","Saturn",0,3,false,false],["c_uranus","Uranus",0,3,false,false],["c_neptune","Neptune",0,3,false,false],["c_pluto","Pluto",0,3,false,false],["c_planet_x","Planet X",0,3,false,false],["c_ceres","Ceres",0,3,false,false],["c_eris","Eris",0,3,false,false]],"SPECTRALS":[["c_familiar","Familiar",0,4,false,false],["c_grim","Grim",0,4,false,false],["c_incantation","Incantation",0,4,false,false],["c_talisman","Talisman",0,4,false,false],["c_aura","Aura",0,4,false,false],["c_wraith","Wraith",0,4,false,false],["c_sigil","Sigil",0,4,false,false],["c_ouija","Ouija",0,4,false,false],["c_ectoplasm","Ectoplasm",0,4,false,false],["c_immolate","Immolate",0,4,false,false],["c_ankh","Ankh",0,4,false,false],["c_deja_vu","Deja Vu",0,4,false,false],["c_hex","Hex",0,4,false,false],["c_trance","Trance",0,4,false,false],["c_medium","Medium",0,4,false,false],["c_cryptid","Cryptid",0,4,false,false],["c_soul","The Soul",0,4,false,false],["c_black_hole","Black Hole",0,4,false,false]],"VOUCHERS":[["v_overstock_norm","Overstock",0,10,true,false],["v_overstock_plus","Overstock Plus",0,10,false,false],["v_clearance_sale","Clearance Sale",0,10,true,false],["v_liquidation","Liquidation",0,10,false,false],["v_hone","Hone",0,10,true,false],["v_glow_up","Glow Up",0,10,false,false],["v_reroll_surplus","Reroll Surplus",0,10,true,false],["v_reroll_glut","Reroll Glut",0,10,false,false],["v_crystal_ball","Crystal Ball",0,10,true,false],["v_omen_globe","Omen Globe",0,10,false,false],["v_telescope","Telescope",0,10,true,false],["v_observatory","Observatory",0,10,false,false],["v_grabber","Grabber",0,10,true,false],["v_nacho_tong","Nacho Tong",0,10,false,false],["v_wasteful","Wasteful",0,10,true,false],["v_recyclomancy","Recyclomancy",0,10,false,false],["v_tarot_merchant","Tarot Merchant",0,10,true,false],["v_tarot_tycoon","Tarot Tycoon",0,10,false,false],["v_planet_merchant","Planet Merchant",0,10,true,false],["v_planet_tycoon","Planet Tycoon",0,10,false,false],["v_seed_money","Seed Money",0,10,true,false],["v_money_tree","Money Tree",0,10,false,false],["v_blank","Blank",0,10,true,false],["v_antimatter","Antimatter",0,10,false,false],["v_magic_trick","Magic Trick",0,10,true,false],["v_illusion","Illusion",0,10,false,false],["v_hieroglyph","Hieroglyph",0,10,true,false],["v_petroglyph","Petroglyph",0,10,false,false],["v_directors_cut","Director's Cut",0,10,true,false],["v_retcon","Retcon",0,10,false,false],["v_paint_brush","Paint Brush",0,10,true,false],["v_palette","Palette",0,10,false,false]],"ENHANCEMENTS":[["m_bonus","Bonus",0,0,false,false],["m_mult","Mult",0,0,false,false],["m_wild","Wild Card",0,0,false,false],["m_glass","Glass Card",0,0,false,false],["m_steel","Steel Card",0,0,false,false],["m_stone","Stone Card",0,0,false,false],["m_gold","Gold Card",0,0,false,false],["m_lucky","Lucky Card",0,0,false,false]],"BLINDS":[["bl_hook","The Hook",1,false],["bl_ox","The Ox",6,false],["bl_house","The House",2,false],["bl_wall","The Wall",2,false],["bl_wheel","The Wheel",2,false],["bl_arm","The Arm",2,false],["bl_club","The Club",1,false],["bl_fish","The Fish",2,false],["bl_psychic","The Psychic",1,false],["bl_goad","The Goad",1,false],["bl_water","The Water",2,false],["bl_window","The Window",1,false],["bl_manacle","The Manacle",1,false],["bl_eye","The Eye",3,false],["bl_mouth","The Mouth",2,false],["bl_plant","The Plant",4,false],["bl_serpent","The Serpent",5,false],["bl_pillar","The Pillar",1,false],["bl_needle","The Needle",2,false],["bl_head","The Head",1,false],["bl_tooth","The Tooth",3,false],["bl_flint","The Flint",2,false],["bl_mark","The Mark",2,false],["bl_final_acorn","Amber Acorn",10,true],["bl_final_leaf","Verdant Leaf",10,true],["bl_final_vessel","Violet Vessel",10,true],["bl_final_heart","Crimson Heart",10,true],["bl_final_bell","Cerulean Bell",10,true]],"TAGS":[["tag_uncommon","Uncommon Tag",0],["tag_rare","Rare Tag",0],["tag_negative","Negative Tag",2],["tag_foil","Foil Tag",0],["tag_holo","Holographic Tag",0],["tag_polychrome","Polychrome Tag",0],["tag_investment","Investment Tag",0],["tag_voucher","Voucher Tag",0],["tag_boss","Boss Tag",0],["tag_standard","Standard Tag",2],["tag_charm","Charm Tag",0],["tag_meteor","Meteor Tag",2],["tag_buffoon","Buffoon Tag",2],["tag_handy","Handy Tag",2],["tag_garbage","Garbage Tag",2],["tag_ethereal","Ethereal Tag",2],["tag_coupon","Coupon Tag",0],["tag_double","Double Tag",0],["tag_juggle","Juggle Tag",0],["tag_d_six","D6 Tag",0],["tag_top_up","Top-up Tag",2],["tag_skip","Speed Tag",0],["tag_orbital","Orbital Tag",2],["tag_economy","Economy Tag",0]]};
const byKey={}; const SET_CENTERS={};
for(const k in DATA){SET_CENTERS[k]=[];for(const c of DATA[k]){const o={key:c[0],name:c[1],rarity:c[2],cost:c[3],unlocked:c[4],discovered:c[5],set:k};byKey[c[0]]=o;SET_CENTERS[k].push(o);}}
const NAME_KEYS={};for(const k in byKey){(NAME_KEYS[byKey[k].name]=NAME_KEYS[byKey[k].name]||[]).push(k);}
function pseudohash(str){let num=1;for(let i=str.length;i>=1;i--){const x=(1.1239285023/num)*str.charCodeAt(i-1)*Math.PI+Math.PI*i;num=x-Math.floor(x);}return num;}
function round13(x){return Number.isFinite(x)?Number(x.toFixed(13)):x;}
const TW=[[63,31,18],[58,19,28],[55,24,7],[47,21,8]];
const MASK=(1n<<64n)-1n;
const _dv=new DataView(new ArrayBuffer(8));
function doubleBits(d){_dv.setFloat64(0,d);return _dv.getBigUint64(0);}
function bitsDouble(b){_dv.setBigUint64(0,b&MASK);return _dv.getFloat64(0);}
class LuaRandom{
  constructor(seed){this.u=[];let r=0x11090601;let d=seed;
    for(let i=0;i<4;i++){const m=1n<<BigInt(r&255);r>>=8;d=d*Math.PI+Math.E;let bits=doubleBits(d);if(bits<m)bits+=m;this.u.push(bits&MASK);}
    for(let i=0;i<10;i++)this.step();}
  step(){let r=0n;for(let i=0;i<4;i++){const k=TW[i][0],q=TW[i][1],s=TW[i][2];let z=this.u[i];
    z=((((z<<BigInt(q))&MASK)^z)>>BigInt(k-s))^(((z&(MASK<<BigInt(64-k)))<<BigInt(s))&MASK);z&=MASK;r^=z;this.u[i]=z;}return r;}
  random(){return bitsDouble((this.step()&0x000fffffffffffffn)|0x3ff0000000000000n)-1;}
  randint(lo,hi){return Math.floor(this.random()*((hi-lo)+1))+lo;}
}
class BalatroRng{
  constructor(seed){this.seed=seed;this.hashed=pseudohash(seed);this.streams=new Map();}
  pseudoseed(key){if(!this.streams.has(key))this.streams.set(key,pseudohash(key+this.seed));
    let s=Math.abs(round13((2.134453429141+this.streams.get(key)*1.72431234)%1));
    this.streams.set(key,s);return (s+this.hashed)/2;}
  random(key){return new LuaRandom(this.pseudoseed(key)).random();}
  randint(key,lo,hi){return new LuaRandom(this.pseudoseed(key)).randint(lo,hi);}
}
const BOOSTERS=[["p_arcana_normal_1","Arcana Pack","Arcana",1],["p_arcana_normal_2","Arcana Pack","Arcana",1],["p_arcana_normal_3","Arcana Pack","Arcana",1],["p_arcana_normal_4","Arcana Pack","Arcana",1],["p_arcana_jumbo_1","Jumbo Arcana Pack","Arcana",1],["p_arcana_jumbo_2","Jumbo Arcana Pack","Arcana",1],["p_arcana_mega_1","Mega Arcana Pack","Arcana",.25],["p_arcana_mega_2","Mega Arcana Pack","Arcana",.25],["p_celestial_normal_1","Celestial Pack","Celestial",1],["p_celestial_normal_2","Celestial Pack","Celestial",1],["p_celestial_normal_3","Celestial Pack","Celestial",1],["p_celestial_normal_4","Celestial Pack","Celestial",1],["p_celestial_jumbo_1","Jumbo Celestial Pack","Celestial",1],["p_celestial_jumbo_2","Jumbo Celestial Pack","Celestial",1],["p_celestial_mega_1","Mega Celestial Pack","Celestial",.25],["p_celestial_mega_2","Mega Celestial Pack","Celestial",.25],["p_standard_normal_1","Standard Pack","Standard",1],["p_standard_normal_2","Standard Pack","Standard",1],["p_standard_normal_3","Standard Pack","Standard",1],["p_standard_normal_4","Standard Pack","Standard",1],["p_standard_jumbo_1","Jumbo Standard Pack","Standard",1],["p_standard_jumbo_2","Jumbo Standard Pack","Standard",1],["p_standard_mega_1","Mega Standard Pack","Standard",.25],["p_standard_mega_2","Mega Standard Pack","Standard",.25],["p_buffoon_normal_1","Buffoon Pack","Buffoon",.6],["p_buffoon_normal_2","Buffoon Pack","Buffoon",.6],["p_buffoon_jumbo_1","Jumbo Buffoon Pack","Buffoon",.6],["p_buffoon_mega_1","Mega Buffoon Pack","Buffoon",.15],["p_spectral_normal_1","Spectral Pack","Spectral",.3],["p_spectral_normal_2","Spectral Pack","Spectral",.3],["p_spectral_jumbo_1","Jumbo Spectral Pack","Spectral",.3],["p_spectral_mega_1","Mega Spectral Pack","Spectral",.07]].map(a=>({key:a[0],name:a[1],kind:a[2],weight:a[3]}));
const VOUCHER_REQUIRES={v_overstock_plus:"v_overstock_norm",v_liquidation:"v_clearance_sale",v_glow_up:"v_hone",v_reroll_glut:"v_reroll_surplus",v_omen_globe:"v_crystal_ball",v_observatory:"v_telescope",v_nacho_tong:"v_grabber",v_recyclomancy:"v_wasteful",v_tarot_tycoon:"v_tarot_merchant",v_planet_tycoon:"v_planet_merchant",v_money_tree:"v_seed_money",v_antimatter:"v_blank",v_illusion:"v_magic_trick",v_petroglyph:"v_hieroglyph",v_retcon:"v_directors_cut",v_palette:"v_paint_brush"};
const ENH_GATES={j_steel_joker:"m_steel",j_stone:"m_stone",j_lucky_cat:"m_lucky",j_ticket:"m_gold",j_glass:"m_glass"};
const SOFTLOCK={c_planet_x:1,c_ceres:1,c_eris:1};
function packSize(key,kind){const big=key.includes("jumbo")||key.includes("mega");if(kind==="Spectral"||kind==="Buffoon")return big?4:2;return big?5:3;}
class Ctx{
  constructor(opts){opts=opts||{};this.ante=1;this.used=new Set();this.ownedNames=new Set();
    this.initialVouchers=opts.initialVouchers||[];this.usedVouchers=new Set(this.initialVouchers);
    this.tier2Base=new Set(this.initialVouchers);this.shopVoucherCards=[];
    this.locked=new Set(opts.locked||[]);this.bossesUsed={};for(const b of DATA.BLINDS)this.bossesUsed[b[0]]=0;
    this.firstBuffoon=false;
    this.rates={Joker:20,Tarot:opts.tarotRate||4,Planet:opts.planetRate||4,Base:0,Spectral:opts.spectralRate||0};
    this.deckEnhancements=new Set();}
  cloneUsed(){const c=Object.create(Object.getPrototypeOf(this));Object.assign(c,this);c.used=new Set(this.used);return c;}
}
function mark(ctx,key){const c=byKey[key];if(!c){ctx.used.add(key);return;}for(const k of NAME_KEYS[c.name])ctx.used.add(k);}
function unmark(ctx,key){const c=byKey[key];if(!c){ctx.used.delete(key);return;}if(ctx.ownedNames.has(c.name))return;for(const k of NAME_KEYS[c.name])ctx.used.delete(k);}
function cull(ctx,c){
  if(ctx.used.has(c.key))return false;
  const lockable=c.set==="JOKERS"||c.set==="VOUCHERS";
  if(lockable&&ctx.locked.has(c.key)&&c.rarity!==4)return false;
  let add=true;
  if(c.set==="VOUCHERS")add=!ctx.usedVouchers.has(c.key)&&(!VOUCHER_REQUIRES[c.key]||ctx.tier2Base.has(VOUCHER_REQUIRES[c.key]))&&!ctx.shopVoucherCards.includes(c.key);
  else if(c.set==="PLANETS"&&SOFTLOCK[c.key])add=false;
  else if(ENH_GATES[c.key])add=ctx.deckEnhancements.has(ENH_GATES[c.key]);
  if(c.name==="Black Hole"||c.name==="The Soul")add=false;
  if(c.key==="j_cavendish")add=false;
  return add;
}
function poolFor(rng,ctx,type,append,legendary){
  let pool,key;
  if(type==="Joker"){
    const roll=rng.random("rarity"+ctx.ante+append);
    const r=legendary?4:roll>0.95?3:roll>0.7?2:1;
    pool=SET_CENTERS.JOKERS.filter(c=>c.rarity===r).map(c=>cull(ctx,c)?c.key:null);
    key="Joker"+r+(legendary?"":append);
  }else if(type==="Tag"){
    pool=DATA.TAGS.map(t=>(t[2]===0||t[2]<=ctx.ante)?t[0]:null);key="Tag"+append;
  }else{
    const set={Tarot:"TAROTS",Planet:"PLANETS",Spectral:"SPECTRALS",Voucher:"VOUCHERS",Enhanced:"ENHANCEMENTS"}[type];
    pool=SET_CENTERS[set].map(c=>type==="Enhanced"?c.key:(cull(ctx,c)?c.key:null));
    key=type+append;
  }
  if(pool.every(x=>!x)){const fb={Tarot:"c_strength",Planet:"c_pluto",Spectral:"c_incantation",Voucher:"v_blank",Tag:"tag_handy"}[type]||"j_joker";pool=[fb];}
  return [pool,key+(legendary?"":ctx.ante)];
}
function element(rng,pool,key){let pick=pool[rng.randint(key,1,pool.length)-1],it=1;
  while(!pick){it++;pick=pool[rng.randint(key+"_resample"+it,1,pool.length)-1];}return pick;}
function pollEdition(rng,key,mod,noNeg){mod=mod||1;const p=rng.random(key);
  if(p>1-0.003*mod&&!noNeg)return "Negative";
  if(p>1-0.006*mod)return "Polychrome";
  if(p>1-0.02*mod)return "Holographic";
  if(p>1-0.04*mod)return "Foil";return null;}
const FRONTS=[];for(const s of "CDHS")for(const r of ["2","3","4","5","6","7","8","9","A","J","K","Q","T"])FRONTS.push(s+"_"+r);
const SUITS={C:"Clubs",D:"Diamonds",H:"Hearts",S:"Spades"};
function frontName(f){const p=f.split("_"),s=p[0],r=p[1];
  return (r==="T"?"10":r==="A"?"Ace":r==="K"?"King":r==="Q"?"Queen":r==="J"?"Jack":r)+" of "+SUITS[s];}
function createCard(rng,ctx,type,area,args){
  args=args||{};const append=args.append||"";let forced=args.forced||null;
  if(!forced&&args.soulable){
    if((type==="Tarot"||type==="Spectral")&&!ctx.used.has("c_soul")&&rng.random("soul_"+type+ctx.ante)>0.997)forced="c_soul";
    if((type==="Planet"||type==="Spectral")&&!ctx.used.has("c_black_hole")&&rng.random("soul_"+type+ctx.ante)>0.997)forced="c_black_hole";
  }
  if(type==="Base")forced="c_base";
  let eff=type,key;
  if(forced){key=forced;const c=byKey[key];
    if(c)eff={JOKERS:"Joker",TAROTS:"Tarot",PLANETS:"Planet",SPECTRALS:"Spectral",VOUCHERS:"Voucher",ENHANCEMENTS:"Enhanced"}[c.set]||eff;}
  else{const pr=poolFor(rng,ctx,type,append,!!args.legendary);key=element(rng,pr[0],pr[1]);}
  let front=null;
  if(eff==="Base"||eff==="Enhanced")front=FRONTS[rng.randint("front"+append+ctx.ante,1,52)-1];
  mark(ctx,key);
  if(key==="j_todo_list")rng.randint("to_do",1,9);
  let edition=null;
  if(eff==="Joker"){
    if(area==="shop")rng.random("etperpoll"+ctx.ante);
    if(area==="pack")rng.random("packetper"+ctx.ante);
    edition=pollEdition(rng,"edi"+append+ctx.ante);
  }
  const c=byKey[key];
  const name=front?frontName(front):(c?c.name:key);
  return {key:key,name:(eff==="Enhanced"&&c?c.name+" ":"")+name,edition:edition,set:eff,rarity:c?c.rarity:0};
}
function createShopCard(rng,ctx){
  const total=Object.values(ctx.rates).reduce((a,b)=>a+b,0);
  const poll=rng.random("cdt"+ctx.ante)*total;let check=0;
  for(const type in ctx.rates){const val=ctx.rates[type];
    if(poll>check&&poll<=check+val)return createCard(rng,ctx,type,"shop",{append:"sho"});
    check+=val;}
  throw new Error("rate");
}
function getPack(rng,ctx){
  if(!ctx.firstBuffoon){ctx.firstBuffoon=true;return BOOSTERS[24];}
  const cume=BOOSTERS.reduce((s,b)=>s+b.weight,0);
  const poll=rng.random("shop_pack"+ctx.ante)*cume;let it=0;
  for(const b of BOOSTERS){it+=b.weight;if(it>=poll&&it-b.weight<=poll)return b;}
  return BOOSTERS[0];
}
function openPack(rng,ctx,pack){
  const size=packSize(pack.key,pack.kind),out=[];
  for(let i=0;i<size;i++){
    let card;
    if(pack.kind==="Arcana")card=createCard(rng,ctx,"Tarot","pack",{soulable:true,append:"ar1"});
    else if(pack.kind==="Celestial")card=createCard(rng,ctx,"Planet","pack",{soulable:true,append:"pl1"});
    else if(pack.kind==="Spectral")card=createCard(rng,ctx,"Spectral","pack",{soulable:true,append:"spe"});
    else if(pack.kind==="Buffoon")card=createCard(rng,ctx,"Joker","pack",{soulable:true,append:"buf"});
    else{
      const type=rng.random("stdset"+ctx.ante)>0.6?"Enhanced":"Base";
      card=createCard(rng,ctx,type,"pack",{soulable:true,append:"sta"});
      card.edition=pollEdition(rng,"standard_edition"+ctx.ante,2,true);
      if(rng.random("stdseal"+ctx.ante)>0.8){const t=rng.random("stdsealtype"+ctx.ante);
        card.seal=t>0.75?"Red":t>0.5?"Blue":t>0.25?"Gold":"Purple";}
    }
    if(card.key==="c_soul")card.spawns=createCard(rng,ctx,"Joker","other",{legendary:true,append:"sou"});
    out.push(card);
  }
  return out;
}
function getBoss(rng,ctx){
  let elig=DATA.BLINDS.filter(b=>b[3]?(ctx.ante%8===0&&ctx.ante>=2):(b[2]<=ctx.ante&&(ctx.ante%8!==0||ctx.ante<2))).map(b=>b[0]);
  const min=Math.min.apply(null,elig.map(k=>ctx.bossesUsed[k]));
  elig=elig.filter(k=>ctx.bossesUsed[k]<=min).sort();
  const boss=elig[rng.randint("boss",1,elig.length)-1];
  ctx.bossesUsed[boss]++;
  return DATA.BLINDS.find(b=>b[0]===boss)[1];
}
/* Rota determinística (convenção dos analisadores, validada contra oráculo):
   sem compras/rerolls na loja e nos pacotes; cada pacote é hipotético e
   independente; o voucher do ante 1 é tratado como não comprado e os dos demais
   antes como comprados, para o pool dos antes seguintes (convenção
   validada contra o oráculo: 24/24 vouchers em 3 seeds).
   Escolhas reais durante a run (comprar, reroll, usar consumível) mudam
   pools posteriores. */
function analyze(seed,opts){
  opts=opts||{};
  const rng=new BalatroRng(seed);
  const ctx=new Ctx(opts);
  if(opts.startingConsumables)for(const k of opts.startingConsumables){mark(ctx,k);ctx.ownedNames.add(byKey[k].name);}
  const antes=[],offered=[];
  const maxAnte=Math.min(8,Math.max(1,opts.maxAnte||8));
  for(let ante=1;ante<=maxAnte;ante++){
    ctx.ante=ante;
    const boss=getBoss(rng,ctx);
    ctx.usedVouchers=new Set(ctx.initialVouchers.concat(offered.slice(1,Math.max(1,ante-1))));
    ctx.tier2Base=new Set(ctx.initialVouchers.concat(offered.slice(1,Math.max(1,ante-2))));
    ctx.shopVoucherCards=[];
    const vp=poolFor(rng,ctx,"Voucher","");
    const voucherKey=element(rng,vp[0],vp[1]);
    offered.push(voucherKey);
    ctx.shopVoucherCards=[voucherKey];mark(ctx,voucherKey);
    const tags=[];
    for(let i=0;i<2;i++){const tp=poolFor(rng,ctx,"Tag","");const tk=element(rng,tp[0],tp[1]);
      tags.push(DATA.TAGS.find(t=>t[0]===tk)[1]);}
    const queue=[];const shopCtx=ctx.cloneUsed();
    const qn=Math.min(50,Math.max(1,(opts.cardsPerAnte&&opts.cardsPerAnte[ante-1])||12));
    for(let i=0;i<qn;i++)queue.push(createShopCard(rng,shopCtx));
    const visits=ante===1?["Big","Boss"]:["Small","Big","Boss"];
    const shops=[];
    for(const visit of visits){
      const packs=[];
      for(let p=0;p<2;p++){
        const pack=getPack(rng,ctx);
        const contents=openPack(rng,ctx.cloneUsed(),pack);
        packs.push({key:pack.key,name:pack.name,kind:pack.kind,contents:contents});
      }
      shops.push({visit:visit,packs:packs});
    }
    unmark(ctx,voucherKey);ctx.shopVoucherCards=[];
    antes.push({ante:ante,boss:boss,voucher:byKey[voucherKey].name,voucherKey:voucherKey,tags:tags,queue:queue,shops:shops});
  }
  return antes;
}
function fmtCard(c){return (c.edition?c.edition+" ":"")+c.name+(c.seal?" ("+c.seal+" Seal)":"")+(c.spawns?" → "+c.spawns.name:"");}
if(typeof module!=="undefined"&&module.exports)module.exports={pseudohash,LuaRandom,BalatroRng,analyze,createCard,Ctx,fmtCard,DATA,byKey};


/* ===== Interface ===== */
if(typeof document!=="undefined"){
const DECKS=[
 {id:"ghost",name:"Ghost Deck",opts:{spectralRate:2,startingConsumables:["c_hex"]},note:"Espectrais na loja + começa com Hex (assumido na mão, sem usar)."},
 {id:"red",name:"Red Deck",opts:{},note:"Baseline dos analisadores públicos."},
 {id:"blue",name:"Blue Deck",opts:{},note:"Sem efeito nos pools."},
 {id:"yellow",name:"Yellow Deck",opts:{},note:"Sem efeito nos pools."},
 {id:"green",name:"Green Deck",opts:{},note:"Sem efeito nos pools."},
 {id:"black",name:"Black Deck",opts:{},note:"Sem efeito nos pools."},
 {id:"magic",name:"Magic Deck",opts:{initialVouchers:["v_crystal_ball"],startingConsumables:["c_fool","c_fool"]},note:"Crystal Ball + 2× The Fool na mão (assumidos sem usar)."},
 {id:"nebula",name:"Nebula Deck",opts:{initialVouchers:["v_telescope"]},note:"Telescope desde o início (efeito de forçar planeta não aplicado)."},
 {id:"abandoned",name:"Abandoned Deck",opts:{},note:"Sem efeito nos pools da loja."},
 {id:"checkered",name:"Checkered Deck",opts:{},note:"Sem efeito nos pools da loja."},
 {id:"zodiac",name:"Zodiac Deck",opts:{initialVouchers:["v_tarot_merchant","v_planet_merchant","v_overstock_norm"],tarotRate:8,planetRate:8},note:"Tarot/Planet Merchant dobram as taxas; Overstock = 3 slots."},
 {id:"painted",name:"Painted Deck",opts:{},note:"Sem efeito nos pools."},
 {id:"anaglyph",name:"Anaglyph Deck",opts:{},note:"Double Tag após o Boss não muda os sorteios."},
 {id:"plasma",name:"Plasma Deck",opts:{},note:"Sem efeito nos pools."},
 {id:"erratic",name:"Erratic Deck",opts:{},note:"Baralho aleatório não muda os pools da loja."}
];
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const LS_LOCK="imolate-v2-locked",LS_LIB="imolate-v2-library";
let locked=new Set();
try{locked=new Set(JSON.parse(localStorage.getItem(LS_LOCK)||"[]"));}catch(e){locked=new Set();}
function saveLocked(){try{localStorage.setItem(LS_LOCK,JSON.stringify([...locked]));}catch(e){}}
function deckOpts(){const d=DECKS.find(x=>x.id===$("deckSelect").value)||DECKS[0];
  return Object.assign({},d.opts,{locked:[...locked]});}
function normalizeSeed(raw){return String(raw||"").toUpperCase().replace(/0/g,"O").replace(/[^A-Z1-9]/g,"").slice(0,8);}

/* desbloqueios */
function buildUnlocks(){
  const mk=(list,el)=>{el.innerHTML=list.map(c=>
    `<label class="unlock"><input type="checkbox" data-key="${c[0]}" ${locked.has(c[0])?"":"checked"}> ${esc(c[1])}${c[4]?"":' <span class="tag-lock">bloqueado no perfil novo</span>'}</label>`).join("");};
  mk(DATA.JOKERS,$("unlockJokers"));mk(DATA.VOUCHERS,$("unlockVouchers"));
  document.querySelectorAll(".unlock input").forEach(cb=>cb.addEventListener("change",()=>{
    if(cb.checked)locked.delete(cb.dataset.key);else locked.add(cb.dataset.key);
    saveLocked();updateUnlockCount();
  }));
  updateUnlockCount();
}
function updateUnlockCount(){
  $("unlockCount").textContent=locked.size===0
    ?"Premissa atual: TUDO desbloqueado. Se o seu perfil não tem tudo, desmarque o que falta — senão a seed não bate no teste."
    :locked.size+" item(ns) marcado(s) como bloqueado(s) no seu perfil. A geração respeita isso (slot com item bloqueado é redesenhado no mesmo lugar).";
}
$("btnUnlockAll").addEventListener("click",()=>{locked.clear();saveLocked();buildUnlocks();});
$("btnUnlockDefault").addEventListener("click",()=>{
  locked=new Set([...DATA.JOKERS,...DATA.VOUCHERS].filter(c=>!c[4]).map(c=>c[0]));
  saveLocked();buildUnlocks();});

/* analisador */
let currentSeed="",currentDeck="ghost",currentOutput="";
const RARITY={1:"Common",2:"Uncommon",3:"Rare",4:"Legendary"};
function cardTile(c,idx){
  const cls="tile set-"+String(c.set||"").toLowerCase()+(c.spawns?" soul":"");
  const meta=[c.set,RARITY[c.rarity]||"",c.edition||"",c.seal?c.seal+" Seal":""].filter(Boolean).join(" · ");
  return `<div class="${cls}" data-name="${esc(fmtCard(c).toLowerCase())}">
    ${idx!=null?`<span class="tile-idx">${idx}</span>`:""}
    <span class="tile-name">${esc(c.name)}</span>
    <span class="tile-meta">${esc(meta)}</span>
    ${c.spawns?`<span class="tile-spawn">→ ${esc(c.spawns.name)}</span>`:""}
  </div>`;
}
function parseCardsPerAnte(){
  const raw=$("cardsInput").value.split(",").map(x=>parseInt(x,10));
  const out=[];
  for(let i=0;i<8;i++){const v=raw[i]!=null&&!isNaN(raw[i])?raw[i]:(i===0?15:50);
    out.push(Math.min(50,Math.max(1,v)));}
  return out;
}
function buildOutput(seed,deckName,antes){
  const lines=["Seed: "+seed+"  Deck: "+deckName+"  Stake: White Stake  Version: 1.0.1o",""];
  for(const an of antes){
    lines.push("==ANTE "+an.ante+"==");
    lines.push("Boss: "+an.boss);
    lines.push("Voucher: "+an.voucher);
    lines.push("Tags: "+an.tags.join(", "));
    lines.push("Shop Queue:");
    an.queue.forEach((c,i)=>lines.push((i+1)+") "+fmtCard(c)));
    for(const sh of an.shops)for(const pk of sh.packs)
      lines.push(sh.visit+" Shop — "+pk.name+": "+pk.contents.map(fmtCard).join(", "));
    lines.push("");
  }
  return lines.join("\n");
}
function analyzeAndRender(seed){
  seed=normalizeSeed(seed);
  if(!seed){$("seedErro").textContent="Digite uma seed de 1 a 8 caracteres (A–Z, 1–9; zero vira O no jogo).";return;}
  $("seedErro").textContent="";
  currentSeed=seed;currentDeck=$("deckSelect").value;
  const deck=DECKS.find(d=>d.id===currentDeck);
  const maxAnte=Math.min(8,Math.max(1,parseInt($("maxAnteInput").value,10)||8));
  $("maxAnteInput").value=maxAnte;
  const opts=Object.assign(deckOpts(),{maxAnte:maxAnte,cardsPerAnte:parseCardsPerAnte()});
  const antes=analyze(seed,opts);
  let souls=0;const soulList=[];
  for(const an of antes)for(const s of an.shops)for(const p of s.packs)for(const c of p.contents)
    if(c.spawns){souls++;soulList.push("Ante "+an.ante+" "+s.visit+": "+c.spawns.name);}
  $("resumoSeed").innerHTML=
    `<span class="chip">Seed ${esc(seed)}</span><span class="chip">${esc(deck.name)}</span>`+
    `<span class="chip">White Stake</span><span class="chip">${locked.size?locked.size+" bloqueios do perfil":"tudo desbloqueado (premissa)"}</span>`+
    `<span class="chip">${souls}× The Soul</span>`+
    (soulList.length?`<div class="souls">✨ ${soulList.map(esc).join(" · ")}</div>`:"")+
    `<div class="explicacao">${esc(deck.note)} Rota sem compras/rerolls; voucher do ante 1 não comprado e os demais comprados, para o pool dos próximos antes. Comprar/reroll/usar consumível muda pools posteriores.</div>`;
  currentOutput=buildOutput(seed,deck.name,antes);
  $("outputText").value=currentOutput;
  $("antes").innerHTML=antes.map(an=>`
   <article class="ante">
     <h3>==ANTE ${an.ante}==</h3>
     <div class="ante-topo">
       <div class="topo-item"><h4>Voucher</h4><div class="tile set-voucher" data-name="${esc(an.voucher.toLowerCase())}"><span class="tile-name">${esc(an.voucher)}</span><span class="tile-meta">Voucher</span></div></div>
       <div class="topo-item"><h4>Boss</h4><div class="tile set-boss" data-name="${esc(an.boss.toLowerCase())}"><span class="tile-name">${esc(an.boss)}</span><span class="tile-meta">Boss Blind</span></div></div>
       <div class="topo-item"><h4>Tags</h4><div class="tags-row">${an.tags.map(t=>`<div class="tile set-tag" data-name="${esc(t.toLowerCase())}"><span class="tile-name">${esc(t)}</span><span class="tile-meta">Tag</span></div>`).join("")}</div></div>
     </div>
     <h4>Shop Queue</h4>
     <div class="fila">${an.queue.map((c,i)=>cardTile(c,i+1)).join("")}</div>
     ${an.shops.map(s=>`<h4>${s.visit} Shop — Packs</h4>`+
       s.packs.map(p=>`<p class="pacote"><strong>${esc(p.name)}:</strong></p><div class="fila">${p.contents.map(c=>cardTile(c)).join("")}</div>`).join("")).join("")}
   </article>`).join("");
  applySearch(false);
}
function applySearch(scroll){
  const terms=$("searchInput").value.split(",").map(t=>t.trim().toLowerCase()).filter(t=>t.length>=4);
  let hits=0,first=null;
  document.querySelectorAll("#antes .tile").forEach(t=>{
    const hit=terms.length&&terms.some(term=>t.dataset.name.includes(term));
    t.classList.toggle("hit",!!hit);
    t.classList.toggle("dim",!!terms.length&&!hit);
    if(hit){hits++;if(!first)first=t;}
  });
  $("searchStatus").textContent=terms.length?hits+" carta(s) encontrada(s) para: "+terms.join(", "):"";
  if(scroll&&first)first.scrollIntoView({behavior:"smooth",block:"center"});
}
$("searchInput").addEventListener("keydown",e=>{if(e.key==="Enter")applySearch(true);});
$("btnDownload").addEventListener("click",()=>{
  if(currentOutput)download("imolate-"+currentSeed+".txt",currentOutput,"text/plain");});
$("btnUnlocks").addEventListener("click",()=>{
  const el=$("desbloqueios");el.hidden=!el.hidden;
  if(!el.hidden)el.scrollIntoView({behavior:"smooth"});});
$("btnAnalisar").addEventListener("click",()=>analyzeAndRender($("seedInput").value));
$("seedInput").addEventListener("keydown",e=>{if(e.key==="Enter")analyzeAndRender($("seedInput").value);});
$("deckSelect").addEventListener("change",()=>{if(currentSeed)analyzeAndRender(currentSeed);});
$("maxAnteInput").addEventListener("change",()=>{if(currentSeed)analyzeAndRender(currentSeed);});
$("cardsInput").addEventListener("change",()=>{if(currentSeed)analyzeAndRender(currentSeed);});
const CHARSET="ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789";
function randomSeed(){let s="";for(let i=0;i<8;i++)s+=CHARSET[Math.floor(Math.random()*CHARSET.length)];return s;}
$("btnAleatoria").addEventListener("click",()=>{const s=randomSeed();$("seedInput").value=s;analyzeAndRender(s);});
$("btnCopiarLink").addEventListener("click",async()=>{
  const url=location.origin+location.pathname+"?seed="+encodeURIComponent(currentSeed||normalizeSeed($("seedInput").value))+"&deck="+$("deckSelect").value;
  try{await navigator.clipboard.writeText(url);$("seedErro").textContent="Link copiado: "+url;}
  catch(e){$("seedErro").textContent=url;}
});

/* biblioteca */
function loadLib(){try{return JSON.parse(localStorage.getItem(LS_LIB)||"[]");}catch(e){return[];}}
function saveLib(lib){try{localStorage.setItem(LS_LIB,JSON.stringify(lib));}catch(e){}}
function renderLib(){
  const q=($("buscaInput").value||"").toLowerCase();
  const lib=loadLib().filter(x=>!q||(x.seed+" "+x.deck+" "+(x.note||"")).toLowerCase().includes(q));
  $("bibliotecaVazia").style.display=lib.length?"none":"";
  $("listaSalvas").innerHTML=lib.map((x,i)=>`<li><button class="linklike" data-seed="${esc(x.seed)}" data-deck="${esc(x.deck)}">${esc(x.seed)}</button>
    <span>${esc(x.deck)} · White Stake${x.note?" · "+esc(x.note):""}</span>
    <button data-del="${i}" title="Apagar">🗑</button></li>`).join("");
  document.querySelectorAll("#listaSalvas [data-seed]").forEach(b=>b.addEventListener("click",()=>{
    $("deckSelect").value=b.dataset.deck;$("seedInput").value=b.dataset.seed;analyzeAndRender(b.dataset.seed);
    window.scrollTo({top:0,behavior:"smooth"});}));
  document.querySelectorAll("#listaSalvas [data-del]").forEach(b=>b.addEventListener("click",()=>{
    const all=loadLib();all.splice(Number(b.dataset.del),1);saveLib(all);renderLib();}));
}
function saveSeedToLib(seed,deck,note){
  const lib=loadLib();
  if(lib.some(x=>x.seed===seed&&x.deck===deck))return false;
  lib.unshift({seed:seed,deck:deck,note:note||""});saveLib(lib);renderLib();return true;
}
$("btnSalvarSeed").addEventListener("click",()=>{
  const seed=currentSeed||normalizeSeed($("seedInput").value);
  if(!seed){$("seedErro").textContent="Analise uma seed antes de salvar.";return;}
  $("seedErro").textContent=saveSeedToLib(seed,$("deckSelect").value,"")?"Salva na biblioteca.":"Essa seed já está na biblioteca.";
});
$("buscaInput").addEventListener("input",renderLib);
function download(name,text,type){const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([text],{type:type}));a.download=name;a.click();URL.revokeObjectURL(a.href);}
$("btnExportJson").addEventListener("click",()=>download("imolate-seeds.json",JSON.stringify(loadLib(),null,2),"application/json"));
$("btnExportTxt").addEventListener("click",()=>download("imolate-seeds.txt",loadLib().map(x=>x.seed+" "+x.deck).join("\n"),"text/plain"));

/* IA evolutiva — fitness só sobre eventos exatos da rota */
const OBJECTIVES=[
 {id:"soul1",label:"The Soul no Ante 1",pts:100,test:a=>a[0].shops.some(s=>s.packs.some(p=>p.contents.some(c=>c.spawns)))},
 {id:"soul2",label:"The Soul até o Ante 2",pts:60,test:a=>a.slice(0,2).some(an=>an.shops.some(s=>s.packs.some(p=>p.contents.some(c=>c.spawns))))},
 {id:"perkeo",label:"Perkeo até o Ante 2",pts:80,test:a=>a.slice(0,2).some(an=>an.shops.some(s=>s.packs.some(p=>p.contents.some(c=>c.spawns&&c.spawns.key==="j_perkeo"))))},
 {id:"blueprint1",label:"Blueprint na fila da loja do Ante 1",pts:50,test:a=>a[0].queue.some(c=>c.key==="j_blueprint")},
 {id:"rare1",label:"Joker raro na fila do Ante 1",pts:25,test:a=>a[0].queue.some(c=>c.set==="Joker"&&c.rarity===3)},
 {id:"spectral1",label:"Espectral na fila da loja do Ante 1 (Ghost)",pts:30,test:a=>a[0].queue.some(c=>c.set==="Spectral")},
 {id:"voucher1",label:"Voucher-alvo no Ante 1 (seletor abaixo)",pts:40,test:(a,t)=>a[0].voucherKey===t},
 {id:"joker1",label:"Joker-alvo na fila do Ante 1 (seletor abaixo)",pts:40,test:(a,t)=>a[0].queue.some(c=>c.key===t)}
];
function buildObjectives(){
  $("objetivosLista").innerHTML=OBJECTIVES.map(o=>
   `<label class="unlock"><input type="checkbox" id="obj-${o.id}" ${["soul2","rare1"].includes(o.id)?"checked":""}> ${esc(o.label)} (+${o.pts})</label>`).join("");
  $("jokerAlvo").innerHTML=DATA.JOKERS.map(c=>`<option value="${c[0]}">${esc(c[1])}</option>`).join("");
  $("jokerAlvo").value="j_blueprint";
  $("voucherAlvo").innerHTML=DATA.VOUCHERS.map(c=>`<option value="${c[0]}">${esc(c[1])}</option>`).join("");
  $("voucherAlvo").value="v_overstock_norm";
}
let ia={running:false,paused:false,gen:0,history:[],best:[]};
function fitness(seed,opts,active){
  const a=analyze(seed,opts);let score=0;const hits=[];
  for(const o of active){
    const target=o.id==="voucher1"?$("voucherAlvo").value:o.id==="joker1"?$("jokerAlvo").value:null;
    if(o.test(a,target)){score+=o.pts;hits.push(o.label);}
  }
  return {seed:seed,score:score,hits:hits};
}
function mutate(seed,rate){
  return seed.split("").map(ch=>Math.random()*100<rate?CHARSET[Math.floor(Math.random()*CHARSET.length)]:ch).join("");
}
function crossover(a,b){return a.split("").map((ch,i)=>Math.random()<0.5?ch:b[i]).join("");}
function drawChart(){
  const cv=$("grafico"),ctx=cv.getContext("2d");
  ctx.clearRect(0,0,cv.width,cv.height);
  if(ia.history.length<2)return;
  const max=Math.max(...ia.history.map(h=>h.best),1);
  const line=(get,color)=>{ctx.strokeStyle=color;ctx.lineWidth=2;ctx.beginPath();
    ia.history.forEach((h,i)=>{const x=i/(ia.history.length-1)*(cv.width-20)+10;
      const y=cv.height-15-(get(h)/max)*(cv.height-30);i?ctx.lineTo(x,y):ctx.moveTo(x,y);});ctx.stroke();};
  line(h=>h.best,"#f59e0b");line(h=>h.avg,"#93c5fd");
  ctx.fillStyle="#fef9e7";ctx.font="13px sans-serif";
  ctx.fillText("melhor (dourado) · média (azul) — máx "+max,12,16);
}
function renderTop(){
  $("topSeeds").innerHTML=ia.best.map(x=>`<li><button class="linklike" data-top="${esc(x.seed)}">${esc(x.seed)}</button>
    <strong>${x.score} pts</strong> <span>${x.hits.map(esc).join(" · ")||"—"}</span>
    <button data-save="${esc(x.seed)}" title="Salvar">💾</button></li>`).join("");
  document.querySelectorAll("[data-top]").forEach(b=>b.addEventListener("click",()=>{
    $("seedInput").value=b.dataset.top;analyzeAndRender(b.dataset.top);window.scrollTo({top:0,behavior:"smooth"});}));
  document.querySelectorAll("[data-save]").forEach(b=>b.addEventListener("click",()=>
    saveSeedToLib(b.dataset.save,$("deckSelect").value,"IA")));
}
async function runIA(){
  const active=OBJECTIVES.filter(o=>$("obj-"+o.id).checked);
  if(!active.length){$("iaStatus").textContent="Marque pelo menos um objetivo.";return;}
  const popSize=Math.min(400,Math.max(10,Number($("popInput").value)||80));
  const gens=Math.min(500,Math.max(1,Number($("gerInput").value)||60));
  const mut=Math.min(50,Math.max(0,Number($("mutInput").value)||8));
  const opts=deckOpts();
  ia={running:true,paused:false,gen:0,history:[],best:[]};
  $("btnIaIniciar").disabled=true;$("btnIaPausar").disabled=false;$("btnIaParar").disabled=false;
  let pop=Array.from({length:popSize},randomSeed);
  const seen=new Map();
  for(let g=0;g<gens&&ia.running;g++){
    while(ia.paused&&ia.running)await new Promise(r=>setTimeout(r,200));
    if(!ia.running)break;
    const scored=pop.map(s=>{if(!seen.has(s))seen.set(s,fitness(s,opts,active));return seen.get(s);})
      .sort((a,b)=>b.score-a.score);
    const avg=scored.reduce((s,x)=>s+x.score,0)/scored.length;
    ia.history.push({best:scored[0].score,avg:avg});ia.gen=g+1;
    ia.best=[...seen.values()].sort((a,b)=>b.score-a.score).slice(0,10);
    $("iaStatus").textContent="Geração "+(g+1)+"/"+gens+" · melhor "+scored[0].score+" pts ("+scored[0].seed+") · média "+avg.toFixed(1);
    $("iaBarra").style.width=((g+1)/gens*100)+"%";
    drawChart();renderTop();
    const elites=scored.slice(0,Math.max(2,Math.floor(popSize*0.1))).map(x=>x.seed);
    const next=[...elites];
    const tourney=()=>{let best=null;for(let i=0;i<3;i++){const c=scored[Math.floor(Math.random()*scored.length)];
      if(!best||c.score>best.score)best=c;}return best.seed;};
    while(next.length<popSize)next.push(mutate(crossover(tourney(),tourney()),mut));
    pop=next;
    await new Promise(r=>setTimeout(r,0));
  }
  ia.running=false;
  $("btnIaIniciar").disabled=false;$("btnIaPausar").disabled=true;$("btnIaParar").disabled=true;
  $("iaStatus").textContent="Evolução encerrada na geração "+ia.gen+". Clique numa seed do top para ver a rota exata.";
}
$("btnIaIniciar").addEventListener("click",runIA);
$("btnIaPausar").addEventListener("click",()=>{ia.paused=!ia.paused;
  $("btnIaPausar").textContent=ia.paused?"▶ Retomar":"⏸ Pausar";});
$("btnIaParar").addEventListener("click",()=>{ia.running=false;ia.paused=false;});

/* init */
$("deckSelect").innerHTML=DECKS.map(d=>`<option value="${d.id}">${esc(d.name)}</option>`).join("");
$("deckSelect").value="ghost";
buildUnlocks();buildObjectives();renderLib();
const params=new URLSearchParams(location.search);
if(params.get("deck")&&DECKS.some(d=>d.id===params.get("deck")))$("deckSelect").value=params.get("deck");
const startSeed=normalizeSeed(params.get("seed")||"ALEEB");
$("seedInput").value=startSeed;analyzeAndRender(startSeed);
}
