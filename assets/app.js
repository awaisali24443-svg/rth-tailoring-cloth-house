(function(){
"use strict";
var $ = function(id){ return document.getElementById(id); };
var LANG = "ur";
function t(o){ return o[LANG]; }
function toast(msg){
  var el = $("toast"); el.textContent = msg; el.classList.add("show");
  clearTimeout(el._h); el._h = setTimeout(function(){ el.classList.remove("show"); }, 2400);
}
var WA = "https://wa.me/923339810267";
/* logo + photos are inlined as data URIs so this single file is self-contained:
   the exported/pushed copy needs no image folder beside it */
var LOGO = "assets/logo.svg";
document.documentElement.style.setProperty("--logo-img", 'url("' + LOGO + '")');
(function(){ var fav = document.createElement("link"); fav.rel = "icon";
  fav.type = "image/png"; fav.href = LOGO; document.head.appendChild(fav);
  Array.prototype.forEach.call(document.querySelectorAll("[data-logo]"),
    function(im){ im.src = LOGO; }); })();
function siteBase(){
  /* Vercel is the primary domain: WhatsApp order links always point there,
     even when the visitor is on the GitHub Pages copy */
  return "https://rth-tailoring-cloth-house.vercel.app/";
}
function itemHash(id, colour, option, qty){
  return "item-" + id + ".html?c=" + colour + "&o=" + (option||0) + "&q=" + (qty||1);
}
function itemLink(id, colour, option, qty){
  var b = siteBase(); return b ? b + itemHash(id, colour, option, qty) : itemHash(id, colour, option, qty);
}
function brandSlug(name){ return name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""); }
var waIcon = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2Z"/></svg>';
var NAV = [
  ["index.html","home",{ur:"ہوم",en:"Home"}],
  ["catalogue.html","catalogue",{ur:"کیٹلاگ",en:"Catalogue"}],
  ["gallery.html","gallery",{ur:"گیلری",en:"Gallery"}],
  ["brands.html","brands",{ur:"برانڈز",en:"Brands"}],
  ["visit.html","visit",{ur:"دکان",en:"Visit"}]
];
var currentPage = "home";

var BRANDS=[
{name:"Grace",varieties:["Summer Wash & Wear","Four-Season","Caflam","Jelly Pop","Liner","Shaffex","Fairy Dust"],colors:["#f2ead8","#cfd6dd","#8fa3b8","#46586a","#22304d","#5e2129"]},
{name:"Gul Ahmed · Ideas",varieties:["Latha","Vision","Insignia","Cotton","Blended","Dobby","Jacquard","Slub","Cotton-Linen"],colors:["#ffffff","#e8dfc6","#b98d54","#5c6238","#7d2e35","#1e4634"]},
{name:"Alkaram",varieties:["Blended","Cotton","Wash & Wear","Waistcoat (ready)"],colors:["#f6e7bd","#c9a227","#a3542e","#5a3a26","#2e4a5a","#141210"]},
{name:"J. (Junaid Jamshed)",varieties:["Premium Boski","Cotton Latha","Platinum","Gold","Silver","Expression"],colors:["#ffffff","#f2ead8","#d9c9a3","#8a7a68","#22304d","#1c1c1e"]},
{name:"Bareeze Man",varieties:["Palladium","Rhodium-PIMA","Chromium-PIMA","Spun Silver","Spun Gold Egyptian","Premium Latha","Royal Latha"],colors:["#ffffff","#f6e7bd","#cfd6dd","#9db4c6","#46586a","#3e2a1e"]},
{name:"Dynasty",varieties:["Star","Gold","Cotton King","Exclusive Boski","Signature","Twister","Windsor","Goldline","Monarch","Gladiator"],colors:["#e8dfc6","#b98d54","#7a4a2b","#5e2129","#22304d","#141210"]},
{name:"Pasha",varieties:["Silver Storm","Summit","Platinum Classic","Heritage","Four Seasons Supreme","Ultima","Vanquish"],colors:["#f2ead8","#d9c9a3","#8a7a68","#5c6238","#2e2a26","#5e2129"]},
{name:"Ahmed Fabrics",varieties:["Wash & Wear","Premium Cotton","Latha","KT Finish","Seasonal Series"],colors:["#ffffff","#e8dfc6","#b8c4cc","#6b7f6e","#46586a","#3e2a1e"]},
{name:"Edenrobe",varieties:["Shalwar Kameez","Waistcoat","Prince Coat","Sherwani","Blazers","Unstitched"],colors:["#f2ead8","#c9a227","#7a4a2b","#1e4634","#5e2129","#141210"]},
{name:"Cambridge",varieties:["Kurta + Waistcoat","Formal Shirts","Blazers","Suits"],colors:["#ffffff","#cfd6dd","#8fa3b8","#22304d","#4a4a4f","#141210"]},
{name:"Charcoal",varieties:["2-Piece Suit","3-Piece Suit","Blazers","Prince Coats","Ethnic Wear"],colors:["#4a4a4f","#22304d","#1c1c1e","#5a3a26","#7d7a72","#5e2129"]},
{name:"Diners",varieties:["2-Piece Suit","Blazers","Kurta","Waistcoat","Formal Shirts"],colors:["#ffffff","#9db4c6","#22304d","#4a4a4f","#7a2e35","#141210"]},
{name:"Royal Tag",varieties:["Suits","Waistcoats","Blazers","Kurta","Formal / Casual"],colors:["#e8dfc6","#b98d54","#46586a","#22304d","#3d4429","#141210"]},
{name:"Amir Adnan",varieties:["Sherwani","Prince Suit","Waistcoat","Kurta","Kameez Shalwar"],colors:["#f6e7bd","#c9a227","#7a2e35","#1e4634","#22304d","#141210"]}
];
var COLOURS = [
  [{ur:"چارکول گرے",en:"Charcoal Grey"},"#4a4a4f"],[{ur:"جٹ بلیک",en:"Jet Black"},"#1c1c1e"],
  [{ur:"اونٹی رنگ",en:"Camel Tan"},"#b98d54"],[{ur:"زیتونی",en:"Olive Green"},"#5c6238"],
  [{ur:"گہرا براؤن",en:"Deep Brown"},"#5a3a26"],[{ur:"میرون",en:"Maroon"},"#5e2129"],
  [{ur:"ٹیوپ",en:"Taupe"},"#8a7a68"],[{ur:"سلیٹ بلیو",en:"Slate Blue"},"#46586a"],
  [{ur:"گہرا زیتونی",en:"Dark Olive"},"#3d4429"],[{ur:"کافی",en:"Coffee"},"#3e2a1e"],
  [{ur:"اسٹون گرے",en:"Stone Grey"},"#7d7a72"],[{ur:"سرسوں",en:"Mustard"},"#b8860b"],
  [{ur:"بوتل گرین",en:"Bottle Green"},"#1e4634"],[{ur:"نیوی",en:"Navy"},"#22304d"]
];
var CATS = [
  {id:"all", label:{ur:"سب کچھ",en:"All"}},
  {id:"cloth", label:{ur:"کپڑا",en:"Cloth"}},
  {id:"waistcoat", label:{ur:"ویسٹ کوٹ کیٹلاگ",en:"Waistcoat Catalogue"}},
  {id:"coat", label:{ur:"کوٹ کیٹلاگ",en:"Coat Catalogue"}},
  {id:"kameez", label:{ur:"شلوار قمیض",en:"Shalwar Kameez"}}
];
var OPTIONS = {
  cloth:[
    {add:0, label:{ur:"صرف کپڑا",en:"Cloth only"}},
    {add:2000, label:{ur:"کپڑا + سلائی (+Rs 2,000)",en:"Cloth + stitching (+Rs 2,000)"}}],
  waistcoat:[
    {add:0, label:{ur:"عام بٹن",en:"Standard buttons"}},
    {add:300, label:{ur:"سنہرے بٹن (+Rs 300)",en:"Gold buttons (+Rs 300)"}},
    {add:1000, label:{ur:"ہلکی کڑھائی (+Rs 1,000)",en:"Tone-on-tone embroidery (+Rs 1,000)"}}],
  coat:[
    {add:0, label:{ur:"عام استر",en:"Standard lining"}},
    {add:1500, label:{ur:"پریمیم استر (+Rs 1,500)",en:"Premium lining (+Rs 1,500)"}},
    {add:2000, label:{ur:"کالر کڑھائی (+Rs 2,000)",en:"Collar embroidery (+Rs 2,000)"}}],
  kameez:[
    {add:0, label:{ur:"عام ڈیزائن",en:"Standard design"}},
    {add:300, label:{ur:"کنٹراسٹ پٹی (+Rs 300)",en:"Contrast placket (+Rs 300)"}}]
};
function P(id,cat,type,brand,price,tag,def,nameUr,nameEn,descUr,descEn){
  return {id:id,cat:cat,type:type,brand:brand,price:price,tag:tag,def:def,
    name:{ur:nameUr,en:nameEn},desc:{ur:descUr,en:descEn}};
}

var PRODUCTS = [
  /* cloth */
  P("bannu-wool","cloth","cloth","RTH · Bannu Wool",7500,"poster",0,
    "اصل بنوں وول","Original Bannu Wool",
    "خالص اون، نرم و گرم — شبقدر کی سردی کے لیے۔",
    "Pure wool, soft and warm for Shabqadar winters."),
  P("grace-wash","cloth","cloth","Grace",5500,"market",7,
    "Grace سمر واش اینڈ ویئر","Grace Summer Wash & Wear",
    "Grace کی مشہور گرمیوں والی ورائٹی — آفیشل رینج Rs 5,500–10,500 سے شروع۔",
    "Grace's well-known summer variety — official range starts Rs 5,500–10,500."),
  P("gul-latha","cloth","cloth","Gul Ahmed",5500,"market",10,
    "Gul Ahmed لٹھا","Gul Ahmed Latha",
    "سفید و کریم لٹھا جمعہ و عید کے لیے — ان سٹیچڈ رینج Rs 5,500–8,200۔",
    "White/cream latha for Jummah and Eid — unstitched range Rs 5,500–8,200."),
  P("alkaram-blended","cloth","cloth","Alkaram",3073,"market",4,
    "Alkaram بلینڈڈ","Alkaram Blended",
    "روزمرہ کے لیے بلینڈڈ کپڑا — سیل رینج Rs 3,073–6,993۔",
    "Everyday blended cloth — sale range Rs 3,073–6,993."),
  P("j-boski","cloth","cloth","J.",4490,"market",1,
    "J. پریمیم بوسکی","J. Premium Boski",
    "بوسکی کی درجہ بندیاں — ان سٹیچڈ Rs 4,490–6,490۔",
    "Boski tiers — unstitched Rs 4,490–6,490."),
  P("bareeze-palladium","cloth","cloth","Bareeze Man",6950,"market",10,
    "Bareeze Man Palladium کاٹن","Bareeze Man Palladium Cotton",
    "پریمیم کاٹن — رینج Rs 6,950–17,950، مصری کاٹن اوپر والی درجہ بندی میں۔",
    "Premium cotton — range Rs 6,950–17,950, Egyptian cotton in upper tiers."),
  P("dynasty-gold","cloth","cloth","Dynasty",4200,"market",2,
    "Dynasty Gold","Dynasty Gold",
    "پریمیم سے لگژری تک کی ورائٹیز — ریٹیلر لسٹ Rs 4,200 سے شروع۔",
    "Premium-to-luxury varieties — retailer list starts Rs 4,200."),
  P("edenrobe-cloth","cloth","cloth","Edenrobe",7000,"market",8,
    "Edenrobe ان سٹیچڈ","Edenrobe Unstitched",
    "ریڈی سوٹ رینج Rs 7,000–9,000 کی بنیاد پر اشارتی قیمت۔",
    "Indicative price based on the Rs 7,000–9,000 ready-suit range."),
  P("khaddar-winter","cloth","cloth","RTH",3500,"demo",6,
    "کھدر / کراندی (سردیوں کا)","Khaddar / Karandi (Winter)",
    "سردیوں کا بھاری کپڑا، چادر کے ساتھ جوڑ کے لیے۔",
    "Heavy winter cloth, pairs well with a shawl."),
  /* waistcoat catalogue */
  P("wc-classic","waistcoat","waistcoat","RTH Designing",2500,"demo",3,
    "کلاسک سادہ ویسٹ کوٹ","Classic Plain Waistcoat",
    "قمیض پر صاف بیٹھنے والا سادہ ویسٹ کوٹ۔",
    "Plain waistcoat that sits clean over the kameez."),
  P("wc-jamawar","waistcoat","waistcoat","RTH Designing",3500,"demo",5,
    "جاماوار ویسٹ کوٹ","Jamawar Waistcoat",
    "جاماوار پیٹرن — شادی و ولیمے کے لیے پسندیدہ۔",
    "Jamawar pattern — a favourite for weddings and walima."),
  P("wc-velvet","waistcoat","waistcoat","RTH Designing",4000,"demo",13,
    "مخمل ویسٹ کوٹ","Velvet Waistcoat",
    "مخمل کی شان، سنہرے بٹن کے ساتھ بہترین جوڑ۔",
    "Velvet richness, best paired with gold buttons."),
  P("wc-embroidered","waistcoat","waistcoat","RTH Designing",4500,"demo",8,
    "کڑھائی والا ویسٹ کوٹ","Embroidered Waistcoat",
    "کالر و پٹی پر ہلکی کڑھائی — دلہا کے لیے خاص۔",
    "Light collar and placket embroidery — made for the groom."),
  P("wc-rawsilk","waistcoat","waistcoat","RTH Designing",3800,"demo",2,
    "خام ریشم ویسٹ کوٹ","Raw Silk Waistcoat",
    "خام ریشم کی چمک، کریم سوٹ کے ساتھ کلاسک جوڑ۔",
    "Raw-silk sheen, a classic pairing with a cream suit."),
  P("wc-groom","waistcoat","waistcoat","RTH Designing",5000,"demo",11,
    "دلہا اسپیشل ویسٹ کوٹ","Groom Special Waistcoat",
    "دلہا پیکیج کا حصہ۔",
    "Part of the groom package."),
  /* coat catalogue */
  P("prince-coat","coat","coat","RTH Designing",6000,"demo",13,
    "پرنس کوٹ","Prince Coat",
    "بین کالر، شیروانی سے چھوٹا — ولیمے کے لیے موزوں۔",
    "Band collar, shorter than a sherwani — right for walima."),
  P("sherwani","coat","coat","RTH Designing",9000,"demo",5,
    "شیروانی","Sherwani",
    "گھٹنے تک لمبائی — بارات کے لیے۔",
    "Knee-length for baraat."),
  P("suit-2pc","coat","coat","RTH Designing",8000,"demo",0,
    "ٹو پیس سوٹ (ویسٹرن)","Two-Piece Suit (Western)",
    "نوچ یا پیک لیپل، ٹرائل کے ساتھ فٹنگ۔",
    "Notch or peak lapel, fitted with a trial."),
  P("suit-3pc","coat","coat","RTH Designing",11000,"demo",1,
    "تھری پیس سوٹ","Three-Piece Suit",
    "کوٹ + ویسٹ کوٹ + پینٹ — مکمل سیٹ۔",
    "Coat + waistcoat + trouser — complete set."),
  P("blazer","coat","coat","RTH Designing",6500,"demo",7,
    "بلیزر","Blazer",
    "قمیض یا شرٹ کے اوپر — دفتر و تقریب دونوں کے لیے۔",
    "Over kameez or shirt — for office and occasions alike."),
  P("long-coat","coat","coat","RTH Designing",7500,"demo",4,
    "لانگ کوٹ (بنوں وول)","Long Coat (Bannu Wool)",
    "بنوں وول میں سردیوں کا لانگ کوٹ، گرم و بھاری۔",
    "Winter long coat in Bannu Wool — warm and substantial."),
  /* shalwar kameez */
  P("sk-ban","kameez","kameez","RTH Tailoring",2000,"demo",10,
    "شلوار قمیض — بین کالر","Shalwar Kameez — Ban Collar",
    "بین کالر، چھپی پٹی — ویسٹ کوٹ کے نیچے بہترین۔",
    "Ban collar, hidden placket — best under a waistcoat."),
  P("sk-shirt","kameez","kameez","RTH Tailoring",2000,"demo",7,
    "شلوار قمیض — شرٹ کالر","Shalwar Kameez — Shirt Collar",
    "شرٹ کالر و بٹن کف — روزمرہ و دفتر کے لیے۔",
    "Shirt collar and button cuff — for daily and office wear."),
  P("sk-eid","kameez","kameez","RTH Tailoring",2500,"demo",6,
    "عید اسپیشل سفید سوٹ","Eid Special White Suit",
    "سفید لٹھے کا سوٹ، فرنچ کف کے آپشن کے ساتھ۔",
    "White latha suit with a French-cuff option.")
];
/* product photos: copyright-free stock (Pexels free licence), one per item,
   inlined as WebP data URIs (760px, q75) so the export is a single file */
var PHOTOS = {
"bannu-wool":"assets/photos/bannu-wool.svg",
"grace-wash":"assets/photos/grace-wash.svg",
"gul-latha":"assets/photos/gul-latha.svg",
"alkaram-blended":"assets/photos/alkaram-blended.svg",
"j-boski":"assets/photos/j-boski.svg",
"bareeze-palladium":"assets/photos/bareeze-palladium.svg",
"dynasty-gold":"assets/photos/dynasty-gold.svg",
"edenrobe-cloth":"assets/photos/edenrobe-cloth.svg",
"khaddar-winter":"assets/photos/khaddar-winter.svg",
"wc-classic":"assets/photos/wc-classic.svg",
"wc-jamawar":"assets/photos/wc-jamawar.svg",
"wc-velvet":"assets/photos/wc-velvet.svg",
"wc-embroidered":"assets/photos/wc-embroidered.svg",
"wc-rawsilk":"assets/photos/wc-rawsilk.svg",
"wc-groom":"assets/photos/wc-groom.svg",
"prince-coat":"assets/photos/prince-coat.svg",
"sherwani":"assets/photos/sherwani.svg",
"suit-2pc":"assets/photos/suit-2pc.svg",
"suit-3pc":"assets/photos/suit-3pc.svg",
"blazer":"assets/photos/blazer.svg",
"long-coat":"assets/photos/long-coat.svg",
"sk-ban":"assets/photos/sk-ban.svg",
"sk-shirt":"assets/photos/sk-shirt.svg",
"sk-eid":"assets/photos/sk-eid.svg",
"tile-cloth":"assets/photos/tile-cloth.svg",
"tile-waistcoat":"assets/photos/tile-waistcoat.svg",
"tile-coat":"assets/photos/tile-coat.svg",
"tile-kameez":"assets/photos/tile-kameez.svg"
};
function productPhoto(p, eager){
  return '<img src="'+PHOTOS[p.id]+'" alt="'+p.name.en+'"'+(eager?'':' loading="lazy"')+'>';
}
function colourChip(ci){
  return '<span class="colour-chip"><i style="background:'+COLOURS[ci][1]+'"></i>'+t(COLOURS[ci][0])+'</span>';
}


var catState = {cat:"all", brand:"all", price:"all", q:"", sort:"featured"};
var cardColour = {};
var detail = null;
var cart = [];
var cartName = "";
function productById(id){ return PRODUCTS.filter(function(p){ return p.id === id; })[0]; }
function rs(n){ return "Rs " + n.toLocaleString("en-PK"); }
function catLabel(id){
  var c = CATS.filter(function(x){ return x.id === id; })[0];
  return c ? t(c.label) : id;
}
function unitPrice(p, option){ return p.price + (OPTIONS[p.cat][option||0].add || 0); }

/* ---------- chrome ---------- */
function renderNav(){
  $("navLinks").innerHTML = NAV.map(function(n){
    return '<a href="'+n[0]+'"'+(currentPage===n[1]?' class="active" aria-current="page"':'')+'>'+t(n[2])+'</a>';
  }).join("") + '<a class="nav-cta" href="'+WA+'" target="_blank" rel="noopener">WhatsApp</a>';
  $("mobileMenu").innerHTML = NAV.map(function(n){
    return '<a href="'+n[0]+'">'+t(n[2])+'</a>';
  }).join("") + '<a class="btn btn-wa" href="'+WA+'" target="_blank" rel="noopener">WhatsApp · 0333 9810267</a>';
  $("langBtn").textContent = LANG === "ur" ? "English" : "اردو";
  $("stickyBar").innerHTML =
    '<a href="catalogue.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg>'+(LANG==="ur"?"کیٹلاگ":"Catalogue")+'</a>'+
    '<a class="sb-wa" href="'+WA+'" target="_blank" rel="noopener">'+waIcon+'WhatsApp</a>'+
    '<a href="tel:+923339810267"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg>'+(LANG==="ur"?"کال":"Call")+'</a>';
  $("foot").innerHTML =
    '<div class="foot"><div>'+
      '<a class="brand" href="index.html"><img class="brand-logo" src="'+LOGO+'" alt="R.T.H Tailoring Cloth House logo">'+
      '<span class="bn">RTH Tailoring<small>&amp; Cloth House · Shabqadar</small></span></a>'+
      '<p style="color:var(--muted);margin-top:14px">'+(LANG==="ur"?"جاپان مارکیٹ، مینا بازار، شبقدر":"Japan Market, Meena Bazaar, Shabqadar")+'</p></div>'+
    '<ul>'+NAV.map(function(n){return '<li><a href="'+n[0]+'">'+t(n[2])+'</a></li>';}).join("")+'</ul>'+
    '<ul>'+
      '<li><a href="tel:+923339810267" dir="ltr">0333 9810267</a></li>'+
      '<li><a href="https://wa.me/923013035640" target="_blank" rel="noopener" dir="ltr">0301 3035640</a></li>'+
      '<li><a href="https://www.facebook.com/people/RTH-Shabqadar-Bazar/100064290339240/" target="_blank" rel="noopener">Facebook</a></li>'+
      '<li><a href="https://www.instagram.com/rth_tailoring_89/" target="_blank" rel="noopener">Instagram</a></li>'+
    '</ul></div>'+
    '<div class="foot-base">© RTH Tailoring &amp; Cloth House, Shabqadar · '+
    (LANG==="ur"?"کیٹلاگ تصاویر: Pexels (مفت لائسنس) · سلے سوٹ: RTH کی اپنی تصاویر":"Catalogue photos: Pexels (free licence) · Stitched suits: RTH's own photos")+'</div>';
}
function renderHero(){
  var ur = LANG === "ur";
  $("hero").style.display = currentPage === "home" ? "" : "none";
  $("hero").innerHTML = '<div class="wrap">'+
    '<img class="hero-logo" src="'+LOGO+'" alt="R.T.H Tailoring Cloth House logo">'+
    '<h1 class="shop-name"><span class="sn-rth">R<b>T</b>H</span>'+
    '<span class="sn-rest">Tailoring &amp; Cloth House</span>'+
    (ur ? '<span class="sn-ur">آر ٹی ایچ ٹیلرنگ اینڈ کلاتھ ہاؤس</span>' : '')+'</h1>'+
    '<p class="lead">'+(ur
      ? "شلوار قمیض، ویسٹ کوٹ، کوٹ اور برانڈڈ کپڑا — جاپان مارکیٹ، مینا بازار، شبقدر۔"
      : "Shalwar kameez, waistcoats, coats and branded cloth — Japan Market, Meena Bazaar, Shabqadar.")+'</p>'+
    '<div class="btn-row"><a class="btn btn-gold" href="catalogue.html">'+(ur?"کیٹلاگ دیکھیں":"View catalogue")+'</a>'+
    '<a class="btn btn-wa" href="'+WA+'" target="_blank" rel="noopener">'+waIcon+'WhatsApp</a></div>'+
  '</div>';
}

/* ---------- product cards ---------- */
function productCard(p){
  var ur = LANG === "ur";
  var ci = cardColour[p.id] != null ? cardColour[p.id] : p.def;
  var dots = COLOURS.slice(0,6).map(function(c,i){
    return '<button type="button" data-dot="'+p.id+':'+i+'" aria-pressed="'+(i===ci)+'" '+
      'aria-label="'+t(c[0])+'" title="'+t(c[0])+'" style="background:'+c[1]+'"></button>';
  }).join("") + '<span class="more">+'+(COLOURS.length-6)+'</span>';
  return '<article class="prod">'+
    '<button type="button" class="prod-visual" data-open="'+p.id+'" aria-label="'+t(p.name)+'">'+
      '<span class="price-tag">'+rs(p.price)+'</span>'+productPhoto(p)+colourChip(ci)+'</button>'+
    '<div class="prod-body"><div class="prod-brand">'+p.brand+'</div>'+
    '<h3>'+t(p.name)+'</h3>'+
    '<div class="prod-dots" role="group" aria-label="'+(ur?"رنگ":"Colours")+'">'+dots+'</div>'+
    '<div class="prod-price"><b>'+rs(p.price)+'</b></div>'+
    '<div class="prod-actions"><a class="btn btn-gold" href="'+itemHash(p.id, ci, 0, 1)+'">'+(ur?"رنگ چن کر آرڈر کریں":"Pick colour & order")+'</a></div>'+
    '</div></article>';
}
function filteredProducts(){
  var list = PRODUCTS.filter(function(p){
    if(catState.cat !== "all" && p.cat !== catState.cat) return false;
    if(catState.brand !== "all" && p.brand.indexOf(catState.brand) !== 0) return false;
    if(catState.price === "u3500" && p.price >= 3500) return false;
    if(catState.price === "3500-6000" && (p.price < 3500 || p.price > 6000)) return false;
    if(catState.price === "6000-9000" && (p.price < 6000 || p.price > 9000)) return false;
    if(catState.price === "o9000" && p.price <= 9000) return false;
    if(catState.q){
      var hay = (p.name.ur+" "+p.name.en+" "+p.brand).toLowerCase();
      if(hay.indexOf(catState.q.toLowerCase()) === -1) return false;
    }
    return true;
  });
  if(catState.sort === "low") list.sort(function(a,b){ return a.price-b.price; });
  if(catState.sort === "high") list.sort(function(a,b){ return b.price-a.price; });
  return list;
}
function renderGrid(){
  var grid = $("prodGrid"); if(!grid) return;
  var list = filteredProducts();
  var ur = LANG === "ur";
  $("resultsLine").innerHTML = '<b>'+list.length+'</b> '+(ur?"آئٹم":"items");
  grid.innerHTML = list.length ? list.map(productCard).join("")
    : '<div class="empty-box" style="grid-column:1/-1"><h3>'+(ur?"کچھ نہیں ملا":"Nothing found")+'</h3>'+
      '<p>'+(ur?"فلٹر بدل کر دوبارہ دیکھیں۔":"Try changing the filters.")+'</p></div>';
}
function catalogueHTML(){
  var ur = LANG === "ur";
  var brands = [];
  PRODUCTS.forEach(function(p){
    var b = p.brand.split(" · ")[0];
    if(brands.indexOf(b) === -1) brands.push(b);
  });
  return '<div class="toolbar">'+
    '<div class="cat-chips" id="catChips" role="group" aria-label="'+(ur?"کیٹیگری":"Category")+'">'+
      CATS.map(function(c){
        return '<button type="button" class="cat-chip" data-cat="'+c.id+'" aria-pressed="'+(catState.cat===c.id)+'">'+t(c.label)+'</button>';
      }).join("")+'</div>'+
    '<div class="tool-row">'+
      '<div><label for="catSearch">'+(ur?"تلاش":"Search")+'</label>'+
      '<input id="catSearch" type="text" placeholder="'+(ur?"مثلاً: ویسٹ کوٹ، Grace…":"e.g. waistcoat, Grace…")+'" value="'+catState.q.replace(/"/g,"&quot;")+'"></div>'+
      '<div><label for="catBrand">'+(ur?"برانڈ":"Brand")+'</label><select id="catBrand">'+
        '<option value="all">'+(ur?"تمام برانڈز":"All brands")+'</option>'+
        brands.map(function(b){ return '<option value="'+b+'"'+(catState.brand===b?" selected":"")+'>'+b+'</option>'; }).join("")+
      '</select></div>'+
      '<div><label for="catPrice">'+(ur?"قیمت":"Price")+'</label><select id="catPrice">'+
        [["all",ur?"تمام قیمتیں":"All prices"],["u3500","Rs 3,500 "+(ur?"سے کم":"under")],
         ["3500-6000","Rs 3,500 – 6,000"],["6000-9000","Rs 6,000 – 9,000"],["o9000","Rs 9,000+"]]
        .map(function(o){ return '<option value="'+o[0]+'"'+(catState.price===o[0]?" selected":"")+'>'+o[1]+'</option>'; }).join("")+
      '</select></div>'+
      '<div><label for="catSort">'+(ur?"ترتیب":"Sort")+'</label><select id="catSort">'+
        [["featured",ur?"خاص":"Featured"],["low",ur?"قیمت: کم سے زیادہ":"Price: low to high"],["high",ur?"قیمت: زیادہ سے کم":"Price: high to low"]]
        .map(function(o){ return '<option value="'+o[0]+'"'+(catState.sort===o[0]?" selected":"")+'>'+o[1]+'</option>'; }).join("")+
      '</select></div>'+
    '</div></div>'+
    '<p class="results-line" id="resultsLine"></p>'+
    '<div class="prod-grid" id="prodGrid"></div>'+
    '<p style="color:var(--faint);font-size:.88rem;margin-top:20px">'+(ur
      ? "قیمتیں اشارتی ہیں — حتمی قیمت اور اسٹاک آرڈر پر واٹس ایپ سے تصدیق ہوگا۔"
      : "Prices are indicative — final price and stock are confirmed on WhatsApp.")+'</p>';
}
function bindCatalogue(){
  if(!$("catChips")) return;
  $("catChips").addEventListener("click", function(e){
    var b = e.target.closest("[data-cat]"); if(!b) return;
    catState.cat = b.dataset.cat;
    Array.prototype.forEach.call(this.children, function(x){
      x.setAttribute("aria-pressed", x.dataset.cat === catState.cat ? "true" : "false");
    });
    renderGrid();
  });
  $("catSearch").addEventListener("input", function(){ catState.q = this.value.trim(); renderGrid(); });
  $("catBrand").addEventListener("change", function(){ catState.brand = this.value; renderGrid(); });
  $("catPrice").addEventListener("change", function(){ catState.price = this.value; renderGrid(); });
  $("catSort").addEventListener("change", function(){ catState.sort = this.value; renderGrid(); });
  renderGrid();
}


/* ---------- stitched suits gallery: RTH's own photos ----------
   assets/suits/suit-01..21.svg — cropped/edited, light transparent
   RTH logo watermark across the whole image, baked into each file */
var SUIT_DETAILS = [
  "pocket","cuff","collar-pocket","collar-pocket","cuff","placket-pocket","collar",
  "pocket","collar","collar-placket","cuff","collar-placket","collar-placket",
  "collar-pocket","cuff","buttons","collar","collar-placket","collar-placket",
  "collar","collar"
];
var SUIT_DETAIL_LABEL = {
  "pocket":{ur:"جیب کی تفصیل",en:"Pocket detail"},
  "cuff":{ur:"کف کی تفصیل",en:"Cuff detail"},
  "collar":{ur:"کالر کی تفصیل",en:"Collar detail"},
  "buttons":{ur:"بٹن اور پٹی",en:"Buttons & placket"},
  "collar-pocket":{ur:"شرٹ کالر اور جیب",en:"Shirt collar & pocket"},
  "collar-placket":{ur:"شرٹ کالر اور پٹی",en:"Shirt collar & placket"},
  "placket-pocket":{ur:"پٹی اور جیب",en:"Placket & pocket"}
};
var SUIT_PHOTOS=["assets/suits/suit-01.svg","assets/suits/suit-02.svg","assets/suits/suit-03.svg","assets/suits/suit-04.svg","assets/suits/suit-05.svg","assets/suits/suit-06.svg","assets/suits/suit-07.svg","assets/suits/suit-08.svg","assets/suits/suit-09.svg","assets/suits/suit-10.svg","assets/suits/suit-11.svg","assets/suits/suit-12.svg","assets/suits/suit-13.svg","assets/suits/suit-14.svg","assets/suits/suit-15.svg","assets/suits/suit-16.svg","assets/suits/suit-17.svg","assets/suits/suit-18.svg","assets/suits/suit-19.svg","assets/suits/suit-20.svg","assets/suits/suit-21.svg"];
function suitSrc(i){ return SUIT_PHOTOS[i]; }
function suitName(i){
  return (LANG === "ur" ? "سلے سوٹ — ڈیزائن " : "Stitched suit — Design ") + (i + 1);
}
function suitCard(i){
  var label = suitName(i) + " · " + t(SUIT_DETAIL_LABEL[SUIT_DETAILS[i]]);
  return '<button type="button" class="suit-card" data-suit="' + i + '" aria-label="' + label + '">' +
    '<img src="' + suitSrc(i) + '" alt="RTH ' + label + '" width="800" height="1000" loading="lazy" decoding="async">' +
    '<span class="suit-cap"><span>' + t(SUIT_DETAIL_LABEL[SUIT_DETAILS[i]]) + '</span>' +
    '<span class="no">' + (i + 1) + ' / ' + SUIT_DETAILS.length + '</span></span></button>';
}
function gallerySection(preview){
  var ur = LANG === "ur";
  var idx = SUIT_DETAILS.map(function(_, i){ return i; });
  if(preview) idx = idx.slice(0, 8);
  return '<section' + (preview ? '' : '') + '><div class="wrap">' +
    '<h2 class="sec-title">' + (ur ? "RTH کے سلے ہوئے سوٹ" : "Stitched by RTH") + '</h2>' +
    '<p class="sec-sub">' + (ur
      ? "ہماری اپنی سلائی کی اصل تصاویر — کالر، پٹی، جیب اور کف کی صفائی خود دیکھیں۔ تصویر پر کلک کریں، بڑی تصویر کھلے گی؛ پسند آئے تو اسی ڈیزائن نمبر کے ساتھ واٹس ایپ پر آرڈر کریں۔"
      : "Real photos of our own stitching — check the collar, placket, pocket and cuff finishing yourself. Tap a photo to see it large; if you like it, order on WhatsApp with its design number.") + '</p>' +
    '<div class="suit-grid' + (preview ? '' : ' all') + '">' + idx.map(suitCard).join("") + '</div>' +
    (preview
      ? '<div class="btn-row" style="margin-top:28px;justify-content:center">' +
        '<a class="btn btn-gold" href="gallery.html">' + (ur ? "تمام 21 تصاویر دیکھیں" : "See all 21 photos") + '</a></div>'
      : '<div class="btn-row" style="margin-top:28px;justify-content:center">' +
        '<a class="btn btn-wa" href="' + WA + '?text=' + encodeURIComponent("Assalamualaikum, mujhe RTH se suit silwana hai. Details bata dein.") + '" target="_blank" rel="noopener">' + waIcon +
        (ur ? "اپنا سوٹ سلوائیں — واٹس ایپ" : "Get your suit stitched — WhatsApp") + '</a></div>') +
  '</div></section>';
}
function galleryPage(){ return gallerySection(false); }

/* lightbox */
var lbIndex = -1, lbReturnFocus = null;
function suitWaLink(i){
  return WA + "?text=" + encodeURIComponent(
    "Assalamualaikum, mujhe RTH ka ye stitched suit design chahiye: Design " + (i + 1) +
    " (website gallery photo " + (i + 1) + " / " + SUIT_DETAILS.length + "). Is ki price aur details bata dein.");
}
function renderLightbox(){
  var ur = LANG === "ur";
  var i = lbIndex;
  $("lightbox").innerHTML =
    '<div class="lb-top"><span class="lb-count">' + (i + 1) + ' / ' + SUIT_DETAILS.length + '</span>' +
    '<button type="button" class="x-btn" id="lbClose" aria-label="' + (ur ? "بند کریں" : "Close") + '">×</button></div>' +
    '<div class="lb-stage">' +
      '<button type="button" class="lb-nav" id="lbPrev" aria-label="' + (ur ? "پچھلی تصویر" : "Previous photo") + '">‹</button>' +
      '<img src="' + suitSrc(i) + '" alt="RTH ' + suitName(i) + '" width="800" height="1000">' +
      '<button type="button" class="lb-nav" id="lbNext" aria-label="' + (ur ? "اگلی تصویر" : "Next photo") + '">›</button>' +
    '</div>' +
    '<div class="lb-foot"><span class="lb-cap">' + suitName(i) + ' · ' + t(SUIT_DETAIL_LABEL[SUIT_DETAILS[i]]) + '</span>' +
    '<a class="btn btn-wa" href="' + suitWaLink(i) + '" target="_blank" rel="noopener">' + waIcon +
    (ur ? "یہ ڈیزائن واٹس ایپ پر منگوائیں" : "Order this design on WhatsApp") + '</a></div>';
  /* preload neighbours so prev/next feels instant */
  [i - 1, i + 1].forEach(function(j){
    if(j >= 0 && j < SUIT_DETAILS.length){ var im = new Image(); im.src = suitSrc(j); }
  });
}
function openSuit(i, trigger){
  lbIndex = i;
  lbReturnFocus = trigger || document.activeElement;
  renderLightbox();
  $("lightbox").classList.add("open");
  document.body.style.overflow = "hidden";
  var c = $("lbClose"); if(c) c.focus();
}
function closeSuit(){
  if(lbIndex < 0) return;
  lbIndex = -1;
  $("lightbox").classList.remove("open");
  $("lightbox").innerHTML = "";
  document.body.style.overflow = "";
  if(lbReturnFocus && lbReturnFocus.focus) lbReturnFocus.focus();
  lbReturnFocus = null;
}
function stepSuit(d){
  if(lbIndex < 0) return;
  lbIndex = (lbIndex + d + SUIT_DETAILS.length) % SUIT_DETAILS.length;
  renderLightbox();
}

/* ---------- pages ---------- */
function homePage(){
  var ur = LANG === "ur";
  var tiles = [
    ["category-cloth.html","tile-cloth",{ur:"کپڑا",en:"Cloth"}],
    ["category-waistcoat.html","tile-waistcoat",{ur:"ویسٹ کوٹ",en:"Waistcoat"}],
    ["category-coat.html","tile-coat",{ur:"کوٹ",en:"Coat"}],
    ["category-kameez.html","tile-kameez",{ur:"شلوار قمیض",en:"Shalwar Kameez"}]
  ].map(function(x){
    return '<a class="tile" href="'+x[0]+'"><img src="'+PHOTOS[x[1]]+'" alt="'+t(x[2])+'" loading="lazy">'+
      '<span class="tile-in"><h3>'+t(x[2])+'</h3></span></a>';
  }).join("");
  var featured = ["bannu-wool","wc-jamawar","prince-coat","sk-ban","grace-wash","wc-velvet","suit-3pc","gul-latha"]
    .map(productById).filter(Boolean);
  return '<section style="padding-top:8px"><div class="wrap"><div class="tile-grid">'+tiles+'</div></div></section>'+
  gallerySection(true)+
  '<section style="padding-top:6px"><div class="wrap">'+
    '<h2 class="sec-title">'+(ur?"خاص آئٹم":"Featured")+'</h2>'+
     '<p class="sec-sub">'+(ur?"آئٹم منتخب کریں، پھر رنگ چنیں۔ قیمت اور اسٹاک واٹس ایپ پر کنفرم ہوگا۔":"Pick an item, then choose its colour. Price and stock are confirmed on WhatsApp.")+'</p>'+
    '<div class="prod-grid">'+featured.map(productCard).join("")+'</div>'+
    '<div class="btn-row" style="margin-top:28px;justify-content:center">'+
      '<a class="btn" href="catalogue.html">'+(ur?"پورا کیٹلاگ دیکھیں":"See full catalogue")+'</a></div>'+
  '</div></section>'+
  '<section style="background:rgba(255,255,255,.45)"><div class="wrap" style="text-align:center">'+
    '<h2 class="sec-title">'+(ur?"برانڈز":"Brands")+'</h2>'+
    '<div class="varieties" style="justify-content:center;margin:18px 0 24px">'+
      BRANDS.map(function(b){ return '<a href="brand-'+brandSlug(b.name)+'.html" style="text-decoration:none"><span>'+b.name+'</span></a>'; }).join("")+
    '</div>'+
    '<a class="btn" href="brands.html">'+(ur?"تمام برانڈز دیکھیں":"See all brands")+'</a>'+
  '</div></section>'+
  visitSection(true);
}
function cataloguePage(){
  var ur = LANG === "ur";
  return '<section><div class="wrap">'+
    '<h2 class="sec-title">'+(ur?"کیٹلاگ":"Catalogue")+'</h2>'+
    '<p class="sec-sub">'+(ur?"آئٹم منتخب کریں، پھر رنگ چنیں۔":"Pick an item, then choose its colour.")+'</p>'+
    catalogueHTML()+'</div></section>';
}
function brandsPage(){
  var ur = LANG === "ur";
  return '<section><div class="wrap">'+
    '<h2 class="sec-title">'+(ur?"برانڈز":"Brands")+'</h2>'+
    '<p class="sec-sub">'+(ur?"برانڈ منتخب کریں — ورائٹیز اور آئٹم دیکھیں۔ اسٹاک واٹس ایپ پر کنفرم ہوگا۔":"Pick a brand to see its varieties and items. Stock is confirmed on WhatsApp.")+'</p>'+
    '<div class="brand-grid">'+BRANDS.map(function(b){
      return '<a class="brand-card" href="brand-'+brandSlug(b.name)+'.html">'+
        '<div class="bname">'+b.name+'</div>'+
        '<div class="dots" aria-hidden="true">'+b.colors.map(function(c){return '<i style="background:'+c+'"></i>';}).join("")+'</div>'+
        '<div class="varieties">'+b.varieties.map(function(v){return '<span>'+v+'</span>';}).join("")+'</div></a>';
    }).join("")+'</div></div></section>';
}
function brandPage(slug){
  var ur = LANG === "ur";
  var b = BRANDS.filter(function(x){ return brandSlug(x.name) === slug; })[0];
  if(!b) return null;
  var items = PRODUCTS.filter(function(p){ return p.brand.indexOf(b.name.split(" ·")[0]) === 0; });
  return {title:b.name+" — RTH Shabqadar", html:'<section><div class="wrap">'+
    '<div class="breadcrumb"><a href="brands.html">'+(ur?"برانڈز":"Brands")+'</a><span>›</span><span>'+b.name+'</span></div>'+
    '<h2 class="sec-title" dir="ltr" style="text-align:start">'+b.name+'</h2>'+
    '<div class="dots" aria-hidden="true">'+b.colors.map(function(c){return '<i style="background:'+c+'"></i>';}).join("")+'</div>'+
    '<div class="varieties" style="margin-bottom:30px">'+b.varieties.map(function(v){return '<span>'+v+'</span>';}).join("")+'</div>'+
    (items.length
      ? '<div class="prod-grid">'+items.map(productCard).join("")+'</div>'
      : '<div class="empty-box"><p>'+(ur?"اس برانڈ کے آئٹم کے لیے واٹس ایپ پر پوچھیں۔":"Ask on WhatsApp for this brand's items.")+'</p>'+
        '<div class="btn-row" style="justify-content:center;margin-top:16px"><a class="btn btn-wa" href="'+WA+'?text='+
        encodeURIComponent("Assalamualaikum, "+b.name+" ka cloth chahiye.")+'" target="_blank" rel="noopener">'+waIcon+'WhatsApp</a></div></div>')+
  '</div></section>'};
}
function visitSection(compact){
  var ur = LANG === "ur";
  return '<section id="visit"><div class="wrap">'+
    '<h2 class="sec-title">'+(ur?"دکان":"Visit")+'</h2>'+
    '<p class="sec-sub">'+(ur?"جاپان مارکیٹ، مینا بازار، شبقدر":"Japan Market, Meena Bazaar, Shabqadar")+'</p>'+
    '<div class="visit-grid">'+
      '<div class="card">'+
        '<div class="contact-line"><span>'+(ur?"پتہ":"Address")+'</span><b>'+(ur?"جاپان مارکیٹ، مینا بازار، شبقدر":"Japan Market, Meena Bazaar, Shabqadar")+'</b></div>'+
        '<div class="contact-line"><span>WhatsApp / '+(ur?"کال":"Call")+'</span><a href="tel:+923339810267" dir="ltr">0333 9810267</a></div>'+
        '<div class="contact-line"><span>WhatsApp 2</span><a href="https://wa.me/923013035640" target="_blank" rel="noopener" dir="ltr">0301 3035640</a></div>'+
        '<div class="contact-line"><span>Facebook</span><a href="https://www.facebook.com/people/RTH-Shabqadar-Bazar/100064290339240/" target="_blank" rel="noopener">R.T.H Shabqadar Bazar ↗</a></div>'+
        '<div class="contact-line"><span>Instagram</span><a href="https://www.instagram.com/rth_tailoring_89/" target="_blank" rel="noopener">@rth_tailoring_89 ↗</a></div>'+
        '<div class="btn-row" style="margin-top:20px"><a class="btn btn-wa" href="'+WA+'" target="_blank" rel="noopener">'+waIcon+'WhatsApp</a>'+
        '<a class="btn" href="tel:+923339810267">'+(ur?"کال کریں":"Call")+'</a></div>'+
      '</div>'+
      '<div class="map-frame"><div><div class="pin" aria-hidden="true"><i></i></div>'+
        '<h3 style="font-size:1.4rem">'+(ur?"مینا بازار، شبقدر":"Meena Bazaar, Shabqadar")+'</h3>'+
        '<div class="btn-row" style="justify-content:center;margin-top:18px">'+
        '<a class="btn btn-gold" href="https://maps.app.goo.gl/pnzwcioXiHbC5cSX6" target="_blank" rel="noopener">Google Maps ↗</a></div>'+
      '</div></div>'+
    '</div></div></section>';
}
function itemPage(){
  var ur = LANG === "ur";
  var p = productById(detail.id);
  var ci = detail.colour;
  var total = unitPrice(p, detail.option) * detail.qty;
  var related = PRODUCTS.filter(function(x){ return x.cat === p.cat && x.id !== p.id; }).slice(0,4);
  return '<section><div class="wrap">'+
    '<div class="breadcrumb"><a href="catalogue.html">'+(ur?"کیٹلاگ":"Catalogue")+'</a><span>›</span>'+
    '<a href="category-'+p.cat+'.html">'+catLabel(p.cat)+'</a><span>›</span><span>'+t(p.name)+'</span></div>'+
    '<div class="item-card"><div class="item-grid">'+
      '<div class="item-visual"><span class="price-tag">'+rs(p.price)+'</span>'+
        productPhoto(p, true)+
        '<div class="colour-name"><i style="background:'+COLOURS[ci][1]+'"></i>'+t(COLOURS[ci][0])+'</div></div>'+
      '<div class="item-body">'+
        '<div class="prod-brand">'+p.brand+'</div>'+
        '<h1>'+t(p.name)+'</h1>'+
        '<p class="item-desc">'+t(p.desc)+'</p>'+
        '<div class="item-price"><b>'+rs(unitPrice(p, detail.option))+'</b></div>'+
        '<span class="dlabel">'+(ur?"رنگ:":"Colour:")+' <b>'+t(COLOURS[ci][0])+'</b></span>'+
        '<div class="detail-swatches" id="detailSwatches" role="group" aria-label="'+(ur?"رنگ":"Colours")+'">'+
          COLOURS.map(function(c,i){
            return '<button type="button" class="swatch" data-colour="'+i+'" aria-pressed="'+(i===ci)+'" '+
              'aria-label="'+t(c[0])+'" title="'+t(c[0])+'" style="background:'+c[1]+'"></button>';
          }).join("")+'</div>'+
        '<span class="dlabel">'+(ur?"آپشن":"Option")+'</span>'+
        '<div class="opts" id="detailOpts">'+OPTIONS[p.cat].map(function(o,i){
          return '<button type="button" class="opt" data-option="'+i+'" aria-pressed="'+(i===detail.option)+'">'+t(o.label)+'</button>';
        }).join("")+'</div>'+
        '<span class="dlabel">'+(ur?"تعداد":"Quantity")+'</span>'+
        '<div class="qty"><button type="button" id="qtyMinus" aria-label="−">−</button>'+
        '<output id="qtyOut">'+detail.qty+'</output>'+
        '<button type="button" id="qtyPlus" aria-label="+">+</button></div>'+
        '<div class="item-actions">'+
          '<button type="button" class="btn" id="addCartBtn">'+(ur?"کارٹ میں ڈالیں":"Add to cart")+' · <span dir="ltr">'+rs(total)+'</span></button>'+
          '<a class="btn btn-wa" id="orderNowBtn" href="#" target="_blank" rel="noopener">'+waIcon+(ur?"واٹس ایپ پر آرڈر کریں":"Order on WhatsApp")+'</a>'+
        '</div>'+
      '</div>'+
    '</div></div>'+
    (related.length ? '<h2 class="sec-title" style="margin-top:44px">'+(ur?"مزید دیکھیں":"More like this")+'</h2>'+
      '<div class="prod-grid" style="margin-top:20px">'+related.map(productCard).join("")+'</div>' : '')+
  '</div></section>';
}

/* ---------- order messages (sent only; never previewed) ---------- */
function lineFor(it){
  var p = productById(it.id);
  return "• " + p.name.en + " (" + p.brand + ")\n" +
    "  Code: RTH-" + it.id.toUpperCase() + "-" + COLOURS[it.colour][0].en.toUpperCase().replace(/[^A-Z]+/g,"-") + "\n" +
    "  Colour: " + COLOURS[it.colour][0].en + " | " + OPTIONS[p.cat][it.option].label.en +
    " | Qty: " + it.qty + " | " + rs(unitPrice(p, it.option) * it.qty) + "\n" +
    "  " + itemLink(it.id, it.colour, it.option, it.qty);
}
function singleMessage(){
  var p = productById(detail.id);
  return "Assalamualaikum, mujhe ye order karna hai:\n\n" + lineFor(detail) +
    "\n\nTotal: " + rs(unitPrice(p, detail.option) * detail.qty);
}
function cartMessage(){
  var lines = ["Assalamualaikum, mujhe ye order karna hai:", ""];
  cart.forEach(function(it){ lines.push(lineFor(it)); });
  lines.push("", "Total: " + rs(cartTotal()));
  if(cartName.trim()) lines.push("Naam: " + cartName.trim());
  return lines.join("\n");
}

/* ---------- cart ---------- */
function cartCount(){ return cart.reduce(function(s,it){ return s + it.qty; }, 0); }
function cartTotal(){
  return cart.reduce(function(s,it){
    return s + unitPrice(productById(it.id), it.option) * it.qty;
  }, 0);
}
function addToCart(id, colour, option, qty){
  var found = cart.filter(function(it){
    return it.id === id && it.colour === colour && it.option === option;
  })[0];
  if(found) found.qty += qty; else cart.push({id:id, colour:colour, option:option, qty:qty});
  renderCart();
  toast(LANG === "ur" ? "کارٹ میں شامل ہو گیا" : "Added to cart");
}
function renderCart(){
  var ur = LANG === "ur";
  var fab = $("cartFab");
  fab.innerHTML = (ur ? "کارٹ" : "Cart") + ' <span class="count">' + cartCount() + '</span>';
  fab.classList.toggle("show", cartCount() > 0);
  var items = cart.length ? cart.map(function(it,i){
    var p = productById(it.id);
    return '<div class="cart-item"><h4>'+t(p.name)+'</h4>'+
      '<p><span class="cdot" style="background:'+COLOURS[it.colour][1]+'"></span>'+
      t(COLOURS[it.colour][0])+' · '+t(OPTIONS[p.cat][it.option].label)+'</p>'+
      '<div class="cart-line"><span class="qty">'+
        '<button type="button" data-cart-minus="'+i+'" aria-label="−">−</button>'+
        '<output>'+it.qty+'</output>'+
        '<button type="button" data-cart-plus="'+i+'" aria-label="+">+</button></span>'+
        '<b>'+rs(unitPrice(p, it.option) * it.qty)+'</b></div>'+
      '<button type="button" class="remove-btn" data-cart-remove="'+i+'">'+(ur?"ہٹائیں":"Remove")+'</button></div>';
  }).join("") : '<div class="cart-empty"><p>'+(ur?"کارٹ خالی ہے۔":"Your cart is empty.")+'</p></div>';
  $("cartDrawer").innerHTML =
    '<div class="drawer-head"><h3>'+(ur?"کارٹ":"Cart")+'</h3>'+
    '<button type="button" class="x-btn" id="cartClose" aria-label="'+(ur?"بند کریں":"Close")+'">×</button></div>'+
    '<div class="drawer-items">'+items+'</div>'+
    (cart.length ?
      '<div class="drawer-foot">'+
      '<div class="row total"><span>'+(ur?"کل":"Total")+'</span><b>'+rs(cartTotal())+'</b></div>'+
      '<input id="cartName" type="text" placeholder="'+(ur?"آپ کا نام (اختیاری)":"Your name (optional)")+'" value="'+cartName.replace(/"/g,"&quot;")+'">'+
      '<a class="btn btn-wa" id="cartOrder" href="#" target="_blank" rel="noopener">'+waIcon+(ur?"واٹس ایپ پر آرڈر کریں":"Order on WhatsApp")+'</a>'+
      '<button type="button" class="btn" id="cartClear">'+(ur?"کارٹ خالی کریں":"Clear cart")+'</button></div>' : '');
  var nameEl = $("cartName");
  if(nameEl) nameEl.addEventListener("input", function(){ cartName = this.value; syncCartOrder(); });
  syncCartOrder();
}
function syncCartOrder(){
  var a = $("cartOrder");
  if(a) a.href = WA + "?text=" + encodeURIComponent(cartMessage());
}
function openCart(){
  renderCart();
  $("cartDrawer").classList.add("open");
  $("backdrop").classList.add("show");
}
function closeCart(){
  $("cartDrawer").classList.remove("open");
  $("backdrop").classList.remove("show");
}

/* ---------- routing ---------- */
var TITLES = {
  home:{ur:"RTH Tailoring & Cloth House — شبقدر",en:"RTH Tailoring & Cloth House — Shabqadar"},
  catalogue:{ur:"کیٹلاگ — RTH شبقدر",en:"Catalogue — RTH Shabqadar"},
  gallery:{ur:"سلے ہوئے سوٹ — RTH شبقدر",en:"Stitched Suits — RTH Shabqadar"},
  brands:{ur:"برانڈز — RTH شبقدر",en:"Brands — RTH Shabqadar"},
  visit:{ur:"دکان — RTH شبقدر",en:"Visit — RTH Shabqadar"}
};
function parseRoute(){
  var h = location.hash || "";
  var m;
  if(h.indexOf("#/") === 0){
    if(m = h.match(/^#\/item\/([a-z0-9-]+)(?:\?(.*))?$/)) location.replace("item-"+m[1]+".html"+(m[2]?"?"+m[2]:""));
    else if(m = h.match(/^#\/category\/([a-z]+)$/)) location.replace("category-"+m[1]+".html");
    else if(m = h.match(/^#\/brand\/([a-z0-9-]+)$/)) location.replace("brand-"+m[1]+".html");
    else if(h === "#/catalogue") location.replace("catalogue.html");
    else if(h === "#/gallery") location.replace("gallery.html");
    else if(h === "#/brands") location.replace("brands.html");
    else if(h === "#/visit") location.replace("visit.html");
    else if(h === "#/bannu") location.replace("item-bannu-wool.html");
    else if(h !== "#/") location.replace("catalogue.html");
    if(h !== "#/") return {page:"home"};
  }
  var P = window.PAGE || {page:"home"};
  if(P.page === "item"){
    var q = {};
    location.search.replace(/^\?/,"").split("&").forEach(function(kv){
      var p = kv.split("="); if(p[0]) q[p[0]] = p[1];
    });
    return {page:"item", id:P.id, c:parseInt(q.c,10), o:parseInt(q.o,10), q:parseInt(q.q,10)};
  }
  if(P.page === "category") return {page:"catalogue", cat:P.cat};
  return P;
}
function render(scroll){
  var r = parseRoute();
  currentPage = r.page === "item" || r.page === "brand" ? "catalogue" : r.page;
  if(r.page === "brand") currentPage = "brands";
  var title = TITLES[r.page] ? t(TITLES[r.page]) : TITLES.home[LANG];
  var html = "";
  closeSuit();
  if(r.page === "home") html = homePage();
  else if(r.page === "gallery") html = galleryPage();
  else if(r.page === "brands") html = brandsPage();
  else if(r.page === "visit") html = visitSection(false);
  else if(r.page === "brand"){
    var bp = brandPage(r.slug);
    if(bp){ html = bp.html; title = bp.title; } else html = brandsPage();
  }
  else if(r.page === "item"){
    var p = productById(r.id);
    if(!p){ html = cataloguePage(); }
    else{
      detail = {
        id: p.id,
        colour: (r.c >= 0 && r.c < COLOURS.length) ? r.c : p.def,
        option: (r.o >= 0 && r.o < OPTIONS[p.cat].length) ? r.o : 0,
        qty: (r.q >= 1 && r.q <= 99) ? r.q : 1
      };
      cardColour[p.id] = detail.colour;
      html = itemPage();
      title = t(p.name) + " — RTH Shabqadar";
    }
  }
  else{
    if(r.cat && CATS.some(function(c){ return c.id === r.cat; })) catState.cat = r.cat;
    html = cataloguePage();
  }
  $("main").innerHTML = html;
  $("main").style.paddingTop = currentPage === "home" ? "0" : "76px";
  document.title = title;
  renderNav();
  renderHero();
  bindCatalogue();
  bindItem();
  renderCart();
  if(scroll) window.scrollTo(0, 0);
}
function syncItemHash(){
  history.replaceState(null, "", itemHash(detail.id, detail.colour, detail.option, detail.qty));
}
function bindItem(){
  if(!$("detailSwatches")) return;
  $("orderNowBtn").href = WA + "?text=" + encodeURIComponent(singleMessage());
  $("detailSwatches").addEventListener("click", function(e){
    var b = e.target.closest("[data-colour]"); if(!b) return;
    detail.colour = +b.dataset.colour; syncItemHash(); render(false);
  });
  $("detailOpts").addEventListener("click", function(e){
    var b = e.target.closest("[data-option]"); if(!b) return;
    detail.option = +b.dataset.option; syncItemHash(); render(false);
  });
  $("qtyMinus").addEventListener("click", function(){
    if(detail.qty > 1){ detail.qty--; syncItemHash(); render(false); }
  });
  $("qtyPlus").addEventListener("click", function(){
    if(detail.qty < 99){ detail.qty++; syncItemHash(); render(false); }
  });
  $("addCartBtn").addEventListener("click", function(){
    addToCart(detail.id, detail.colour, detail.option, detail.qty);
    openCart();
  });
}

/* ---------- events ---------- */
document.addEventListener("click", function(e){
  var dot = e.target.closest("[data-dot]");
  if(dot){
    var parts = dot.dataset.dot.split(":");
    var pid = parts[0], ci = +parts[1];
    cardColour[pid] = ci;
    var card = dot.closest(".prod");
    if(card){
      var prod = productById(pid);
      var chip = card.querySelector(".colour-chip");
      if(chip) chip.outerHTML = colourChip(ci);
      Array.prototype.forEach.call(card.querySelectorAll("[data-dot]"), function(x){
        x.setAttribute("aria-pressed", x === dot ? "true" : "false");
      });
      var link = card.querySelector(".prod-actions a");
      if(link) link.href = itemHash(pid, ci, 0, 1);
    }
    return;
  }
  var suit = e.target.closest("[data-suit]");
  if(suit){ openSuit(+suit.dataset.suit, suit); return; }
  if(e.target.closest("#lbClose") || e.target === $("lightbox")){ closeSuit(); return; }
  if(e.target.closest("#lbPrev")){ stepSuit(-1); return; }
  if(e.target.closest("#lbNext")){ stepSuit(1); return; }
  var open = e.target.closest("[data-open]");
  if(open){
    var p = productById(open.dataset.open);
    var ci = cardColour[p.id] != null ? cardColour[p.id] : p.def;
    location.href = itemHash(p.id, ci, 0, 1);
    return;
  }
  if(e.target.closest("#cartFab")){ openCart(); return; }
  if(e.target.closest("#cartClose") || e.target === $("backdrop")){ closeCart(); return; }
  var minus = e.target.closest("[data-cart-minus]");
  if(minus){ var i = +minus.dataset.cartMinus;
    if(cart[i].qty > 1) cart[i].qty--; else cart.splice(i,1); renderCart(); return; }
  var plus = e.target.closest("[data-cart-plus]");
  if(plus){ cart[+plus.dataset.cartPlus].qty++; renderCart(); return; }
  var rm = e.target.closest("[data-cart-remove]");
  if(rm){ cart.splice(+rm.dataset.cartRemove, 1); renderCart(); return; }
  if(e.target.closest("#cartClear")){ cart = []; renderCart(); return; }
});
document.addEventListener("keydown", function(e){
  if(lbIndex >= 0){
    if(e.key === "Escape") closeSuit();
    else if(e.key === "ArrowLeft") stepSuit(-1);
    else if(e.key === "ArrowRight") stepSuit(1);
    return;
  }
  if(e.key === "Escape") closeCart();
});
(function(){
  var startX = null;
  var lb = $("lightbox");
  lb.addEventListener("touchstart", function(e){ startX = e.changedTouches[0].clientX; }, {passive:true});
  lb.addEventListener("touchend", function(e){
    if(startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    startX = null;
    if(Math.abs(dx) > 48) stepSuit(dx < 0 ? 1 : -1);
  }, {passive:true});
})();
$("burger").addEventListener("click", function(){
  var open = $("mobileMenu").classList.toggle("open");
  this.setAttribute("aria-expanded", open ? "true" : "false");
});
$("mobileMenu").addEventListener("click", function(e){
  if(e.target.closest("a")){
    this.classList.remove("open");
    $("burger").setAttribute("aria-expanded", "false");
  }
});
$("langBtn").addEventListener("click", function(){
  LANG = LANG === "ur" ? "en" : "ur";
  document.documentElement.lang = LANG;
  document.documentElement.dir = LANG === "ur" ? "rtl" : "ltr";
  render(false);
});

function syncHeader(){
  $("siteHeader").classList.toggle("scrolled", window.scrollY > 8);
}
window.addEventListener("scroll", syncHeader, {passive:true});
syncHeader();
render(false);
})();
