// Unbriefed portfolio: work grid, hover previews, lightbox, scroll-driven manifesto, EN/HR.
const ADS = [
  { id: "cedevita", o: "h", brand: "Cedevita", title: "Skini. Stisni. Protresi.", spec: true,
    en: ["Blender physics: ice shatter + liquid splash", "24 s · 16:9 + 9:16"], hr: ["Blender fizika: led puca, tekućina prska", "24 s · 16:9 + 9:16"] },
  { id: "redbull", o: "v", brand: "Red Bull", title: "Wiiings", spec: true,
    en: ["Ice that becomes wings · 3D + motion graphics", "15 s · 9:16 + 16:9"], hr: ["Led koji postaje krila · 3D + motion grafika", "15 s · 9:16 + 16:9"] },
  { id: "lego", o: "v", brand: "LEGO", title: "Six Bricks", spec: true,
    en: ["915,103,765 builds · a field of 3D bricks", "25 s · 9:16 + 16:9"], hr: ["915.103.765 kombinacija · polje 3D kockica", "25 s · 9:16 + 16:9"] },
  { id: "vinted", o: "h", brand: "Vinted", title: "Too Many", spec: true,
    en: ["3D map of Europe · split-flap board · kinetic type", "32 s · 16:9"], hr: ["3D karta Europe · aerodromska ploča · kinetička tipografija", "32 s · 16:9"] },
  { id: "cc", o: "v", brand: "Coca-Cola", title: "Name It", spec: true,
    en: ["Glass shatter and rewind · product macro shots", "25 s · 9:16"], hr: ["Staklo puca i vraća se · makro kadrovi proizvoda", "25 s · 9:16"] },
  { id: "ps", o: "v", brand: "PlayStation", title: "Four Shapes", spec: true,
    en: ["Four shapes, one meaning each · voice-over", "25 s · 9:16"], hr: ["Četiri oblika, svaki sa značenjem · glas", "25 s · 9:16"] },
  { id: "azura", o: "v", brand: "Azura Rijeka", title: "Od sumraka do zore", spec: true,
    en: ["Club motion poster · the moon becomes a mirror ball", "28 s · 9:16"], hr: ["Motion poster za klub · mjesec postaje disko kugla", "28 s · 9:16"] },
  { id: "wolt", o: "h", brand: "Wolt", title: "Potpis", spec: true,
    en: ["A night city built in Blender · one camera", "30 s · 16:9"], hr: ["Noćni grad izgrađen u Blenderu · jedna kamera", "30 s · 16:9"] },
  { id: "ff", o: "v", brand: "Friendly Fire", title: "Igraj s ekipom", spec: true,
    en: ["3D gaming arena · map of Croatia", "24 s · 9:16"], hr: ["3D gaming arena · karta Hrvatske", "24 s · 9:16"] },
  { id: "zatvoreno", o: "v", brand: "Puntamedia", title: "Zatvoreno", spec: false,
    en: ["Coded 3D terrace · Croatian voice-over", "24 s · 9:16"], hr: ["3D terasa u kodu · hrvatski glas", "24 s · 9:16"] },
  { id: "wave", o: "h", brand: "Puntamedia", title: "The Wave", spec: false,
    en: ["Brand film · Blender + real-time 3D", "30 s · 16:9"], hr: ["Brend film · Blender + 3D u stvarnom vremenu", "30 s · 16:9"] },
];

const T = {
  en: {
    nav_work: "Work", nav_process: "Process", nav_pricing: "Pricing", nav_contact: "Get a quote",
    hero_kicker: "3D & motion ads · Blender · 9:16 + 16:9", hero_h1a: "3D ads that look like a film shoot.", hero_h1b: "Without the shoot.",
    hero_cta1: "See the work", hero_cta2: "Watch the reel with sound",
    m1: "No brief.", m2: "No client.", m3: "No film crew.", m4: "Every ad here was made without anyone asking. <b>Imagine one with a brief.</b>",
    work_kicker: "Selected work", work_h2: "Eleven ads. No two built the same way.",
    work_lede: "Hover to preview, click to watch with sound. Brand ads are unofficial spec work: made independently to show what's possible, not commissioned by the brands.",
    why1_h: "Real physics", why1_p: "Ice that shatters, liquid that splashes, bricks that fall. Simulated in Blender, not faked with stock footage.",
    why2_h: "One camera, one world", why2_p: "The camera flies through your product's world. No slideshow cuts, no templates.",
    why3_h: "Built for the feed", why3_p: "A real 9:16 and 16:9, a hook in the first second, mastered sound. Ready for Reels, TikTok and paid social.",
    proc_kicker: "How it works", proc_h2: "From idea to ad in two weeks.",
    s1_h: "15-minute call", s1_p: "Your product, your audience, where the ad will run.",
    s2_h: "Storyboard in 3 days", s2_p: "One idea built from your brand, with real frames. You approve before any 3D starts.",
    s3_h: "Build", s3_p: "3D, physics, motion graphics, voice-over and sound design.",
    s4_h: "Delivery in 7–14 days", s4_p: "9:16 and 16:9 files, ready to post or run as ads.",
    price_kicker: "Packages", price_h2: "Clear prices. No film-crew budget.", from: "from", popular: "Most popular",
    p1a: "15 s vertical ad (9:16)", p1b: "Motion graphics + kinetic type", p1c: "Music and sound design", p1d: "1 revision round · 7 days",
    p2a: "20–30 s 3D ad", p2b: "Blender hero shot + camera moves", p2c: "9:16 + 16:9 · voice-over (HR or EN)", p2d: "2 revision rounds · 10–14 days",
    p3a: "30 s hero film + 15 s and 6 s cut-downs", p3b: "Your product in 3D, with physics", p3c: "Croatian + English versions", p3d: "Storyboard step · 3 revision rounds",
    price_fine: "Monthly content (2 short ads a month) from 450 €/month. Agencies: white-label on request. International projects are quoted per brief. 50% upfront, 50% on delivery.",
    c_h2: "Your brand, next.", c_lede: "Tell me about your product. You'll get a one-frame idea sketch for free, with no strings attached.",
    c_mail: "Email me", c_wa: "WhatsApp", c_ig: "Instagram",
    disclaimer: "Brand ads shown (Cedevita, Red Bull, LEGO, Coca-Cola, Vinted, PlayStation, Wolt, Friendly Fire, Azura) are unofficial spec work, made independently as portfolio pieces. They were not commissioned, approved or endorsed by the brands, and all trademarks belong to their owners. If you own one of these brands and want a piece removed, get in touch and it will be taken down.",
    by: "a Puntamedia studio", badge_spec: "Unofficial spec ad", badge_own: "In-house brand", lb_spec: "Unofficial spec ad, not commissioned or endorsed by {b}.", lb_own: "In-house brand film.",
  },
  hr: {
    nav_work: "Radovi", nav_process: "Proces", nav_pricing: "Cijene", nav_contact: "Zatraži ponudu",
    hero_kicker: "3D i motion reklame · Blender · 9:16 + 16:9", hero_h1a: "3D reklame koje izgledaju kao filmsko snimanje.", hero_h1b: "Bez snimanja.",
    hero_cta1: "Pogledaj radove", hero_cta2: "Pogledaj showreel sa zvukom",
    m1: "Bez briefa.", m2: "Bez klijenta.", m3: "Bez filmske ekipe.", m4: "Svaka reklama ovdje nastala je bez da ju je itko tražio. <b>Zamisli jednu s briefom.</b>",
    work_kicker: "Odabrani radovi", work_h2: "Jedanaest reklama. Nijedna napravljena na isti način.",
    work_lede: "Prijeđi mišem za pregled, klikni za gledanje sa zvukom. Reklame za brendove su neslužbeni spec radovi: napravljeni samostalno da pokažu što je moguće, ne po narudžbi brendova.",
    why1_h: "Prava fizika", why1_p: "Led koji puca, tekućina koja prska, kockice koje padaju. Simulirano u Blenderu, ne glumljeno stock snimkama.",
    why2_h: "Jedna kamera, jedan svijet", why2_p: "Kamera leti kroz svijet tvog proizvoda. Bez rezova kao u slideshowu, bez predložaka.",
    why3_h: "Napravljeno za feed", why3_p: "Pravi 9:16 i 16:9, udica u prvoj sekundi, masteriran zvuk. Spremno za Reels, TikTok i plaćene oglase.",
    proc_kicker: "Kako radimo", proc_h2: "Od ideje do reklame u dva tjedna.",
    s1_h: "Poziv od 15 minuta", s1_p: "Tvoj proizvod, tvoja publika, gdje će se reklama vrtjeti.",
    s2_h: "Storyboard za 3 dana", s2_p: "Jedna ideja iz tvog brenda, s pravim kadrovima. Odobravaš prije nego krene 3D.",
    s3_h: "Izrada", s3_p: "3D, fizika, motion grafika, glas i dizajn zvuka.",
    s4_h: "Isporuka za 7–14 dana", s4_p: "Datoteke 9:16 i 16:9, spremne za objavu ili oglase.",
    price_kicker: "Paketi", price_h2: "Jasne cijene. Bez budžeta za filmsku ekipu.", from: "od", popular: "Najtraženije",
    p1a: "15 s vertikalna reklama (9:16)", p1b: "Motion grafika + kinetička tipografija", p1c: "Glazba i dizajn zvuka", p1d: "1 krug izmjena · 7 dana",
    p2a: "3D reklama od 20–30 s", p2b: "Blender hero kadar + pokreti kamere", p2c: "9:16 + 16:9 · glas (HR ili EN)", p2d: "2 kruga izmjena · 10–14 dana",
    p3a: "Hero film od 30 s + verzije od 15 s i 6 s", p3b: "Tvoj proizvod u 3D-u, s fizikom", p3c: "Hrvatska + engleska verzija", p3d: "Storyboard korak · 3 kruga izmjena",
    price_fine: "Mjesečni sadržaj (2 kratke reklame mjesečno) od 450 €/mj. Agencije: white-label na upit. Međunarodni projekti po dogovoru. 50% unaprijed, 50% pri isporuci.",
    c_h2: "Tvoj brend je sljedeći.", c_lede: "Reci mi nešto o svom proizvodu. Dobit ćeš besplatnu skicu ideje u jednom kadru, bez obveze.",
    c_mail: "Pošalji email", c_wa: "WhatsApp", c_ig: "Instagram",
    disclaimer: "Prikazane reklame za brendove (Cedevita, Red Bull, LEGO, Coca-Cola, Vinted, PlayStation, Wolt, Friendly Fire, Azura) neslužbeni su spec radovi, napravljeni samostalno za portfolio. Brendovi ih nisu naručili, odobrili niti podržali, a svi zaštitni znakovi pripadaju njihovim vlasnicima. Ako ste vlasnik nekog od ovih brendova i želite da se rad ukloni, javite se i bit će uklonjen.",
    by: "studio Puntamedije", badge_spec: "Neslužbeni spec rad", badge_own: "Vlastiti brend", lb_spec: "Neslužbeni spec rad, nije naručen niti odobren od strane brenda {b}.", lb_own: "Vlastiti brend film.",
  },
};

let lang = localStorage.getItem("ub-lang") || ((navigator.language || "").toLowerCase().startsWith("hr") ? "hr" : "en");
const t = (k) => T[lang][k] ?? T.en[k];

// ---------- grid
const grid = document.getElementById("grid");
function renderGrid() {
  grid.innerHTML = "";
  for (const a of ADS) {
    const el = document.createElement("article");
    el.className = `card ${a.o}`;
    el.tabIndex = 0;
    el.setAttribute("role", "button");
    el.setAttribute("aria-label", `${a.brand}: ${a.title}. ${a.spec ? t("badge_spec") : t("badge_own")}. Play`);
    el.innerHTML = `
      <div class="media">
        <img src="media/posters/${a.id}.jpg" alt="" loading="lazy">
        <video muted loop playsinline preload="none" data-src="media/ads/${a.id}.mp4"></video>
        <span class="badge ${a.spec ? "" : "own"}">${a.spec ? t("badge_spec") : t("badge_own")}</span>
      </div>
      <div class="info">
        <p class="brand">${a.brand}</p>
        <h3>${a.title}</h3>
        <p class="meta">${a[lang][0]}<br>${a[lang][1]}</p>
      </div>
      <span class="play" aria-hidden="true"></span>`;
    const v = el.querySelector("video");
    const start = () => {
      if (!v.src) v.src = v.dataset.src;
      v.play().then(() => el.classList.add("playing")).catch(() => {});
    };
    const stop = () => { v.pause(); el.classList.remove("playing"); };
    if (matchMedia("(hover: hover)").matches) {
      el.addEventListener("mouseenter", start);
      el.addEventListener("mouseleave", stop);
    }
    el.addEventListener("click", () => openLB(a));
    el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLB(a); } });
    grid.appendChild(el);
    io.observe(el);
  }
}

// ---------- reveal on scroll
const io = new IntersectionObserver((es) => {
  for (const e of es) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}, { rootMargin: "0px 0px -10% 0px" });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// ---------- lightbox
const lb = document.getElementById("lightbox");
const lbV = document.getElementById("lbVideo");
const lbMeta = document.getElementById("lbMeta");
let lastFocus = null;
function openLB(a) {
  lastFocus = document.activeElement;
  document.querySelectorAll(".card video").forEach((v) => v.pause());
  const reel = a === "reel";
  const portrait = matchMedia("(max-aspect-ratio: 4/5)").matches;
  lbV.src = reel ? (portrait ? "media/showreel_9x16.mp4" : "media/showreel_16x9.mp4") : `media/ads/${a.id}.mp4`;
  lbV.poster = reel ? "" : `media/posters/${a.id}.jpg`;
  lbMeta.innerHTML = reel
    ? `<b>unbriefed · showreel</b>${t("lb_spec").replace(" {b}", "").replace("{b}", "")}`
    : `<b>${a.brand} · ${a.title}</b>${a.spec ? t("lb_spec").replace("{b}", a.brand) : t("lb_own")}`;
  lb.hidden = false;
  document.body.style.overflow = "hidden";
  lbV.muted = false;
  lbV.play().catch(() => {});
  lb.querySelector(".close").focus();
}
function closeLB() {
  lbV.pause();
  lbV.removeAttribute("src");
  lbV.load();
  lb.hidden = true;
  document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus();
}
lb.querySelector(".close").addEventListener("click", closeLB);
lb.addEventListener("click", (e) => { if (e.target === lb) closeLB(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !lb.hidden) closeLB(); });
document.querySelector('[data-play="reel"]').addEventListener("click", () => openLB("reel"));

// ---------- manifesto: strike each line as you scroll through the pinned section
const man = document.querySelector(".manifesto");
const items = [...man.querySelectorAll(".nolist li")];
const then = man.querySelector(".then");
function onScroll() {
  document.querySelector(".nav").classList.toggle("solid", scrollY > 40);
  const r = man.getBoundingClientRect();
  const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
  items.forEach((li, i) => {
    li.classList.toggle("on", p > 0.04 + i * 0.22);
    li.classList.toggle("struck", p > 0.14 + i * 0.22);
  });
  then.classList.toggle("on", p > 0.74);
}
addEventListener("scroll", onScroll, { passive: true });

// ---------- language
function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.innerHTML = t(el.dataset.i18n); });
  document.querySelectorAll(".lang [data-l]").forEach((s) => s.classList.toggle("on", s.dataset.l === lang));
  renderGrid();
}
document.querySelector(".lang").addEventListener("click", () => {
  lang = lang === "en" ? "hr" : "en";
  localStorage.setItem("ub-lang", lang);
  applyLang();
});

applyLang();
onScroll();
