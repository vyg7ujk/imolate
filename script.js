
/* Imolate v2 — motor exato de seeds do Balatro 1.0.1f (implementação original).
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
  else if(c.set==="PLANETS"&&SOFTLOCK[c.key])add=true;
  else if(ENH_GATES[c.key])add=true;
  if(c.name==="Black Hole"||c.name==="The Soul")add=false;
  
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
  if(opts.startingConsumables)for(const k of opts.startingConsumables){ctx.ownedNames.add(byKey[k].name);}
  const antes=[],offered=[];
  const maxAnte=Math.min(8,Math.max(1,opts.maxAnte||8));
  for(let ante=1;ante<=maxAnte;ante++){
    ctx.ante=ante;
    const boss=getBoss(rng,ctx);
    ctx.usedVouchers=new Set(ctx.initialVouchers.concat(offered.slice(1,Math.max(1,ante-1))));
    ctx.tier2Base=new Set(ctx.initialVouchers.concat(offered.slice(0,Math.max(0,ante-1))));
    ctx.shopVoucherCards=[];
    const vp=poolFor(rng,ctx,"Voucher","");
    const voucherKey=element(rng,vp[0],vp[1]);
    offered.push(voucherKey);
    ctx.shopVoucherCards=[voucherKey];mark(ctx,voucherKey);
    const tags=[];
    for(let i=0;i<2;i++){const tp=poolFor(rng,ctx,"Tag","");const tk=element(rng,tp[0],tp[1]);
      tags.push(DATA.TAGS.find(t=>t[0]===tk)[1]);}
    const queue=[];
    const qn=Math.min(50,Math.max(1,(opts.cardsPerAnte&&opts.cardsPerAnte[ante-1])||12));
    for(let i=0;i<qn;i++)queue.push(createShopCard(rng,ctx.cloneUsed()));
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

/* ===== Sprites do próprio usuário (locais): casamento por nome de arquivo =====
   Nenhum asset do Balatro/The Soul faz parte do projeto. Se o usuário
   carregar imagens dele no navegador, cada arquivo é casado com um item do
   catálogo pelo nome normalizado (sem extensão, minúsculas, espaços,
   underscores e hífens equivalentes): "j_blueprint.png", "blueprint.png" e
   "Blueprint.png" casam com Blueprint. As imagens ficam só no navegador
   dele (IndexedDB) e nunca são enviadas a servidor nenhum. */
function normSpriteName(s){
  return String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"")
    .toLowerCase().replace(/[^a-z0-9]+/g,"");
}
const SPRITE_CATALOG=[];
for(const set of ["JOKERS","TAROTS","PLANETS","SPECTRALS","VOUCHERS","ENHANCEMENTS","BLINDS","TAGS"])
  for(const c of DATA[set])SPRITE_CATALOG.push({key:c[0],name:c[1]});
for(const b of BOOSTERS)SPRITE_CATALOG.push({key:b.key,name:b.name});
let _spriteIndex=null;
function spriteIndex(){
  if(_spriteIndex)return _spriteIndex;
  const tiers=[new Map(),new Map(),new Map()]; // chave exata, nome exato, variantes
  const add=(tier,norm,entry)=>{
    if(!norm)return;
    if(!tiers[tier].has(norm))tiers[tier].set(norm,[]);
    const arr=tiers[tier].get(norm);
    if(!arr.some(e=>e.key===entry.key))arr.push(entry);
  };
  for(const e of SPRITE_CATALOG){
    add(0,normSpriteName(e.key),e);
    add(1,normSpriteName(e.name),e);
    const noPrefix=e.key.replace(/^[a-z]+_/,"");
    add(2,normSpriteName(noPrefix),e);
    add(2,normSpriteName(noPrefix.replace(/_\d+$/,"")),e);
    const noThe=e.name.replace(/^the\s+/i,"");
    add(2,normSpriteName(noThe),e);
    add(2,normSpriteName(noThe.replace(/\s+(tag|pack)$/i,"")),e);
  }
  _spriteIndex=tiers;
  return tiers;
}
/* Retorna as chaves dos itens que o arquivo representa ([] se nenhum ou
   ambíguo). Pacotes com o mesmo nome (ex.: Arcana Pack ×4) retornam todas
   as variantes, para o sprite valer em qualquer uma. */
function matchSpriteFile(filename){
  const base=String(filename||"").split(/[\\/]/).pop()
    .replace(/\.(png|jpe?g|webp|gif|avif|bmp|svg)$/i,"")
    .replace(/@\dx$/i,"").replace(/\s*\(\d+\)$/,"");
  const norm=normSpriteName(base);
  if(!norm)return [];
  for(const tier of spriteIndex()){
    const hits=tier.get(norm);
    if(!hits||!hits.length)continue;
    const names=new Set(hits.map(h=>h.name));
    if(names.size>1)return []; // ambíguo entre itens diferentes
    return hits.map(h=>h.key);
  }
  return [];
}

/* ===== Sprite sheets do próprio usuário (locais): atlas =====
   O usuário pode selecionar as sheets inteiras dele (Jokers.png etc.) no
   navegador; aqui só ficam as posições factuais de grade (coluna/linha de
   cada item), derivadas da ordem do catálogo e da grade visível das sheets.
   Nenhuma imagem faz parte do projeto: o fatiamento é feito no navegador
   dele, sobre o arquivo que ele selecionou, guardado no IndexedDB dele. */
const JOKER_ATLAS_ROWS=[
 "joker greedy_joker lusty_joker wrathful_joker gluttenous_joker jolly zany half crazy droll",
 "sly wily acrobat devious mime credit_card greedy_joker lusty_joker wrathful_joker gluttenous_joker",
 "ceremonial banner mystic_summit marble loyalty_card troubadour misprint dusk raised_fist chaos",
 "blueprint steel_joker scary_face abstract delayed_grat ticket pareidolia golden even_steven odd_todd",
 "wee business supernova stone seeing_double duo trio family order tribe",
 "8_ball fibonacci mr_bones astronomer matador burglar ring_master fortune_teller hit_the_road swashbuckler",
 "flower_pot ride_the_bus shoot_the_moon scholar hack oops juggler gros_michel stuntman hanging_chad",
 "drivers_license invisible cartomancer burnt throwback merry_andy idol brainstorm satellite glass",
 "rough_gem arrowhead onyx_agate caino triboulet yorick chicot perkeo certificate bootstraps",
 null,
 "egg midas_mask blackboard runner ice_cream dna splash blue_joker sixth_sense constellation",
 "hiker smeared green_joker superposition todo_list cavendish vagabond red_card madness square",
 "seance riff_raff vampire shortcut hologram drunkard baron cloud_9 rocket obelisk",
 "faceless luchador photograph gift turtle_bean erosion reserved_parking mail to_the_moon hallucination",
 "jolly zany mad crazy droll lucky_cat baseball bull diet_cola trading",
 "flash popcorn ramen selzer trousers campfire smiley ancient walkie_talkie castle"
];
const SHEET_DEFS={
  jokers:{cols:10,rows:16,label:"Jokers"},
  tarots:{cols:10,rows:6,label:"Tarots"},
  vouchers:{cols:9,rows:4,label:"Vouchers"},
  tags:{cols:6,rows:5,label:"Tags"},
  blindchips:{cols:21,rows:31,label:"BlindChips"},
  enhancers:{cols:7,rows:5,label:"Enhancers"},
  editions:{cols:5,rows:1,label:"Editions"},
  "8bitdeck":{cols:13,rows:4,label:"8BitDeck"},
  stickers:{cols:5,rows:3,label:"Stickers"},
  boosters:{cols:4,rows:9,label:"Boosters"}
};
const ATLAS_CELLS={};
function atlasPut(sheet,key,x,y){ATLAS_CELLS[key]={sheet:sheet,x:x,y:y};}
JOKER_ATLAS_ROWS.forEach((row,y)=>{
  if(!row)return;
  row.split(" ").forEach((k,x)=>{atlasPut("jokers","j_"+k,x,y);});
});
DATA.TAROTS.forEach((c,i)=>atlasPut("tarots",c[0],i%10,Math.floor(i/10)));
DATA.PLANETS.forEach((c,i)=>{
  if(c[0]==="c_planet_x")atlasPut("tarots",c[0],9,2);
  else if(c[0]==="c_ceres")atlasPut("tarots",c[0],8,2);
  else if(c[0]==="c_eris")atlasPut("tarots",c[0],3,2);
  else atlasPut("tarots",c[0],i,3);
});
DATA.SPECTRALS.forEach((c,i)=>{
  if(c[0]==="c_soul")atlasPut("tarots",c[0],2,2);
  else if(c[0]==="c_black_hole")atlasPut("tarots",c[0],9,3);
  else if(i<10)atlasPut("tarots",c[0],i,4);
  else atlasPut("tarots",c[0],i-10,5);
});
[["v_overstock_norm","v_overstock_plus"],["v_clearance_sale","v_liquidation"],
 ["v_hone","v_glow_up"],["v_planet_merchant","v_planet_tycoon"],
 ["v_tarot_merchant","v_tarot_tycoon"],["v_grabber","v_nacho_tong"],
 ["v_wasteful","v_recyclomancy"],["v_blank","v_antimatter"]].forEach((pair,x)=>{
  atlasPut("vouchers",pair[0],x,0);atlasPut("vouchers",pair[1],x,1);});
[["v_reroll_surplus","v_reroll_glut"],["v_seed_money","v_money_tree"],
 ["v_crystal_ball","v_omen_globe"],["v_telescope","v_observatory"],
 ["v_magic_trick","v_illusion"],["v_hieroglyph","v_petroglyph"],
 ["v_directors_cut","v_retcon"],["v_paint_brush","v_palette"]].forEach((pair,x)=>{
  atlasPut("vouchers",pair[0],x,2);atlasPut("vouchers",pair[1],x,3);});
[["tag_uncommon","tag_rare","tag_negative","tag_foil","tag_holo","tag_polychrome"],
 ["tag_charm","tag_buffoon","tag_investment","tag_voucher","tag_top_up","tag_standard"],
 ["tag_double","tag_coupon","tag_boss","tag_meteor","tag_ethereal","tag_orbital"],
 ["tag_skip","tag_handy","tag_garbage","tag_juggle","tag_economy","tag_d_six"]
].forEach((row,y)=>row.forEach((k,x)=>atlasPut("tags",k,x,y)));
DATA.BLINDS.forEach((c,i)=>{
  const fin={bl_final_heart:25,bl_final_bell:26,bl_final_acorn:27,bl_final_leaf:28,bl_final_vessel:29};
  atlasPut("blindchips",c[0],0,fin[c[0]]!=null?fin[c[0]]:i+2);
});
/* Correções pontuais conferidas contra o The Soul (seed MAXPALAR):
   a ordem da sheet de blinds não é a ordem do DATA nestes três. */
atlasPut("blindchips","bl_pillar",0,8);
atlasPut("blindchips","bl_psychic",0,9);
atlasPut("blindchips","bl_club",0,10);
atlasPut("blindchips","bl_fish",0,11);
atlasPut("blindchips","bl_goad",0,12);
[["m_bonus",1,1],["m_mult",2,1],["m_wild",3,1],["m_lucky",4,1],
 ["m_steel",5,1],["m_glass",6,1],["m_stone",5,0],["m_gold",6,0]
].forEach(a=>atlasPut("enhancers",a[0],a[1],a[2]));
/* Temporário: estes 8 perderam a célula nas correções acima e ainda
   não tiveram a posição certa confirmada; mantêm a arte antiga (errada)
   em vez de ficar sem arte, até o remapeamento completo do atlas. */
[["j_clever",2,1],["j_crafty",4,1],["j_stencil",7,1],["j_four_fingers",8,1],
 ["j_space",2,4],["j_card_sharp",6,4],["j_bloodstone",8,4],["j_sock_and_buskin",9,4]
].forEach(a=>atlasPut("jokers",a[0],a[1],a[2]));
const EDITION_CELLS={Foil:[1,0],Holographic:[2,0],Polychrome:[3,0]};
const SEAL_CELLS={Purple:[4,4],Red:[5,4],Blue:[6,4],Gold:[2,0]};
function sheetKindForFile(filename){
  const base=String(filename||"").split(/[\\/]/).pop()
    .replace(/\.(png|jpe?g|webp|gif|avif|bmp|svg)$/i,"")
    .replace(/@\dx$/i,"").replace(/\s*\(\d+\)$/,"");
  const norm=normSpriteName(base);
  return SHEET_DEFS[norm]?norm:null;
}
BOOSTERS.forEach((b,i)=>{
  const row={Arcana:b.key.includes("normal")?0:2,Celestial:b.key.includes("normal")?1:3,
    Spectral:4,Standard:b.key.includes("normal")?6:7,Buffoon:8}[b.kind];
  const col=b.key.includes("mega")?(b.kind==="Buffoon"||b.kind==="Spectral"?3:(b.key.endsWith("_2")?3:2))
    :b.key.includes("jumbo")?(b.kind==="Buffoon"||b.kind==="Spectral"?2:(b.key.endsWith("_2")?1:0))
    :parseInt(b.key.slice(-1),10)-1;
  atlasPut("boosters",b.key,col,row);ATLAS_CELLS[b.key].key=b.key;
});
function atlasCellFor(key){return ATLAS_CELLS[key]||null;}
function deckCellFor(name){
  const m=String(name||"").match(/(Ace|King|Queen|Jack|10|[2-9]) of (Spades|Hearts|Diamonds|Clubs)/);
  if(!m)return null;
  const ranks=["2","3","4","5","6","7","8","9","10","Jack","Queen","King","Ace"];
  const suits={Hearts:0,Clubs:1,Diamonds:2,Spades:3};
  return {sheet:"8bitdeck",x:ranks.indexOf(m[1]),y:suits[m[2]]};
}
function sheetSliceStyle(sheet,x,y){
  const d=SHEET_DEFS[sheet];if(!d)return "";
  const px=d.cols>1?(x/(d.cols-1))*100:0;
  const py=d.rows>1?(y/(d.rows-1))*100:0;
  return "background-size:"+(d.cols*100)+"% "+(d.rows*100)+"%;background-position:"+px+"% "+py+"%;";
}

if(typeof module!=="undefined"&&module.exports)module.exports={pseudohash,LuaRandom,BalatroRng,analyze,createCard,Ctx,fmtCard,DATA,byKey,normSpriteName,matchSpriteFile,SHEET_DEFS,ATLAS_CELLS,sheetKindForFile,atlasCellFor,deckCellFor,sheetSliceStyle,EDITION_CELLS,SEAL_CELLS};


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


/* ===== Fotinhas: ícones originais em SVG gerados por código =====
   Arte 100% original e determinística (hash da chave): nenhum sprite do
   Balatro ou do The Soul. Cada item ganha paleta própria e um símbolo
   desenhado conforme o tipo e as palavras-chave do nome. */
const iconCache=new Map();
function hashStr(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
const hsl=(h,s,l)=>`hsl(${((h%360)+360)%360} ${s}% ${l}%)`;
function sym(kind,x,y,s,fill,stroke){
  const st=stroke||"rgba(0,0,0,.35)",w=2.2;
  const P={
    star:`<path d="M0-18 4.5-6 17-5.5 7 2.5 10 15 0 8-10 15-7 2.5-17-5.5-4.5-6Z" fill="${fill}" stroke="${st}" stroke-width="${w}"/>`,
    heart:`<path d="M0 15C-16 3-19-6-12-13-6-18 0-14 0-8 0-14 6-18 12-13 19-6 16 3 0 15Z" fill="${fill}" stroke="${st}" stroke-width="${w}"/>`,
    diamond:`<path d="M0-18 13 0 0 18-13 0Z" fill="${fill}" stroke="${st}" stroke-width="${w}"/>`,
    spade:`<path d="M0-18C8-8 16-3 16 4a8 8 0 1 1-13-6c0 6 2 9 5 13H-8c3-4 5-7 5-13a8 8 0 1 1-13-2c0-7 8-12 16-22Z" fill="${fill}"/>`,
    club:`<circle cx="0" cy="-9" r="8" fill="${fill}"/><circle cx="-9" cy="3" r="8" fill="${fill}"/><circle cx="9" cy="3" r="8" fill="${fill}"/><path d="M-2 6h4l4 12H-6Z" fill="${fill}"/>`,
    moon:`<path d="M11-16A17 17 0 1 0 11 16 13.5 13.5 0 1 1 11-16Z" fill="${fill}" stroke="${st}" stroke-width="${w}"/>`,
    sun:`<circle r="9" fill="${fill}" stroke="${st}" stroke-width="${w}"/>${[0,45,90,135,180,225,270,315].map(a=>`<path d="M0-13v-6" stroke="${fill}" stroke-width="3.4" stroke-linecap="round" transform="rotate(${a})"/>`).join("")}`,
    eye:`<path d="M-18 0Q0-15 18 0Q0 15-18 0Z" fill="#fff" stroke="${st}" stroke-width="${w}"/><circle r="7" fill="${fill}"/><circle r="3" fill="#111"/>`,
    skull:`<path d="M-12 8v-9a12 12 0 1 1 24 0v9h-5v7h-4v-5h-6v5h-4v-7Z" fill="${fill}" stroke="${st}" stroke-width="${w}"/><circle cx="-6" cy="-1" r="3.6" fill="#222"/><circle cx="6" cy="-1" r="3.6" fill="#222"/><path d="M0 3l-2.4 5h4.8Z" fill="#222"/>`,
    crown:`<path d="M-17 12-14-9-5 1 0-14 5 1 14-9 17 12Z" fill="${fill}" stroke="${st}" stroke-width="${w}"/><rect x="-17" y="12" width="34" height="5" rx="2" fill="${fill}" stroke="${st}" stroke-width="${w}"/>`,
    key:`<circle cx="-9" cy="-7" r="8" fill="none" stroke="${fill}" stroke-width="5"/><path d="M-3-1 14 16M8 10l6-2M12 14l6-2" stroke="${fill}" stroke-width="5" stroke-linecap="round"/>`,
    wheel:`<circle r="16" fill="none" stroke="${fill}" stroke-width="4.5"/><circle r="4" fill="${fill}"/>${[0,60,120].map(a=>`<path d="M-16 0H16" stroke="${fill}" stroke-width="3.4" transform="rotate(${a})"/>`).join("")}`,
    scales:`<path d="M0-16v26M-14-9h28M-14-9l-6 12h12Z M14-9l-6 12h12Z" fill="none" stroke="${fill}" stroke-width="3.4" stroke-linejoin="round"/><path d="M-9 16h18" stroke="${fill}" stroke-width="4" stroke-linecap="round"/><circle cy="-16" r="3.4" fill="${fill}"/>`,
    lantern:`<path d="M-6-15h12M0-15v4" stroke="${st}" stroke-width="3"/><rect x="-11" y="-11" width="22" height="27" rx="5" fill="${fill}" stroke="${st}" stroke-width="${w}"/><path d="M0-6c5 6 5 10 0 15-5-5-5-9 0-15Z" fill="#fff7cc"/>`,
    tower:`<path d="M-10 17V-8h-4v-8h7v5h4v-5h7v8h-4v25Z" fill="${fill}" stroke="${st}" stroke-width="${w}"/><rect x="-3.5" y="-1" width="7" height="9" rx="3" fill="#222"/>`,
    horns:`<path d="M-15-13c1 9 6 13 12 14M15-13c-1 9-6 13-12 14" fill="none" stroke="${fill}" stroke-width="5" stroke-linecap="round"/><circle cy="7" r="9" fill="${fill}" stroke="${st}" stroke-width="${w}"/><circle cx="-3.4" cy="5" r="1.7" fill="#222"/><circle cx="3.4" cy="5" r="1.7" fill="#222"/>`,
    globe:`<circle r="16" fill="${fill}" stroke="${st}" stroke-width="${w}"/><ellipse rx="7.5" ry="16" fill="none" stroke="rgba(255,255,255,.75)" stroke-width="2.4"/><path d="M-16-5h32M-16 6h32" stroke="rgba(255,255,255,.75)" stroke-width="2.4"/>`,
    flame:`<path d="M0-18c3 8 12 11 12 21a12 12 0 1 1-24 0c0-6 4-9 6-14 2 3 4 4 6 4-1-4 0-8 0-11Z" fill="${fill}" stroke="${st}" stroke-width="${w}"/><path d="M0-2c3 4 6 6 6 10a6 6 0 1 1-12 0c0-4 3-6 6-10Z" fill="#fff3b0"/>`,
    ghost:`<path d="M-13 16V-4a13 13 0 1 1 26 0v20l-6.5-6L0 16l-6.5-6Z" fill="${fill}" stroke="${st}" stroke-width="${w}"/><circle cx="-5" cy="-4" r="2.6" fill="#1f2937"/><circle cx="5" cy="-4" r="2.6" fill="#1f2937"/><ellipse cy="4" rx="3" ry="4.4" fill="#1f2937"/>`,
    planet:`<circle r="11" fill="${fill}" stroke="${st}" stroke-width="${w}"/><ellipse rx="19" ry="6" fill="none" stroke="${fill}" stroke-width="3.4" transform="rotate(-16)"/>`,
    ticket:`<path d="M-18-10h36v7a5 5 0 0 0 0 10v7h-36v-7a5 5 0 0 0 0-10Z" fill="${fill}" stroke="${st}" stroke-width="${w}"/><path d="M6-10v24" stroke="${st}" stroke-width="2.2" stroke-dasharray="3.4 3.4"/>`,
    coin:`<circle r="15" fill="${fill}" stroke="${st}" stroke-width="${w}"/><circle r="11" fill="none" stroke="rgba(0,0,0,.3)" stroke-width="2"/><text y="6.5" text-anchor="middle" font-size="17" font-weight="800" fill="rgba(0,0,0,.55)">$</text>`,
    bolt:`<path d="M4-19-11 4h9l-3 15L12-5H3Z" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round"/>`,
    leaf:`<path d="M14-16C2-15-13-6-14 12c15 1 27-9 28-28Z" fill="${fill}" stroke="${st}" stroke-width="${w}"/><path d="M-12 14C-4 4 4-5 12-13" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="2.6"/>`,
    fish:`<path d="M-17 0c6-9 14-13 23-9l9-6v30l-9-6c-9 4-17 0-23-9Z" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round"/><circle cx="-9" cy="-2" r="2.4" fill="#111"/>`,
    house:`<path d="M-16 2 0-15 16 2v15H-16Z" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round"/><rect x="-4.5" y="4" width="9" height="13" fill="#263238"/>`,
    wall:`<rect x="-17" y="-13" width="34" height="27" fill="${fill}" stroke="${st}" stroke-width="${w}"/><path d="M-17-4h34M-17 5h34M-6-13v9M6-4v9M-6 5v9" stroke="rgba(0,0,0,.4)" stroke-width="2.4"/>`,
    drop:`<path d="M0-18C7-7 13-1 13 6a13 13 0 1 1-26 0c0-7 6-13 13-24Z" fill="${fill}" stroke="${st}" stroke-width="${w}"/><ellipse cx="-4.5" cy="7" rx="3" ry="5" fill="rgba(255,255,255,.65)"/>`,
    window:`<rect x="-13" y="-16" width="26" height="32" fill="${fill}" stroke="${st}" stroke-width="${w}"/><path d="M0-16v32M-13 0h26" stroke="rgba(0,0,0,.45)" stroke-width="3"/>`,
    chain:`<rect x="-17" y="-8" width="20" height="13" rx="6.5" fill="none" stroke="${fill}" stroke-width="4.4" transform="rotate(-24)"/><rect x="-3" y="-5" width="20" height="13" rx="6.5" fill="none" stroke="${fill}" stroke-width="4.4" transform="rotate(-24)"/>`,
    mouth:`<path d="M-17-4Q0-15 17-4Q13 14 0 14Q-13 14-17-4Z" fill="${fill}" stroke="${st}" stroke-width="${w}"/><path d="M-13-2h26l-3 7h-5l-2-5-3 5h-5l-2-5-3 5h-3Z" fill="#fff"/>`,
    snake:`<path d="M-13 14c14 0 4-9 14-10 8-1 12-5 10-12" fill="none" stroke="${fill}" stroke-width="6" stroke-linecap="round"/><circle cx="11" cy="-10" r="6" fill="${fill}"/><circle cx="13" cy="-12" r="1.6" fill="#111"/><path d="M17-8l6 2-6 2" fill="none" stroke="#e11d48" stroke-width="2.2"/>`,
    pillar:`<path d="M-13-15h26M-13 15h26" stroke="${fill}" stroke-width="5"/><path d="M-9-11v22M0-11v22M9-11v22" stroke="${fill}" stroke-width="4.4"/>`,
    needle:`<path d="M-13 15 11-11" stroke="${fill}" stroke-width="4.4" stroke-linecap="round"/><ellipse cx="12" cy="-12" rx="5" ry="7.5" fill="none" stroke="${fill}" stroke-width="3.4" transform="rotate(42 12 -12)"/><path d="M14-16c8-3 9 6 3 9" fill="none" stroke="#e11d48" stroke-width="2.4"/>`,
    tooth:`<path d="M-12-11c6-5 18-5 24 0 3 8-1 12-3 19-1 5-6 5-7 0l-2-7-2 7c-1 5-6 5-7 0-2-7-6-11-3-19Z" fill="${fill}" stroke="${st}" stroke-width="${w}"/>`,
    bell:`<path d="M0-16a13 13 0 0 1 13 13c0 7 2 10 5 13H-18c3-3 5-6 5-13a13 13 0 0 1 13-13Z" fill="${fill}" stroke="${st}" stroke-width="${w}"/><circle cy="15" r="4" fill="${fill}" stroke="${st}" stroke-width="${w}"/>`,
    acorn:`<path d="M-13-4a13 8 0 0 1 26 0Z" fill="#8d5a2b"/><path d="M0-12c1-4 4-6 8-7" fill="none" stroke="#8d5a2b" stroke-width="3.4"/><path d="M-11-3c0 12 5 19 11 22 6-3 11-10 11-22Z" fill="${fill}" stroke="${st}" stroke-width="${w}"/>`,
    vase:`<path d="M-7-16h14l-2 7c7 3 10 8 10 14 0 9-7 14-15 14S-15 14-15 5c0-6 3-11 10-14Z" fill="${fill}" stroke="${st}" stroke-width="${w}"/>`,
    hook:`<path d="M6-17v18a10 10 0 1 1-14-9" fill="none" stroke="${fill}" stroke-width="5" stroke-linecap="round"/><circle cx="6" cy="-17" r="4" fill="${fill}"/>`,
    cards:`<rect x="-16" y="-12" width="20" height="28" rx="3" fill="#fff" stroke="${st}" stroke-width="${w}" transform="rotate(-10)"/><rect x="-3" y="-14" width="20" height="28" rx="3" fill="${fill}" stroke="${st}" stroke-width="${w}" transform="rotate(9)"/>`,
    dice:`<rect x="-15" y="-15" width="30" height="30" rx="6" fill="${fill}" stroke="${st}" stroke-width="${w}"/>${[[-7,-7],[7,-7],[0,0],[-7,7],[7,7]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.2" fill="#fff"/>`).join("")}`,
    hand:`<path d="M-9 16V-6a4 4 0 0 1 8 0V-12a4 4 0 0 1 8 0v7a4 4 0 0 1 8 1c0 12-5 20-13 20Z" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round"/>`,
    bin:`<path d="M-13-9h26l-3 26H-10Z" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round"/><path d="M-16-13h32M-6-13v-4h12v4M-5-3v13M5-3v13" stroke="${st}" stroke-width="3" fill="none"/>`,
    percent:`<circle cx="-8" cy="-8" r="6" fill="none" stroke="${fill}" stroke-width="4"/><circle cx="8" cy="8" r="6" fill="none" stroke="${fill}" stroke-width="4"/><path d="M11-16-11 16" stroke="${fill}" stroke-width="4.4" stroke-linecap="round"/>`,
    reroll:`<path d="M13-9A14 14 0 1 0 15 5" fill="none" stroke="${fill}" stroke-width="4.6" stroke-linecap="round"/><path d="M16-16v9h-9Z" fill="${fill}"/>`,
    sparkle:`<path d="M0-18 3.5-4 18 0 3.5 4 0 18-3.5 4-18 0-3.5-4Z" fill="${fill}" stroke="${st}" stroke-width="${w}"/>`,
    egg:`<ellipse rx="11" ry="15" fill="${fill}" stroke="${st}" stroke-width="${w}"/><ellipse cx="-4" cy="-6" rx="3.4" ry="6" fill="rgba(255,255,255,.6)"/>`,
    banana:`<path d="M-15-13c1 17 12 27 29 28-3 3-8 4-13 3C-13 15-21 2-19-12Z" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round"/>`,
    rocket:`<path d="M0-19c7 6 10 14 8 24l-8-5-8 5c-2-10 1-18 8-24Z" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round"/><circle cy="-6" r="4.4" fill="#bae6fd" stroke="${st}" stroke-width="2"/><path d="M-4 9c0 6 2 8 4 11 2-3 4-5 4-11Z" fill="#f97316"/>`,
    cat:`<path d="M-13-6-15-17l10 6h10l10-6-2 11a14 13 0 1 1-26 0Z" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round"/><circle cx="-5.5" cy="2" r="2" fill="#111"/><circle cx="5.5" cy="2" r="2" fill="#111"/><path d="M-2 8h4l-2 3Z" fill="#e11d48"/>`,
    flower:`${[0,72,144,216,288].map(a=>`<ellipse cy="-10" rx="6.5" ry="10" fill="${fill}" stroke="${st}" stroke-width="1.8" transform="rotate(${a})"/>`).join("")}<circle r="5.5" fill="#fbbf24" stroke="${st}" stroke-width="1.8"/>`,
    atom:`<circle r="3.6" fill="${fill}"/>${[0,60,120].map(a=>`<ellipse rx="18" ry="7" fill="none" stroke="${fill}" stroke-width="2.8" transform="rotate(${a})"/>`).join("")}`,
    pyramid:`<path d="M0-17 18 15H-18Z" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round"/><path d="M0-17v32" stroke="rgba(0,0,0,.35)" stroke-width="2.4"/><circle cy="2" r="4.6" fill="#fff"/><circle cy="2" r="2" fill="#111"/>`,
    brush:`<path d="M11-17 1 3l-7 1 1-7Z" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round"/><path d="M-6 4c-5 2-8 7-9 13 6-1 11-4 13-9Z" fill="#38bdf8" stroke="${st}" stroke-width="${w}"/>`,
    palette:`<path d="M0-16a16 15 0 1 0 4 29c3 0 3-4 6-5 5-1 8-4 8-9A16 15 0 0 0 0-16Z" fill="${fill}" stroke="${st}" stroke-width="${w}"/>${[[-8,-7,"#ef4444"],[2,-10,"#f59e0b"],[9,-3,"#22c55e"],[-9,3,"#3b82f6"]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.6" fill="${p[2]}"/>`).join("")}`,
    wand:`<path d="M-13 15 9-7" stroke="${fill}" stroke-width="5" stroke-linecap="round"/><path d="M12-17l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z" fill="#fbbf24" stroke="${st}" stroke-width="1.8"/>`,
    cross:`<path d="M-4-17h8v9h9v8h-9v17h-8V0h-9v-8h9Z" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round"/>`,
    cup:`<path d="M-13-13h26c0 10-5 16-13 16S-13-3-13-13Z" fill="${fill}" stroke="${st}" stroke-width="${w}"/><path d="M0 3v9M-9 16h18" stroke="${fill}" stroke-width="4.4" stroke-linecap="round"/>`,
    paw:`<ellipse cy="7" rx="9" ry="7.5" fill="${fill}"/>${[[-12,-3],[-4.5,-9],[4.5,-9],[12,-3]].map(p=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="4" ry="5.4" fill="${fill}"/>`).join("")}`,
    trumpet:`<path d="M-17 3h18l14-9v24L1 9H-17Z" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round"/><rect x="-19" y="-1" width="5" height="9" fill="${fill}" stroke="${st}" stroke-width="${w}"/>`,
    hexagon:`<path d="M0-17 15-8.5v17L0 17-15 8.5v-17Z" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round"/><circle r="5" fill="rgba(255,255,255,.8)"/>`,
    spiral:`<path d="M0 0a3 3 0 0 1 3 3 6 6 0 0 1-6 6 10 10 0 0 1-10-10 14 14 0 0 1 14-14 17 17 0 0 1 17 17" fill="none" stroke="${fill}" stroke-width="4.2" stroke-linecap="round"/>`,
    clover:`${[[-7,-7],[7,-7],[-7,5],[7,5]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="7.5" fill="${fill}" stroke="${st}" stroke-width="1.8"/>`).join("")}<path d="M1 8c0 6-2 9-6 12" fill="none" stroke="${fill}" stroke-width="3.6"/>`,
    plus:`<path d="M-4-16h8v12h12v8H4v12h-8V4h-12v-8h12Z" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round"/>`,
    mult:`<path d="M-11-11 11 11M11-11-11 11" stroke="${fill}" stroke-width="7" stroke-linecap="round"/>`,
    gem:`<path d="M-7-15h14l8 9L0 17-15-6Z" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round"/><path d="M-15-6h30M-7-15 0-6 7-15M0-6v23" fill="none" stroke="rgba(255,255,255,.7)" stroke-width="2.2"/>`,
    mask:`<path d="M-17-8c6-5 28-5 34 0-1 12-7 18-17 18S-16 4-17-8Z" fill="${fill}" stroke="${st}" stroke-width="${w}"/><ellipse cx="-7" cy="0" rx="4.4" ry="3" fill="#111"/><ellipse cx="7" cy="0" rx="4.4" ry="3" fill="#111"/>`,
    gift:`<rect x="-14" y="-4" width="28" height="20" fill="${fill}" stroke="${st}" stroke-width="${w}"/><rect x="-16" y="-12" width="32" height="8" fill="${fill}" stroke="${st}" stroke-width="${w}"/><path d="M0-12v28" stroke="#fff" stroke-width="5"/><path d="M0-12c-8 1-11-8-4-9 5 0 4 6 4 9 0-3-1-9 4-9 7 1 4 10-4 9Z" fill="none" stroke="#fff" stroke-width="3"/>`,
    turtle:`<ellipse cy="3" rx="16" ry="11" fill="${fill}" stroke="${st}" stroke-width="${w}"/><circle cx="16" cy="-2" r="5" fill="${fill}" stroke="${st}" stroke-width="${w}"/><path d="M-8-3h16M0-8v19M-12 8h24" stroke="rgba(0,0,0,.35)" stroke-width="2.4"/>`,
    popcorn:`<path d="M-13-4h26l-4 21H-9Z" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round"/><path d="M-5-4l2 21M5-4l-2 21" stroke="#fff" stroke-width="4"/>${[[-10,-9],[0,-13],[10,-9]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="6.5" fill="#fff7cc" stroke="${st}" stroke-width="1.8"/>`).join("")}`,
    castle:`<path d="M-15 17V-7h-3v-9h8v6h4v-6h8v6h4v-6h8v9h-3v24Z" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round"/><path d="M-4 17v-8a4 4 0 0 1 8 0v8Z" fill="#263238"/>`,
    bones:`<path d="M-13 13 13-13" stroke="${fill}" stroke-width="6" stroke-linecap="round"/>${[[-15,8],[-8,15],[8,-15],[15,-8]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="5.4" fill="${fill}" stroke="${st}" stroke-width="1.8"/>`).join("")}`,
    brain:`<path d="M-5-14a9 8 0 0 1 12 3 9 8 0 0 1 4 12 9 8 0 0 1-8 8H-3a9 8 0 0 1-9-7 9 8 0 0 1-3-10 9 8 0 0 1 10-6Z" fill="${fill}" stroke="${st}" stroke-width="${w}"/><path d="M1-13v25M-8-4c4-3 6 2 2 5M9-6c-4 2-3 7 1 8" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="2.4"/>`,
    satellite:`<rect x="-6" y="-6" width="12" height="12" rx="2" fill="${fill}" stroke="${st}" stroke-width="${w}" transform="rotate(24)"/><path d="M-17-13l9 4-4 9-9-4ZM8 0l9-4 4 9-9 4Z" fill="#60a5fa" stroke="${st}" stroke-width="1.8"/><path d="M4 8c6 2 9 6 10 12M8 4c8 3 12 8 14 15" fill="none" stroke="${fill}" stroke-width="2.6"/>`,
    boot:`<path d="M-8-16h11v17l13 5v9H-8Z" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round"/><path d="M-8 8h11" stroke="rgba(255,255,255,.7)" stroke-width="3"/>`,
    telescope:`<path d="M-16 8 8-12l6 7L-8 13Z" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round"/><path d="M-4 8-11 18M1 5l4 13" stroke="${st}" stroke-width="3.6" stroke-linecap="round"/>`,
    camera:`<rect x="-17" y="-10" width="34" height="24" rx="4" fill="${fill}" stroke="${st}" stroke-width="${w}"/><circle r="7.5" fill="#bae6fd" stroke="${st}" stroke-width="2.4"/><rect x="-7" y="-16" width="14" height="7" rx="2" fill="${fill}" stroke="${st}" stroke-width="${w}"/>`,
    book:`<path d="M0-13c-5-4-12-5-17-3v29c5-2 12-1 17 3 5-4 12-5 17-3V-16c-5-2-12-1-17 3Z" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round"/><path d="M0-13v29" stroke="rgba(0,0,0,.35)" stroke-width="2.4"/>`,
    soda:`<path d="M-8-15h16l-2 31H-6Z" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round"/><path d="M-7-5h14" stroke="#fff" stroke-width="5"/>`,
    baseball:`<circle r="16" fill="#fff" stroke="${st}" stroke-width="${w}"/><path d="M-11-12c6 7 6 17 0 24M11-12c-6 7-6 17 0 24" fill="none" stroke="#dc2626" stroke-width="2.8" stroke-dasharray="4 3.4"/>`,
    bull:`<path d="M-16-12c2 7 7 10 12 10M16-12c-2 7-7 10-12 10" fill="none" stroke="${fill}" stroke-width="5" stroke-linecap="round"/><ellipse cy="6" rx="11" ry="10" fill="${fill}" stroke="${st}" stroke-width="${w}"/><circle cx="-4" cy="8" r="1.9" fill="#111"/><circle cx="4" cy="8" r="1.9" fill="#111"/>`,
    dna:`<path d="M-8-17c16 8-16 12 0 20M8-17c-16 8 16 12 0 20" fill="none" stroke="${fill}" stroke-width="3.6"/><path d="M-8-12h16M-5-3h10M-8 6h16" stroke="${fill}" stroke-width="3"/>`,
    snow:`${[0,60,120].map(a=>`<path d="M-16 0H16" stroke="${fill}" stroke-width="3.6" stroke-linecap="round" transform="rotate(${a})"/>`).join("")}<circle r="3.4" fill="${fill}"/>`,
    music:`<path d="M6 12V-14l13-3v13" fill="none" stroke="${fill}" stroke-width="4"/><ellipse cx="0" cy="13" rx="7" ry="5" fill="${fill}"/><ellipse cx="13" cy="9" rx="7" ry="5" fill="${fill}"/>`,
    shield:`<path d="M0-17 15-12v11c0 9-6 15-15 19C-9 14-15 8-15-1v-11Z" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round"/>`,
    target:`<circle r="16" fill="#fff" stroke="${st}" stroke-width="${w}"/><circle r="11" fill="${fill}"/><circle r="6" fill="#fff"/><circle r="2.6" fill="${fill}"/>`
  };
  return `<g transform="translate(${x} ${y}) scale(${s})">${P[kind]||P.star}</g>`;
}
const EMBLEM_RULES=[
 [/blueprint|stencil|certificate|license|todo|to do|trading|business|flash|loyalty|credit|parking|mail|abstract|square|certificate/,"cards"],
 [/egg/,"egg"],[/gros michel|cavendish|banana/,"banana"],[/rocket|space|astronomer|satellite/,"rocket"],
 [/lucky cat|cat/,"cat"],[/flower/,"flower"],[/popcorn/,"popcorn"],[/castle/,"castle"],[/campfire|burnt|madness/,"flame"],
 [/bones|mr\. bones/,"bones"],[/brainstorm/,"brain"],[/turtle/,"turtle"],[/gift/,"gift"],[/photograph/,"camera"],
 [/scholar|constellation|superposition|seance|sixth|hallucination|fortune|cartomancer/,"sparkle"],
 [/golden|ticket|money|moon|satellite/,"coin"],[/ice cream|seltzer|diet cola|soda/,"soda"],
 [/baseball/,"baseball"],[/bull/,"bull"],[/dna/,"dna"],[/snow|ice/,"snow"],[/troubadour|music/,"music"],
 [/baron|king|ancient|idol|matador|stuntman|showman|acrobat/,"crown"],[/vampire|blood|glass|rough gem|bloodstone|arrowhead|onyx/,"gem"],
 [/steel|stone|marble|castle|wall/,"wall"],[/hologram|invisible|smeared|throwback/,"ghost"],
 [/faceless|mime|pareidolia|scary|smiley|chaos|merry|oops|wee|half|jolly|zany|mad|crazy|droll|sly|wily|clever|devious|crafty|greedy|lusty|wrathful|gluttonous/,"mask"],
 [/four fingers|hand|raised fist|hack|juggler|drunkard|burglar|hiker|runner|walkie|sock|bootstraps/,"hand"],
 [/fibonacci|even|odd|8 ball|oops|six/,"dice"],[/banner|flag|throwback/,"target"],
 [/ceremonial|dagger|shortcut|riff|card sharp|hit the road|drivers/,"bolt"],
 [/blackboard|chalk|to do|todo/,"book"],[/supernova|space|constellation|shoot/,"star"],
 [/duo|trio|family|order|tribe|seeing double|sock and buskin/,"heart"],
 [/canio|triboulet|yorick|chicot|perkeo/,"crown"]
];
function emblemFor(name,key){
  const n=(name+" "+key).toLowerCase();
  for(const r of EMBLEM_RULES)if(r[0].test(n))return r[1];
  return ["star","heart","diamond","club","spade"][hashStr(key)%5];
}
function decor(h,color,n){
  let out="";
  for(let i=0;i<(n||7);i++){
    const x=8+((h>>(i*3))%84),y=8+((h>>(i*3+1))%84),r=1.4+((h>>i)%3);
    out+=i%3===0?`<path d="M${x} ${y-r*2}l${r} ${r*2} ${r*2} ${r} ${-r*2} ${r} ${-r} ${r*2} ${-r} ${-r*2} ${-r*2} ${-r} ${r*2} ${-r}Z" fill="${color}" opacity=".55"/>`
      :`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" opacity=".45"/>`;
  }
  return out;
}
function clownFace(h,legendary){
  const hat=hsl(h,72,52),hair=hsl(h+140,75,55),skin=["#fff3d6","#ffe4c7","#fff8e7","#fde68a"][h%4],nose=hsl(h+300,82,52);
  const eyes=h%4,mouth=(h>>3)%4;
  const eyeSvg=eyes===0?`<circle cx="-11" cy="2" r="3" fill="#222"/><circle cx="11" cy="2" r="3" fill="#222"/>`
    :eyes===1?sym("star",-11,2,.34,"#222","none")+sym("star",11,2,.34,"#222","none")
    :eyes===2?`<path d="M-15-2l8 8M-7-2l-8 8M7-2l8 8M15-2l-8 8" stroke="#222" stroke-width="3" stroke-linecap="round"/>`
    :`<path d="M-16 1q5-6 10 0M6 1q5-6 10 0" fill="none" stroke="#222" stroke-width="3.2" stroke-linecap="round"/>`;
  const mouthSvg=mouth===0?`<path d="M-13 17Q0 30 13 17" fill="none" stroke="#b91c1c" stroke-width="4" stroke-linecap="round"/>`
    :mouth===1?`<path d="M-12 16Q0 32 12 16Q0 21-12 16Z" fill="#7f1d1d"/><path d="M-8 18h16" stroke="#fff" stroke-width="3.4"/>`
    :mouth===2?`<ellipse cy="21" rx="7" ry="5.4" fill="#7f1d1d"/>`
    :`<path d="M-12 22Q0 14 12 22" fill="none" stroke="#b91c1c" stroke-width="4" stroke-linecap="round"/>`;
  const hatSvg=legendary
    ?`<g transform="translate(50 24)">${sym("crown",0,0,1.25,"#fbbf24")}</g>`
    :`<path d="M22 34Q16 12 30 8q3 8 8 9 2-10 12-12 10 2 12 12 5-1 8-9 14 4 8 26Q50 25 22 34Z" fill="${hat}" stroke="rgba(0,0,0,.3)" stroke-width="2.4"/><circle cx="29" cy="9" r="6" fill="${hair}"/><circle cx="50" cy="6" r="6.5" fill="#fbbf24"/><circle cx="71" cy="9" r="6" fill="${hair}"/>`;
  return `${hatSvg}
    <circle cx="24" cy="52" r="11" fill="${hair}"/><circle cx="76" cy="52" r="11" fill="${hair}"/>
    <circle cx="50" cy="56" r="29" fill="${skin}" stroke="rgba(0,0,0,.28)" stroke-width="2.4"/>
    <g transform="translate(50 50)">${eyeSvg}</g>
    <circle cx="50" cy="62" r="7.5" fill="${nose}" stroke="rgba(0,0,0,.25)" stroke-width="2"/>
    <circle cx="34" cy="68" r="5.5" fill="#fda4af" opacity=".75"/><circle cx="66" cy="68" r="5.5" fill="#fda4af" opacity=".75"/>
    <g transform="translate(50 52)">${mouthSvg}</g>
    <path d="M50 88 34 80v16ZM50 88l16-8v16Z" fill="${hair}" stroke="rgba(0,0,0,.3)" stroke-width="2"/><circle cx="50" cy="88" r="4.4" fill="${hat}"/>`;
}
const TAROT_SYM={"The Fool":"mask","The Magician":"wand","The High Priestess":"moon","The Empress":"flower","The Emperor":"crown","The Hierophant":"key","The Lovers":"heart","The Chariot":"wheel","Justice":"scales","The Hermit":"lantern","The Wheel of Fortune":"wheel","Strength":"paw","The Hanged Man":"chain","Death":"skull","Temperance":"cup","The Devil":"horns","The Tower":"tower","The Star":"star","The Moon":"moon","The Sun":"sun","Judgement":"trumpet","The World":"globe"};
const PLANET_COLORS={Mercury:"#b8a89a",Venus:"#e8b04b",Earth:"#38bdf8",Mars:"#ef6c4a",Jupiter:"#e0a878",Saturn:"#e7cf8f",Uranus:"#7dd3d8",Neptune:"#4f7df9",Pluto:"#c9a7a0","Planet X":"#a78bfa",Ceres:"#d6c48f",Eris:"#f0abfc"};
const SPECTRAL_SYM={Familiar:"cat",Grim:"skull",Incantation:"sparkle",Talisman:"gem",Aura:"sparkle",Wraith:"ghost",Sigil:"hexagon",Ouija:"eye",Ectoplasm:"ghost",Immolate:"flame",Ankh:"cross","Deja Vu":"reroll",Hex:"hexagon",Trance:"eye",Medium:"moon",Cryptid:"eye","The Soul":"flame","Black Hole":"spiral"};
const VOUCHER_SYM=[[/crystal|omen/,"eye"],[/telescope|observatory/,"telescope"],[/grabber|nacho/,"hand"],[/wasteful|recyclo/,"reroll"],[/tarot/,"moon"],[/planet/,"planet"],[/seed|money/,"coin"],[/blank/,"cards"],[/antimatter/,"atom"],[/magic|illusion/,"wand"],[/hiero|petro/,"pyramid"],[/director|retcon/,"camera"],[/paint|palette/,"palette"],[/clearance|liquidation/,"percent"],[/hone|glow/,"sparkle"],[/reroll/,"reroll"],[/overstock/,"cards"]];
const BOSS_SYM=[[/hook/,"hook"],[/ox/,"bull"],[/house/,"house"],[/wall/,"wall"],[/wheel/,"wheel"],[/arm/,"hand"],[/club/,"club"],[/fish/,"fish"],[/psychic/,"eye"],[/goad/,"needle"],[/water/,"drop"],[/window/,"window"],[/manacle/,"chain"],[/eye/,"eye"],[/mouth/,"mouth"],[/plant|leaf/,"leaf"],[/serpent/,"snake"],[/pillar/,"pillar"],[/needle/,"needle"],[/head/,"mask"],[/tooth/,"tooth"],[/flint/,"sparkle"],[/mark/,"mult"],[/acorn/,"acorn"],[/vessel/,"vase"],[/heart/,"heart"],[/bell/,"bell"]];
const TAG_SYM=[[/uncommon|rare/,"star"],[/negative/,"moon"],[/foil|holo|polychrome/,"sparkle"],[/investment|economy/,"coin"],[/voucher/,"ticket"],[/boss/,"target"],[/standard/,"cards"],[/charm/,"moon"],[/meteor|orbital/,"planet"],[/buffoon/,"mask"],[/handy|juggle/,"hand"],[/garbage/,"bin"],[/ethereal/,"ghost"],[/coupon/,"percent"],[/double|top-up/,"plus"],[/d6/,"dice"],[/speed/,"bolt"]];
function pickSym(rules,name,fallback){const n=name.toLowerCase();for(const r of rules)if(r[0].test(n))return r[1];return fallback;}
function itemIcon(item){
  const key=item.key||item.name||"",name=item.name||key,set=item.set||"";
  const cacheKey=set+"|"+key+"|"+name+"|"+(item.kind||"");
  if(iconCache.has(cacheKey))return iconCache.get(cacheKey);
  const h=hashStr(cacheKey),hue=h%360;
  let bg=hsl(hue,58,84),inner="";
  if(set==="Joker"){
    bg=`linear-gradient(160deg,${hsl(hue,70,88)},${hsl(hue+50,65,74)})`;
    inner=`<rect width="100" height="100" fill="${hsl(hue,68,86)}"/><path d="M0 100 100 0v100Z" fill="${hsl(hue+45,62,76)}" opacity=".65"/>${decor(h,"#ffffff",6)}${clownFace(h,item.rarity===4)}<circle cx="82" cy="82" r="15" fill="#fffdf5" stroke="rgba(0,0,0,.3)" stroke-width="2"/>${sym(emblemFor(name,key),82,82,.62,hsl(hue+180,72,48))}`;
  }else if(set==="Tarot"){
    inner=`<rect width="100" height="100" fill="${hsl(262+h%28,48,24)}"/>${decor(h,"#fde68a",9)}<rect x="7" y="7" width="86" height="86" rx="8" fill="none" stroke="#d4af37" stroke-width="2.6"/><rect x="12" y="12" width="76" height="76" rx="6" fill="none" stroke="#d4af37" stroke-width="1.2" opacity=".7"/>${sym(TAROT_SYM[name]||"star",50,50,1.85,"#f5c542")}`;
  }else if(set==="Planet"){
    const col=PLANET_COLORS[name]||hsl(hue,75,62),ring=/saturn|uranus|planet x/i.test(name);
    inner=`<rect width="100" height="100" fill="#101a33"/>${decor(h,"#ffffff",12)}<circle cx="50" cy="52" r="27" fill="${col}" stroke="rgba(255,255,255,.5)" stroke-width="2"/><path d="M24 44q26-10 52 0M25 60q25 9 50 0" fill="none" stroke="rgba(0,0,0,.28)" stroke-width="5"/><circle cx="${38+h%22}" cy="${40+h%18}" r="5" fill="rgba(0,0,0,.2)"/><circle cx="${58+h%14}" cy="${58+h%12}" r="3.6" fill="rgba(255,255,255,.35)"/>${ring?`<ellipse cx="50" cy="54" rx="44" ry="12" fill="none" stroke="${col}" stroke-width="5" opacity=".85" transform="rotate(-14 50 54)"/>`:""}`;
  }else if(set==="Spectral"){
    const soul=name==="The Soul",hole=name==="Black Hole";
    inner=`<rect width="100" height="100" fill="${hole?"#050510":hsl(215+h%30,55,20)}"/>${decor(h,"#a5f3fc",10)}${soul?`<circle cx="50" cy="50" r="34" fill="#f59e0b" opacity=".22"/><circle cx="50" cy="50" r="25" fill="#fbbf24" opacity=".22"/>`:""}${sym(SPECTRAL_SYM[name]||"ghost",50,52,2.05,soul?"#fbbf24":hole?"#c4b5fd":"#dbeafe")}`;
  }else if(set==="Voucher"){
    inner=`<rect width="100" height="100" fill="#f7ead2"/><path d="M22 4h56v22a9 9 0 0 0 0 18v52H22V44a9 9 0 0 0 0-18Z" fill="#f5b942" stroke="#92400e" stroke-width="2.6"/><path d="M22 74h56" stroke="#92400e" stroke-width="2.2" stroke-dasharray="4 4"/><text x="50" y="20" text-anchor="middle" font-size="10.5" font-weight="800" letter-spacing="1.5" fill="#92400e">VOUCHER</text>${sym(pickSym(VOUCHER_SYM,name,"ticket"),50,50,1.5,"#92400e","rgba(0,0,0,.2)")}<text x="50" y="90" text-anchor="middle" font-size="14" font-weight="800" fill="#92400e">$</text>`;
  }else if(set==="Boss"){
    const fin=/acorn|leaf|vessel|heart|bell/i.test(name);
    inner=`<rect width="100" height="100" fill="#262626"/><circle cx="50" cy="50" r="43" fill="${hsl(hue,62,42)}" stroke="${fin?"#fbbf24":"#e5e7eb"}" stroke-width="3.4"/><circle cx="50" cy="50" r="35" fill="${hsl(hue,58,88)}"/><circle cx="50" cy="50" r="43" fill="none" stroke="rgba(255,255,255,.75)" stroke-width="5" stroke-dasharray="6 7"/>${sym(pickSym(BOSS_SYM,name,"target"),50,50,1.55,hsl(hue,68,38))}`;
  }else if(set==="Tag"){
    inner=`<rect width="100" height="100" fill="#262626"/><path d="M22 14h48l18 18v54H22Z" fill="${hsl(hue,68,62)}" stroke="rgba(0,0,0,.35)" stroke-width="2.6" transform="rotate(6 50 50)"/><circle cx="34" cy="27" r="6" fill="#262626" stroke="#e5e7eb" stroke-width="2.6"/><path d="M34 27Q18 8 30 2" fill="none" stroke="#d6d3d1" stroke-width="2.6"/>${sym(pickSym(TAG_SYM,name,"star"),55,58,1.5,"#fffdf5")}`;
  }else if(set==="Pack"){
    const kind=item.kind||name;
    const conf=/buffoon/i.test(kind)?["#2563eb","mask"]:/arcana/i.test(kind)?["#7c3aed","moon"]:/celestial/i.test(kind)?["#0369a1","planet"]:/spectral/i.test(kind)?["#1e3a5f","ghost"]:["#b45309","cards"];
    const size=/mega/i.test(name)?"MEGA":/jumbo/i.test(name)?"JUMBO":"";
    inner=`<rect width="100" height="100" fill="#262626"/><path d="M16 12l8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6v76l-8-6-8 6-8-6-8 6-8-6-8 6-8-6-8 6-8-6Z" fill="${conf[0]}" stroke="rgba(255,255,255,.45)" stroke-width="2.4"/>${decor(h,"#ffffff",5)}${sym(conf[1],50,48,1.7,"#fffdf5")}${size?`<text x="50" y="86" text-anchor="middle" font-size="12" font-weight="800" letter-spacing="2" fill="#fff">${size}</text>`:""}`;
  }else if(set==="Base"||set==="Enhanced"){
    const m=name.match(/(Ace|King|Queen|Jack|10|[2-9]) of (Spades|Hearts|Diamonds|Clubs)/);
    const rank=m?({Ace:"A",King:"K",Queen:"Q",Jack:"J"}[m[1]]||m[1]):"?";
    const suit=m?m[2].toLowerCase().slice(0,-1):"spade";
    const red=m&&(m[2]==="Hearts"||m[2]==="Diamonds");
    const enh={m_bonus:["plus","#2563eb"],m_mult:["mult","#dc2626"],m_wild:["sparkle","#a855f7"],m_glass:["gem","#7dd3fc"],m_steel:["shield","#94a3b8"],m_stone:["wall","#78716c"],m_gold:["coin","#d97706"],m_lucky:["clover","#16a34a"]}[key];
    const cardBg=key==="m_steel"?"#cbd5e1":key==="m_stone"?"#a8a29e":key==="m_gold"?"#fde68a":key==="m_glass"?"#e0f2fe":"#fffdf5";
    inner=`<rect width="100" height="100" fill="#262626"/><rect x="14" y="5" width="72" height="90" rx="8" fill="${cardBg}" stroke="rgba(0,0,0,.4)" stroke-width="2.4"/>${key==="m_glass"?`<path d="M20 20 48 48 34 78M48 48l30-18M48 48l8 42" stroke="rgba(2,132,199,.55)" stroke-width="2.2" fill="none"/>`:""}<text x="22" y="26" font-size="17" font-weight="800" fill="${red?"#dc2626":"#1f2937"}">${rank}</text>${sym(suit,27,38,.52,red?"#dc2626":"#1f2937","none")}${sym(suit,50,54,1.55,red?"#dc2626":"#1f2937","none")}${enh?`<circle cx="76" cy="78" r="14" fill="#fff" stroke="rgba(0,0,0,.3)" stroke-width="2"/>${sym(enh[0],76,78,.58,enh[1])}`:""}`;
  }else{
    inner=`<rect width="100" height="100" fill="${hsl(hue,62,84)}"/>${decor(h,"#ffffff",6)}${sym(emblemFor(name,key),50,50,1.9,hsl(hue+180,72,45))}`;
  }
  const svg=`<svg viewBox="0 0 100 100" role="img" aria-label="${esc(name)}" focusable="false">${inner}</svg>`;
  iconCache.set(cacheKey,svg);
  return svg;
}
/* Sprites locais do usuário: itemKey -> object URL (blob do IndexedDB).
   Onde houver sprite correspondente, ele substitui a fotinha original. */
const userSprites=new Map();
const userSheets=new Map(); // kind -> object URL da sheet selecionada pelo usuário
const packSprites=new Map(); // pack key -> object URL do sprite individual
function sheetSliceHtml(cell,cls){
  if(cell&&cell.sheet==="boosters"){
    const ps=packSprites.get(cell.key);return ps?`<img class="user-sprite" src="${ps}" alt="">`:"";
  }
  const url=cell?userSheets.get(cell.sheet):null;
  if(!url)return "";
  return `<span class="${cls}" role="img" style="background-image:url(&quot;${url}&quot;);${sheetSliceStyle(cell.sheet,cell.x,cell.y)}"></span>`;
}
function artFor(item){
  const cell0=item&&item.key?atlasCellFor(item.key):null;
  if(cell0&&cell0.sheet==="boosters")return sheetSliceHtml(cell0,"sheet-sprite");
  const url=item&&item.key?userSprites.get(item.key):null;
  if(url)return `<img class="user-sprite" src="${url}" alt="${esc(item.name||item.key)}">`;
  if(item&&(item.set==="Base"||item.set==="Enhanced")){
    const deck=sheetSliceHtml(deckCellFor(item.name),"sheet-sprite");
    if(deck){
      const enh=item.key?sheetSliceHtml(atlasCellFor(item.key),"sheet-overlay"):"";
      return deck+enh;
    }
  }
  const slice=item&&item.key?sheetSliceHtml(atlasCellFor(item.key),"sheet-sprite"):"";
  if(slice)return slice;
  return itemIcon(item);
}
function tileArt(c){
  const edCell=c.edition&&EDITION_CELLS[c.edition]?{sheet:"editions",x:EDITION_CELLS[c.edition][0],y:EDITION_CELLS[c.edition][1]}:null;
  const edOverlay=edCell?sheetSliceHtml(edCell,"sheet-overlay"):"";
  const ed=c.edition&&!edOverlay?" edition-"+c.edition.toLowerCase():"";
  const sealCell=c.seal&&SEAL_CELLS[c.seal]?{sheet:"enhancers",x:SEAL_CELLS[c.seal][0],y:SEAL_CELLS[c.seal][1]}:null;
  const sealOverlay=sealCell?sheetSliceHtml(sealCell,"sheet-overlay seal-overlay"):"";
  const seal=sealOverlay||(c.seal?`<span class="seal-dot seal-${c.seal.toLowerCase()}" title="${esc(c.seal)} Seal"></span>`:"");
  return `<span class="tile-art${ed}">${artFor(c)}${edOverlay}${seal}</span>`;
}

/* desbloqueios */
function buildUnlocks(){
  const mk=(list,el,set)=>{el.innerHTML=list.map(c=>
    `<label class="unlock"><input type="checkbox" data-key="${c[0]}" ${locked.has(c[0])?"":"checked"}><span class="mini-icon">${artFor({key:c[0],name:c[1],set:set,rarity:c[2]})}</span><span>${esc(c[1])}${c[4]?"":' <span class="tag-lock">bloqueado no perfil novo</span>'}</span></label>`).join("");};
  mk(DATA.JOKERS,$("unlockJokers"),"Joker");mk(DATA.VOUCHERS,$("unlockVouchers"),"Voucher");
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
  const cls="tile set-"+String(c.set||"").toLowerCase()+(c.spawns?" soul":"")+(c.edition?" ed-"+c.edition.toLowerCase():"");
  const meta=[c.set,RARITY[c.rarity]||"",c.edition||"",c.seal?c.seal+" Seal":""].filter(Boolean).join(" · ");
  return `<div class="${cls}" data-name="${esc(fmtCard(c).toLowerCase())}">
    ${idx!=null?`<span class="tile-idx">${idx}</span>`:""}
    ${tileArt(c)}
    <span class="tile-name">${esc(c.name)}</span>
    <span class="tile-meta">${esc(meta)}</span>
    ${c.spawns?`<span class="tile-spawn"><span class="mini-icon">${artFor(c.spawns)}</span>→ ${esc(c.spawns.name)}</span>`:""}
  </div>`;
}
function topoTile(item,cls,meta){
  return `<div class="tile ${cls}" data-name="${esc(item.name.toLowerCase())}">${tileArt(item)}<span class="tile-name">${esc(item.name)}</span><span class="tile-meta">${esc(meta)}</span></div>`;
}
function parseCardsPerAnte(){
  const raw=$("cardsInput").value.split(",").map(x=>parseInt(x,10));
  const out=[];
  for(let i=0;i<8;i++){const v=raw[i]!=null&&!isNaN(raw[i])?raw[i]:(i===0?15:50);
    out.push(Math.min(50,Math.max(1,v)));}
  return out;
}
function buildOutput(seed,deckName,antes){
  const lines=["Seed: "+seed+"  Deck: "+deckName+"  Stake: White Stake  Version: 1.0.1f",""];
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
       <div class="topo-item"><h4>Voucher</h4>${topoTile({key:an.voucherKey,name:an.voucher,set:"Voucher"},"set-voucher","Voucher")}</div>
       <div class="topo-item"><h4>Boss</h4>${topoTile({key:(DATA.BLINDS.find(b=>b[1]===an.boss)||[])[0]||an.boss,name:an.boss,set:"Boss"},"set-boss","Boss Blind")}</div>
       <div class="topo-item"><h4>Tags</h4><div class="tags-row">${an.tags.map(t=>topoTile({key:(DATA.TAGS.find(x=>x[1]===t)||[])[0]||t,name:t,set:"Tag"},"set-tag","Tag")).join("")}</div></div>
     </div>
     <h4>Shop Queue</h4>
     <div class="fila">${an.queue.map((c,i)=>cardTile(c,i+1)).join("")}</div>
     ${an.shops.map(s=>`<h4>${s.visit} Shop — Packs</h4>`+
       s.packs.map(p=>`<p class="pacote"><span class="pack-icon">${artFor({key:p.key,name:p.name,set:"Pack",kind:p.kind})}</span><strong>${esc(p.name)}:</strong></p><div class="fila">${p.contents.map(c=>cardTile(c)).join("")}</div>`).join("")).join("")}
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

/* ===== Carregador local de sprites do usuário (IndexedDB) =====
   As imagens ficam só neste navegador: nunca são enviadas a servidor
   nenhum e não fazem parte do projeto/repo. */
const SPRITE_DB="imolate-sprites",SPRITE_STORE="sprites";
let spriteDbPromise=null;
function spriteDb(){
  if(!spriteDbPromise)spriteDbPromise=new Promise((resolve,reject)=>{
    if(typeof indexedDB==="undefined"){reject(new Error("sem IndexedDB"));return;}
    const req=indexedDB.open(SPRITE_DB,1);
    req.onupgradeneeded=()=>{req.result.createObjectStore(SPRITE_STORE,{keyPath:"key"});};
    req.onsuccess=()=>resolve(req.result);
    req.onerror=()=>reject(req.error);
  });
  return spriteDbPromise;
}
function spriteTx(mode,fn){
  return spriteDb().then(db=>new Promise((resolve,reject)=>{
    const tx=db.transaction(SPRITE_STORE,mode);
    const req=fn(tx.objectStore(SPRITE_STORE));
    tx.oncomplete=()=>resolve(req?req.result:undefined);
    tx.onerror=()=>reject(tx.error);
    tx.onabort=()=>reject(tx.error);
  }));
}
function setSpriteStatus(msg){const el=$("spriteStatus");if(el)el.textContent=msg;}
function refreshSpriteViews(){
  buildUnlocks();
  if(currentSeed)analyzeAndRender(currentSeed);
}
async function loadUserSprites(){
  try{
    const rows=await spriteTx("readonly",store=>store.getAll());
    for(const row of rows||[]){
      if(!row||!row.key||!row.blob)continue;
      if(row.key.startsWith("sheet:")){
        const kind=row.key.slice(6);
        const oldSheet=userSheets.get(kind);
        if(oldSheet)URL.revokeObjectURL(oldSheet);
        userSheets.set(kind,URL.createObjectURL(row.blob));
        continue;
      }
      const old=userSprites.get(row.key);
      if(old)URL.revokeObjectURL(old);
      userSprites.set(row.key,URL.createObjectURL(row.blob));
    }
    if(userSprites.size||userSheets.size){
      setSpriteStatus((userSprites.size?userSprites.size+" sprite(s) individual(is) ":"")+
        (userSheets.size?userSheets.size+" sheet(s) ("+[...userSheets.keys()].map(k=>SHEET_DEFS[k]?SHEET_DEFS[k].label:k).join(", ")+") ":"")+
        "carregado(s) neste navegador, substituindo as fotinhas originais onde há correspondência.");
      refreshSpriteViews();
    }
  }catch(e){/* sem IndexedDB: segue só com as fotinhas originais */}
}
async function handleSpriteFiles(fileList){
  const files=[...(fileList||[])].filter(f=>
    (f.type&&f.type.startsWith("image/"))||/\.(png|jpe?g|webp|gif|avif|bmp|svg)$/i.test(f.name));
  if(!files.length){setSpriteStatus("Nenhuma imagem encontrada na seleção.");return;}
  const matched=[],unmatched=[],records=[],sheetNames=[];
  for(const file of files){
    const kind=sheetKindForFile(file.name);
    if(kind){
      matched.push(file.name);sheetNames.push(SHEET_DEFS[kind].label);
      records.push({key:"sheet:"+kind,blob:file});
      const oldSheet=userSheets.get(kind);
      if(oldSheet)URL.revokeObjectURL(oldSheet);
      userSheets.set(kind,URL.createObjectURL(file));
      continue;
    }
    const keys=matchSpriteFile(file.name);
    if(!keys.length){unmatched.push(file.name);continue;}
    matched.push(file.name);
    for(const key of keys)records.push({key:key,blob:file});
  }
  for(const rec of records){
    const old=userSprites.get(rec.key);
    if(old)URL.revokeObjectURL(old);
    userSprites.set(rec.key,URL.createObjectURL(rec.blob));
  }
  let persisted=true;
  try{await spriteTx("readwrite",store=>{for(const rec of records)store.put(rec);});}
  catch(e){persisted=false;}
  refreshSpriteViews();
  let msg=matched.length+" imagem(ns) aplicada(s) como sprite local"+
    (persisted?" e salva(s) neste navegador.":" (não foi possível salvar neste navegador; vale só nesta aba).");
  if(unmatched.length)msg+=" Sem correspondência pelo nome: "+
    unmatched.slice(0,8).join(", ")+(unmatched.length>8?" e mais "+(unmatched.length-8):"")+".";
  if(sheetNames.length)msg+=" Sheet(s) fatiada(s) localmente: "+sheetNames.join(", ")+".";
  msg+=" Total: "+userSprites.size+" sprite(s) individual(is), "+userSheets.size+" sheet(s).";
  setSpriteStatus(msg);
}
$("btnSpritesFiles").addEventListener("click",()=>$("spriteFilesInput").click());
$("btnSpritesFolder").addEventListener("click",()=>$("spriteFolderInput").click());
$("spriteFilesInput").addEventListener("change",e=>{handleSpriteFiles(e.target.files);e.target.value="";});
$("spriteFolderInput").addEventListener("change",e=>{handleSpriteFiles(e.target.files);e.target.value="";});
$("btnSpritesRemove").addEventListener("click",async()=>{
  for(const url of userSprites.values())URL.revokeObjectURL(url);
  userSprites.clear();
  for(const url of userSheets.values())URL.revokeObjectURL(url);
  userSheets.clear();
  try{await spriteTx("readwrite",store=>store.clear());}catch(e){}
  refreshSpriteViews();
  setSpriteStatus("Sprites locais removidos. Voltaram as fotinhas originais.");
});


/* ===== Sheets da raiz do repositório: carregamento automático =====
   Ao abrir a página, busca as sprite sheets que já estão na raiz do repo
   (mesma pasta do index.html) e fatia com a mesma função do carregador
   local (handleSpriteFiles -> sheetKindForFile + sheetSliceHtml), sem o
   usuário selecionar arquivo nenhum. Se um arquivo não existir ou o fetch
   falhar (ex.: abrir via file://), segue com as fotinhas originais e o
   carregador local continua disponível. */
const REPO_SHEETS=["Jokers.png","Tarots.png","Vouchers.png","tags.png","BlindChips.png","Enhancers.png","Editions.png","stickers.png","8BitDeck.png"];
async function loadRepoSheets(){
  const files=[];
  await Promise.all(REPO_SHEETS.map(async name=>{
    try{
      const res=await fetch(name);
      if(!res.ok)return;
      const blob=await res.blob();
      files.push(new File([blob],name,{type:blob.type||"image/png"}));
    }catch(e){/* sem fetch: fotinhas originais */}
  }));
  /* Boosters.png veio em tiras por linha (boosters-row0..8.png): remonta a
     sheet 4x9 num canvas e entrega como um arquivo só pro fatiador. */
  try{
    const rows=await Promise.all([0,1,2,3,4,5,6,7,8].map(async r=>{
      const res=await fetch("boosters-row"+r+".png");
      if(!res.ok)throw new Error("row "+r);
      return createImageBitmap(await res.blob());
    }));
    const cv=document.createElement("canvas");
    cv.width=rows[0].width;cv.height=rows[0].height*9;
    const cx=cv.getContext("2d");
    rows.forEach((img,r)=>cx.drawImage(img,0,r*rows[0].height));
    const blob=await new Promise(res=>cv.toBlob(res,"image/png"));
    if(blob)files.push(new File([blob],"Boosters.png",{type:"image/png"}));
  }catch(e){/* sem tiras: segue pros packs */}
  /* sprites individuais dos packs: arquivo guarda base64 em texto */
  await Promise.all(BOOSTERS.map(async b=>{
    try{
      const res=await fetch("pack-"+b.key+".png");
      if(!res.ok)return;
      const buf=new Uint8Array(await res.arrayBuffer());
      let bytes=buf;
      if(buf.length>4&&buf[0]===0xc2&&buf[1]===0x89){
        /* utf8 de latin1: cada byte >=128 virou 2 bytes; desfaz */
        const txt=new TextDecoder("utf-8").decode(buf);
        bytes=new Uint8Array(txt.length);
        for(let i=0;i<txt.length;i++)bytes[i]=txt.charCodeAt(i)&0xff;
      }else if(!(buf.length>4&&buf[0]===0x89&&buf[1]===0x50)){
        const txt=new TextDecoder().decode(buf).trim();
        const bin=atob(txt);
        bytes=new Uint8Array(bin.length);
        for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
      }
      packSprites.set(b.key,URL.createObjectURL(new Blob([bytes],{type:"image/png"})));
    }catch(e){}
  }));
  if(files.length)await handleSpriteFiles(files);
  refreshSpriteViews();
}

/* init */
$("deckSelect").innerHTML=DECKS.map(d=>`<option value="${d.id}">${esc(d.name)}</option>`).join("");
$("deckSelect").value="ghost";
buildUnlocks();buildObjectives();renderLib();
const params=new URLSearchParams(location.search);
if(params.get("deck")&&DECKS.some(d=>d.id===params.get("deck")))$("deckSelect").value=params.get("deck");
const startSeed=normalizeSeed(params.get("seed")||"ALEEB");
$("seedInput").value=startSeed;analyzeAndRender(startSeed);
loadUserSprites().then(loadRepoSheets);
}
