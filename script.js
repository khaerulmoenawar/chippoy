/* ==========================================================================
   November the 2nd — Collector's Edition Interactive Engine
   Zero-dependency ES6 · 60fps Canvas · Physics Deck · Gift Vault · Archive
   ========================================================================== */
"use strict";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
const REDUCE = matchMedia("(prefers-reduced-motion: reduce)").matches;
const LOW_POWER =
  REDUCE ||
  !!(navigator.connection && navigator.connection.saveData) ||
  (Number.isFinite(navigator.hardwareConcurrency) && navigator.hardwareConcurrency <= 4) ||
  (Number.isFinite(navigator.deviceMemory) && navigator.deviceMemory <= 4);

if (LOW_POWER) document.documentElement.classList.add("perf-lite");

const rand = (a, b) => a + Math.random() * (b - a);
const safe = (fn) => {
  try {
    fn();
  } catch (e) {
    if (window.console) console.warn(fn.name || "init", e);
  }
};

/* ---------- history layer stack (back button closes overlays cleanly) ---------- */
const layers = [];
function pushLayer(closeFn) {
  layers.push(closeFn);
  try {
    history.pushState({ layer: layers.length }, "");
  } catch (e) {
    closeFn.noHistory = true;
  }
}
function requestClose() {
  const fn = layers[layers.length - 1];
  if (!fn) return;
  if (fn.noHistory) {
    layers.pop();
    fn();
  } else {
    history.back();
  }
}
addEventListener("popstate", () => {
  const keep = (history.state && history.state.layer) || 0;
  while (layers.length > keep) {
    const fn = layers.pop();
    if (fn) fn();
  }
});

/* ---------- subtle optional Web Audio harp chime ---------- */
let audioCtx = null;
function playSoftChime(notes = [523.25, 659.25, 783.99, 1046.5], gainPeak = 0.036) {
  if (REDUCE) return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
    const now = audioCtx.currentTime;
    notes.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.06);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.06);
      gain.gain.exponentialRampToValueAtTime(gainPeak, now + idx * 0.06 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.06 + 0.82);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + idx * 0.06);
      osc.stop(now + idx * 0.06 + 0.88);
    });
  } catch (e) {}
}

/* ---------- 9 personal story chapters (verbatim) ---------- */
const memoryDetails = {
  "first-date": {
    chapter: "Chapter 01",
    date: "November 2, 2023",
    place: "GBK Urban Forest",
    title: "The Beginning of Our Love Story",
    content: `
      <p>November 2, 2023 will forever be the day our beautiful love story began. I remember the mix of nervous excitement and anticipation as I prepared to meet you, little knowing this evening would become the foundation of our forever.</p>
      <p>That magical afternoon at GBK Urban Forest witnessed the start of something extraordinary. As the golden hour embraced us, we found ourselves opening our hearts beneath the canopy of trees. The way your smile caught the fading sunlight, the gentle rhythm of our conversation, and the unspoken understanding that grew between us - every moment felt like destiny unfolding.</p>
      <p>Walking together as dusk settled around us, I realized I had found not just someone special, but my person. The connection we discovered that evening felt like coming home to a place I never knew existed, yet had been searching for my entire life.</p>
    `,
  },
  "my-birthday": {
    chapter: "Chapter 02",
    date: "December 5, 2023",
    place: "Jakarta Aquarium",
    title: "My Birthday Celebration at the Aquarium",
    content: `
      <p>December 5, 2023 (the day is December 7th honestly) became our own personal festival of joy as we celebrated my birthday in the most magical way possible. The aquarium transformed into our underwater wonderland, where colorful fish danced around us like living confetti celebrating your special day.</p>
      <p>I'll never forget the priceless moment you gifted me that analog camera - and how we managed to ruin the film roll in the most hilariously typical us fashion that very same day! That became our most extravagantly wonderful date, filled with laughter that echoed through the ocean tunnels.</p>
      <p>Our first and only motorcycle adventure through Jakarta's chaotic streets, though utterly exhausting, became our romantic comedy - two souls navigating the city's heartbeat while finding our rhythm together. That day taught me that the most precious gifts are the memories we create, not the things we possess.</p>
    `,
  },
  "our-cafe-spot": {
    chapter: "Chapter 03",
    date: "February 7, 2024",
    place: "Jiwan Cafe, Bogor",
    title: "Our First Cafe Sanctuary in Bogor",
    content: `
      <p>February 7, 2024 marked our discovery of what would become our sacred space - Jiwan Cafe. That first visit felt like uncovering a hidden gem where time slowed down just for us, where every corner seemed designed for whispered secrets and shared dreams.</p>
      <p>I remember the warmth of our hands clasped across the table, the way the afternoon light painted your features, and how our conversations flowed as smoothly as the drink we enjoyed. In that cozy sanctuary, we built another layer of our story.</p>
      <p>That cafe became more than just a place - it transformed into the backdrop of our growing love, witness to our laughter, our dreams, and the quiet comfort of simply being together. Every visit since has felt like adding another beautiful chapter to our ongoing romance.</p>
    `,
  },
  "your-birthday": {
    chapter: "Chapter 04",
    date: "July 28, 2024",
    place: "Bogor Botanical Gardens",
    title: "Your First Birthday Celebration as My Love",
    content: `
      <p>July 28, 2024 (well, 29 July to be precise) became a testament to love's creativity when resources were scarce but affection overflowed. Your first birthday celebration during our relationship challenged me to find magic in simplicity, and what emerged was more beautiful than any store-bought gift.</p>
      <p>The cake that my mother and sister baked with such heartfelt effort - though not quite bakery-perfect - represented something purer: the welcoming of you into our family fold. Their slightly lopsided creation became a symbol of how many hearts you had touched.</p>
      <p>Our adventure at Bogor Botanical Gardens, punctuated by sudden rain showers that we had to wait out until the rain stopped, became our liquid sunshine memory. Getting drenched together felt like nature's blessing on our journey, washing us clean for the beautiful year ahead.</p>
    `,
  },
  "our-graduation": {
    chapter: "Chapter 05",
    date: "September 19, 2024",
    place: "Two Families United",
    title: "Our Graduation Day & Family Encounters",
    content: `
      <p>September 19, 2024 marked not just our academic achievement but the beautiful merging of our worlds. As we stood there in our graduation gowns, we were celebrating more than degrees - we were honoring the journey we had navigated together.</p>
      <p>The profound moment you met my families, and I first met your mother, felt like the official weaving of our lives together. These weren't just first meetings; they were the beginning of family bonds that would strengthen and grow alongside our love.</p>
      <p>That day symbolized how far we had come - not just as individuals pursuing dreams, but as partners building a future. Our families' proud smiles reflected the joy we had found in each other, making the achievement doubly sweet.</p>
    `,
  },
  "one-year": {
    chapter: "Chapter 06",
    date: "November 2, 2024",
    place: "366 Days",
    title: "One Year Anniversary - Surviving and Thriving",
    content: `
      <p>November 2, 2024 marked our first anniversary - a milestone that proved our love could withstand any storm. Looking back on those 366 days, I marveled at how we navigated emotional rollercoasters, survived near-breakups, and emerged stronger than ever.</p>
      <p>Our journey through that first year was like a dramatic novel filled with intense emotions, passionate reconciliations, and hard-won understanding. The challenges we faced didn't break us; they forged our bond in fire, teaching us the depth of our commitment to each other.</p>
      <p>Amidst all the emotional turbulence, we somehow managed to achieve our academic goals together, proving that our love could be both our greatest challenge and our strongest motivation. That first anniversary wasn't just about celebrating time - it was about honoring the resilience we built and the love that refused to give up, even when things got tough.</p>
    `,
  },
  "second-year": {
    chapter: "Chapter 07",
    date: "Throughout 2025",
    place: "Across Distance",
    title: "Growing Through Distance - Our Separate Battles",
    content: `
      <p>Our second year unfolded differently than our passionate first - it became a season of quiet support and individual growth. While I navigated the turbulent waters of career searching, you embarked on your own challenging quest for scholarship opportunities abroad.</p>
      <p>The distance between us grew not just emotionally but physically, with fewer meetings and simpler conversations. Yet, in that space, we discovered a new depth to our love - one that didn't need constant drama or grand gestures to survive. Our support became subtler but no less profound: late-night video calls of encouragement, understanding when plans changed, and celebrating small victories together or even us doing our own things but still spend it together.</p>
      <p>I'll always cherish our first movie date during this period - a simple evening that felt like an oasis in our busy lives. Sitting there in the dark theater, your hand in mine, we forgot about resumes and applications and just existed together. The shared laughter during the comedy scenes and the comfortable silence during the dramatic moments reminded me that despite our separate struggles, we were still very much together in what mattered most.</p>
      <p>This chapter taught us that love isn't always about being in the same place physically or even emotionally every moment. Sometimes, it's about trusting that the other person is fighting their own battles while still holding space for you in their heart. Our separate journeys didn't pull us apart; they showed us that our bond could withstand the pressure of real-world challenges.</p>
      <p>Through job rejections and scholarship applications, through quiet weeks and brief meetings, we learned to love each other not just in the grand romantic moments, but in the mundane, difficult spaces of adult life. And somehow, that felt even more meaningful than all the dramatic declarations of our first year.</p>
    `,
  },
  today: {
    chapter: "Chapter 08",
    date: "November 2, 2025",
    place: "731 Days",
    title: "Two Years of Growing Together",
    content: `
      <p>Today, as we celebrate two years together, my heart overflows with gratitude for every sunrise we've witnessed as partners. These 731 days have been a beautiful tapestry woven with threads of growth, understanding, and ever-deepening love.</p>
      <p>This second year has brought a different rhythm to our relationship - fewer dramatic storms, but new opportunities for growth. Though we've spent less physical time together than in our passionate first year, this has become our unexpected blessing.</p>
      <p>The distance has taught us that love isn't measured by constant proximity, but by the unwavering connection that survives separation. It has proven that our bond can evolve, adapt, and strengthen through changing circumstances.</p>
      <p>We've learned that love matures not by eliminating challenges, but by facing them with wisdom earned from our history together. The improvements we continue to make aren't repairs to something broken, but enhancements to something already beautiful.</p>
      <p>As I look toward our future, I see not perfection, but promise - the beautiful, ongoing journey of two souls choosing each other day after day, growing together while allowing space for individual blossoming. Here's to the love that has learned, adapted, and flourished - and to all the beautiful evolution still to come.</p>
    `,
  },
  "third-year": {
    chapter: "Chapter 09",
    date: "November 2, 2026",
    place: "1,096 Days",
    title: "Three Years of Us",
    content: `
      <p>Three years ago, on a golden afternoon at GBK, a simple hello became everything. 1,096 days later, I still choose that afternoon, and I still choose you.</p>
      <p>Through celebrations and rainy days, through distance and every season in between, we kept finding our way back to each other. Here's to the years behind us, and to every year still waiting for us.</p>
    `,
  },
};

/* ---------- keepsake jar curated cards (rooted in their real moments) ---------- */
const defaultJarNotes = [
  {
    id: "j1",
    tag: "Memory",
    title: "Sunset Beneath GBK Trees",
    body: "The quiet magic of that golden afternoon on November 2nd — when your laughter became my new favorite song and my heart finally recognized its home.",
  },
  {
    id: "j2",
    tag: "Memory",
    title: "The Ruined Film Roll",
    body: "Our hilarious aquarium adventure where we gifted an analog camera and somehow ruined the roll the very same day — turning a mistake into one of our sweetest stories.",
  },
  {
    id: "j3",
    tag: "Memory",
    title: "Across Jakarta on Two Wheels",
    body: "Navigating Jakarta's chaotic streets together on our first motorcycle ride — utterly exhausting, completely unforgettable, and pure romantic comedy.",
  },
  {
    id: "j4",
    tag: "Sanctuary",
    title: "Quiet Hours at Jiwan Cafe",
    body: "Hands clasped across the table in Bogor while afternoon light painted your smile and time slowed down just enough for our dreams to breathe.",
  },
  {
    id: "j5",
    tag: "Memory",
    title: "Liquid Sunshine in Bogor",
    body: "Waiting out sudden rain showers together at Bogor Botanical Gardens, sharing a heartfelt homemade cake baked with family love.",
  },
  {
    id: "j6",
    tag: "Milestone",
    title: "Graduation Gowns & Two Families",
    body: "Standing proud on September 19th as our worlds and families met for the first time — celebrating how far we had climbed side by side.",
  },
  {
    id: "j7",
    tag: "Strength",
    title: "Late-Night Video Calls",
    body: "Proof that distance never shrinks real love: cheering each other through job hunts and scholarship dreams, even simply doing our own things together.",
  },
  {
    id: "j8",
    tag: "Memory",
    title: "Holding Hands in the Dark Theater",
    body: "Our first movie date — a quiet oasis where resumes and applications faded away and it was just laughter, comfort, and your hand in mine.",
  },
  {
    id: "j9",
    tag: "Reason",
    title: "How Your Eyes Light Up",
    body: "Even after all these seasons, the way your eyes still brighten the moment you see me reminds me every day how lucky I am to be yours.",
  },
  {
    id: "j10",
    tag: "Gratitude",
    title: "My Safe Harbor",
    body: "Thank you for loving who I am while believing in who I am becoming, and for standing steady beside me whenever the skies turned uncertain.",
  },
  {
    id: "j11",
    tag: "Promise",
    title: "Roots and Wings",
    body: "May our love always have roots deep enough to weather any storm, and wings wide enough to help both of us chase our biggest dreams.",
  },
  {
    id: "j12",
    tag: "Wish",
    title: "Every November Yet to Come",
    body: "Here is to never stopping discovering new sides of each other — and to turning every ordinary afternoon into a keepsake worth remembering.",
  },
];

/* ---------- curated gallery catalog (30 photos + 6 intact videos) ---------- */
const thumb = (src) => "thumbs/" + src;
const view = (src) => "view/" + src;
const vsrc = (src) => "vsmall/" + src;
const posterOf = (src) => thumb(src.replace(/\.webm$/i, ".jpg"));

function setSrc(el, src, fallback) {
  let tried = false;
  el.addEventListener("error", () => {
    if (!tried && src !== fallback) {
      tried = true;
      el.src = fallback;
    }
  });
  el.src = src;
}

const albumMeta = [
  { key: "all-memories", short: "All 36", title: "All Our Memories", kicker: "Complete Collection · 36 Memories" },
  { key: "galleryTrigger", short: "Sweetest", title: "Sweetest Moments", kicker: "Album 01 · 6 Photos" },
  { key: "galleryTrigger2", short: "Mirrors", title: "Mirror Reflections", kicker: "Album 02 · 6 Photos" },
  { key: "galleryTrigger3", short: "Together", title: "Close Together", kicker: "Album 03 · 6 Photos" },
  { key: "galleryTrigger4", short: "Photobooth", title: "Photobooth Strips", kicker: "Album 04 · 6 Photos" },
  { key: "galleryTrigger5", short: "Films", title: "Moving Memories", kicker: "Album 05 · 6 Videos" },
  { key: "galleryTrigger6", short: "Laughs", title: "Pure Joy & Laughs", kicker: "Album 06 · 6 Photos" },
];

const galleryAssets = {
  galleryTrigger: [
    { type: "image", src: "kw1.avif", album: "Sweetest Moments" },
    { type: "image", src: "kw2.avif", album: "Sweetest Moments" },
    { type: "image", src: "kw3.avif", album: "Sweetest Moments" },
    { type: "image", src: "kw4.avif", album: "Sweetest Moments" },
    { type: "image", src: "kw5.avif", album: "Sweetest Moments" },
    { type: "image", src: "kw6.avif", album: "Sweetest Moments" },
  ],
  galleryTrigger2: [
    { type: "image", src: "mr1.avif", album: "Mirror Reflections" },
    { type: "image", src: "mr2.avif", album: "Mirror Reflections" },
    { type: "image", src: "mr3.avif", album: "Mirror Reflections" },
    { type: "image", src: "mr4.avif", album: "Mirror Reflections" },
    { type: "image", src: "mr5.avif", album: "Mirror Reflections" },
    { type: "image", src: "mr6.avif", album: "Mirror Reflections" },
  ],
  galleryTrigger3: [
    { type: "image", src: "lv1.avif", album: "Close Together" },
    { type: "image", src: "lv2.avif", album: "Close Together" },
    { type: "image", src: "lv3.avif", album: "Close Together" },
    { type: "image", src: "lv4.avif", album: "Close Together" },
    { type: "image", src: "lv5.avif", album: "Close Together" },
    { type: "image", src: "lv6.avif", album: "Close Together" },
  ],
  galleryTrigger4: [
    { type: "image", src: "pb1.avif", album: "Photobooth Strips" },
    { type: "image", src: "pb2.avif", album: "Photobooth Strips" },
    { type: "image", src: "pb3.avif", album: "Photobooth Strips" },
    { type: "image", src: "pb4.avif", album: "Photobooth Strips" },
    { type: "image", src: "pb5.avif", album: "Photobooth Strips" },
    { type: "image", src: "pb6.avif", album: "Photobooth Strips" },
  ],
  galleryTrigger5: [
    { type: "video", src: "vid1.webm", album: "Moving Memories" },
    { type: "video", src: "vid2.webm", album: "Moving Memories" },
    { type: "video", src: "vid3.webm", album: "Moving Memories" },
    { type: "video", src: "vid4.webm", album: "Moving Memories" },
    { type: "video", src: "vid5.webm", album: "Moving Memories" },
    { type: "video", src: "vid6.webm", album: "Moving Memories" },
  ],
  galleryTrigger6: [
    { type: "image", src: "fn1.avif", album: "Pure Joy & Laughs" },
    { type: "image", src: "fn2.avif", album: "Pure Joy & Laughs" },
    { type: "image", src: "fn3.avif", album: "Pure Joy & Laughs" },
    { type: "image", src: "fn4.avif", album: "Pure Joy & Laughs" },
    { type: "image", src: "fn5.avif", album: "Pure Joy & Laughs" },
    { type: "image", src: "fn6.avif", album: "Pure Joy & Laughs" },
  ],
  "all-memories": [],
};

(function buildAllMemories() {
  const all = [];
  Object.keys(galleryAssets)
    .filter((k) => k !== "all-memories")
    .forEach((k) => all.push(...galleryAssets[k]));
  galleryAssets["all-memories"] = all;
})();

/* ---------- persistent favorites store for gallery items ---------- */
const mediaFavs = new Set();
try {
  const raw = JSON.parse(localStorage.getItem("anniversaryMediaFavs") || "[]");
  if (Array.isArray(raw)) raw.forEach((s) => mediaFavs.add(s));
} catch (e) {}

const favListeners = new Set();
function saveMediaFavs() {
  try {
    localStorage.setItem("anniversaryMediaFavs", JSON.stringify([...mediaFavs]));
  } catch (e) {}
  const lbl = $("#favCountLabel");
  if (lbl) lbl.textContent = `Favorites (${mediaFavs.size})`;
  favListeners.forEach((fn) => fn());
}

function toggleMediaFav(src) {
  if (mediaFavs.has(src)) mediaFavs.delete(src);
  else mediaFavs.add(src);
  saveMediaFavs();
  return mediaFavs.has(src);
}

/* ---------- 60fps HiDPI golden-hour bokeh & silk petals canvas ---------- */
function initPetalCanvas() {
  const canvas = $("#petalCanvas");
  if (!canvas || REDUCE || LOW_POWER) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let w = 0,
    h = 0,
    dpr = 1,
    raf = 0;
  let pointerX = -9999,
    pointerY = -9999;

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = innerWidth;
    h = innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  addEventListener("resize", resize, { passive: true });

  if (FINE) {
    addEventListener(
      "mousemove",
      (e) => {
        pointerX = e.clientX;
        pointerY = e.clientY;
      },
      { passive: true }
    );
  }

  const count = FINE ? 26 : 12;
  const items = Array.from({ length: count }, (_, i) => ({
    kind: i % 3 === 0 ? "bokeh" : "petal",
    x: rand(0, w),
    y: rand(0, h),
    r: i % 3 === 0 ? rand(6, 20) : rand(4, 9),
    vx: rand(-0.18, 0.24),
    vy: rand(-0.35, -0.12),
    rot: rand(0, Math.PI * 2),
    vrot: rand(-0.012, 0.012),
    phase: rand(0, Math.PI * 2),
    op: i % 3 === 0 ? rand(0.06, 0.16) : rand(0.14, 0.34),
    gold: i % 2 === 0,
  }));

  let last = performance.now();
  const draw = (now) => {
    if (document.hidden) {
      raf = 0;
      return;
    }
    const dt = Math.min(32, now - last) / 16.67;
    last = now;
    ctx.clearRect(0, 0, w, h);

    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    const roseRGB = dark ? "235, 118, 144" : "212, 70, 103";
    const goldRGB = dark ? "218, 178, 127" : "196, 149, 82";

    for (let i = 0; i < items.length; i++) {
      const p = items[i];
      p.phase += 0.012 * dt;
      p.x += (p.vx + Math.sin(p.phase) * 0.22) * dt;
      p.y += p.vy * dt;
      p.rot += p.vrot * dt;

      // Subtle breeze away from pointer
      const dx = p.x - pointerX;
      const dy = p.y - pointerY;
      const d2 = dx * dx + dy * dy;
      if (d2 < 14000 && d2 > 1) {
        const d = Math.sqrt(d2);
        p.x += (dx / d) * 0.7 * dt;
        p.y += (dy / d) * 0.7 * dt;
      }

      if (p.y < -30) {
        p.y = h + 26;
        p.x = rand(0, w);
      }
      if (p.x < -30) p.x = w + 24;
      if (p.x > w + 30) p.x = -24;

      const rgb = p.gold ? goldRGB : roseRGB;
      if (p.kind === "bokeh") {
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        g.addColorStop(0, `rgba(${rgb}, ${p.op})`);
        g.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = `rgba(${rgb}, ${p.op})`;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r, p.r * 0.52, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
    raf = requestAnimationFrame(draw);
  };

  const start = () => {
    if (!raf && !document.hidden) {
      last = performance.now();
      raf = requestAnimationFrame(draw);
    }
  };
  document.addEventListener("visibilitychange", () => {
    document.documentElement.classList.toggle("paused", document.hidden);
    if (!document.hidden) start();
  });
  start();
}

/* ---------- cinematic italic-preserving intro ---------- */
function initIntro() {
  const root = document.documentElement;
  const h1 = $("header h1");
  if (!h1 || REDUCE) {
    root.classList.remove("intro-pre");
    return;
  }

  const fullText = h1.textContent.replace(/\s+/g, " ").trim();
  const originalNodes = [...h1.childNodes];
  h1.textContent = "";

  const sr = document.createElement("span");
  sr.className = "sr";
  sr.textContent = fullText;
  h1.appendChild(sr);

  const chars = [];
  const wrapText = (str, parent) => {
    str.split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) {
        parent.appendChild(document.createTextNode(" "));
        return;
      }
      const wd = document.createElement("span");
      wd.className = "wd";
      wd.setAttribute("aria-hidden", "true");
      [...part].forEach((c) => {
        const ch = document.createElement("span");
        ch.className = "ch";
        ch.textContent = c;
        wd.appendChild(ch);
        chars.push(ch);
      });
      parent.appendChild(wd);
    });
  };

  originalNodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      wrapText(node.textContent, h1);
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const clone = document.createElement(node.tagName.toLowerCase());
      clone.setAttribute("aria-hidden", "true");
      wrapText(node.textContent, clone);
      h1.appendChild(clone);
    }
  });

  const E = "cubic-bezier(0.16, 1, 0.3, 1)";
  const kicker = $(".hero-kicker");
  const sub = $(".subtitle");
  const panel = $(".countdown-panel");
  const deckCol = $(".hero-deck-col");

  if (kicker) {
    kicker.animate(
      [
        { opacity: 0, transform: "translateY(14px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 680, delay: 60, easing: E, fill: "backwards" }
    );
  }
  chars.forEach((c, idx) => {
    c.animate(
      [
        { transform: "translateY(108%) rotate(4deg)", opacity: 0 },
        { transform: "none", opacity: 1 },
      ],
      { duration: 820, delay: 140 + idx * 30, easing: E, fill: "backwards" }
    );
  });
  if (sub) {
    sub.animate(
      [
        { opacity: 0, transform: "translateY(14px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 720, delay: 500, easing: E, fill: "backwards" }
    );
  }
  if (panel) {
    panel.animate(
      [
        { opacity: 0, transform: "translateY(20px) scale(0.98)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 820, delay: 620, easing: E, fill: "backwards" }
    );
  }
  if (deckCol) {
    deckCol.animate(
      [
        { opacity: 0, transform: "translateY(26px) scale(0.96)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 920, delay: 700, easing: E, fill: "backwards" }
    );
  }
  root.classList.remove("intro-pre");
}

/* ---------- interactive draggable 3D keepsake Polaroid deck ---------- */
function initPolaroidDeck() {
  const deck = $("#polaroidDeck");
  const prevBtn = $("#deckPrevBtn");
  const nextBtn = $("#deckNextBtn");
  const expandBtn = $("#deckExpandBtn");
  const statusEl = $("#deckStatus");
  if (!deck) return;

  const cards = $$(".polaroid-card", deck);
  if (!cards.length) return;
  let order = cards.map((_, i) => i);

  const deckAssets = cards.map((c) => ({
    type: "image",
    src: c.dataset.src,
    album: c.dataset.album || "Keepsake Prints",
  }));

  const syncPositions = () => {
    order.forEach((cardIdx, pos) => {
      const card = cards[cardIdx];
      card.dataset.pos = String(pos);
      card.style.transform = "";
    });
    if (statusEl) {
      statusEl.textContent = `Drag or tap print \u00b7 ${order[0] + 1} / ${cards.length}`;
    }
  };

  const stepNext = (throwDir = 1) => {
    const topCard = cards[order[0]];
    if (!REDUCE && topCard && topCard.animate) {
      topCard.animate(
        [
          { transform: topCard.style.transform || "rotate(-1.5deg)", opacity: 1 },
          { transform: `translate3d(${throwDir * 150}px, -18px, 0) rotate(${throwDir * 14}deg)`, opacity: 0.2 },
        ],
        { duration: 240, easing: "cubic-bezier(0.4, 0, 1, 1)" }
      );
    }
    order.push(order.shift());
    syncPositions();
  };

  const stepPrev = () => {
    order.unshift(order.pop());
    syncPositions();
  };

  // Drag / flick physics on top card
  let dragging = false;
  let startX = 0,
    startY = 0,
    dx = 0,
    dy = 0,
    activeCard = null;

  deck.addEventListener("pointerdown", (e) => {
    if (e.button && e.button !== 0) return;
    activeCard = cards[order[0]];
    if (!activeCard) return;
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    dx = 0;
    dy = 0;
    activeCard.classList.add("is-dragging");
    try {
      deck.setPointerCapture(e.pointerId);
    } catch (err) {}
  });

  deck.addEventListener("pointermove", (e) => {
    if (!dragging || !activeCard) return;
    dx = e.clientX - startX;
    dy = e.clientY - startY;
    const rot = -1.5 + dx * 0.065;
    activeCard.style.transform = `translate3d(${dx}px, ${dy * 0.3}px, 0) rotate(${rot}deg)`;
  });

  const endDrag = () => {
    if (!dragging || !activeCard) return;
    dragging = false;
    activeCard.classList.remove("is-dragging");
    const absX = Math.abs(dx);
    if (absX > 72) {
      stepNext(dx >= 0 ? 1 : -1);
    } else if (absX < 8 && Math.abs(dy) < 8) {
      // Gentle tap advances deck cleanly
      stepNext(1);
    } else {
      activeCard.style.transform = "";
    }
    activeCard = null;
  };

  deck.addEventListener("pointerup", endDrag);
  deck.addEventListener("pointercancel", endDrag);

  if (nextBtn) nextBtn.addEventListener("click", () => stepNext(1));
  if (prevBtn) prevBtn.addEventListener("click", stepPrev);
  if (expandBtn) {
    expandBtn.addEventListener("click", () => openLightbox(deckAssets, order[0]));
  }

  syncPositions();
}

/* ---------- magnetic buttons on desktop fine pointer ---------- */
function initMagneticButtons() {
  if (!FINE || REDUCE) return;
  $$(".magnetic").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * 0.16;
      const y = (e.clientY - (r.top + r.height / 2)) * 0.16;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });
}

/* ---------- theme toggle with radial View Transition ---------- */
function initThemeToggle() {
  const btn = $("#themeToggle");
  const root = document.documentElement;
  const meta = $('meta[name="theme-color"]');
  if (!btn) return;

  const apply = (t) => {
    const dark = t === "dark";
    root.setAttribute("data-theme", dark ? "dark" : "pink");
    const u = btn.querySelector("use");
    if (u) u.setAttribute("href", dark ? "#i-sun" : "#i-moon");
    if (meta) meta.content = dark ? "#151110" : "#fbf7f2";
    btn.setAttribute("aria-label", dark ? "Switch to golden hour light theme" : "Switch to candlelit dark theme");
  };

  let saved = "pink";
  try {
    saved = localStorage.getItem("anniversaryTheme") || "pink";
  } catch (e) {}
  apply(saved === "dark" ? "dark" : "pink");

  btn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "pink" : "dark";
    const flip = () => {
      apply(next);
      try {
        localStorage.setItem("anniversaryTheme", next);
      } catch (e) {}
    };
    if (!document.startViewTransition || REDUCE) return flip();
    const r = btn.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const rad = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.classList.add("theme-vt");
    const vt = document.startViewTransition(flip);
    vt.ready
      .then(() =>
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${rad}px at ${x}px ${y}px)`] },
          { duration: 700, easing: "cubic-bezier(0.16, 1, 0.3, 1)", pseudoElement: "::view-transition-new(root)" }
        )
      )
      .catch(() => {});
    vt.finished.finally(() => root.classList.remove("theme-vt"));
  });
}

/* ---------- race-free mobile navigation drawer ---------- */
function initMobileNav() {
  const btn = $("#menuToggle");
  const drawer = $("#mobileNav");
  if (!btn || !drawer) return;
  const iconUse = btn.querySelector("use");
  let open = false;

  const close = () => {
    if (!open) return;
    open = false;
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    btn.setAttribute("aria-expanded", "false");
    if (iconUse) iconUse.setAttribute("href", "#i-menu");
  };

  const toggle = () => {
    if (open) {
      requestClose();
      return;
    }
    open = true;
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    btn.setAttribute("aria-expanded", "true");
    if (iconUse) iconUse.setAttribute("href", "#i-close");
    pushLayer(close);
  };

  btn.addEventListener("click", toggle);
  drawer.addEventListener("click", (e) => {
    if (e.target === drawer) requestClose();
  });

  $$("a", drawer).forEach((a) => {
    a.addEventListener("click", (e) => {
      const href = a.getAttribute("href");
      const target = href && href.startsWith("#") ? $(href) : null;
      if (target) e.preventDefault();
      const scrollToTarget = () => {
        if (target) {
          target.scrollIntoView({ behavior: REDUCE ? "auto" : "smooth" });
          try {
            history.replaceState(history.state, "", href);
          } catch (err) {}
        }
      };
      if (open) {
        const fn = layers[layers.length - 1];
        if (fn === close && !fn.noHistory) {
          addEventListener("popstate", () => setTimeout(scrollToTarget, 24), { once: true });
          history.back();
        } else {
          close();
          if (fn === close) layers.pop();
          scrollToTarget();
        }
      } else {
        scrollToTarget();
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && open && !$(".popup-modal.active") && !$(".image-lightbox-overlay")) {
      requestClose();
    }
  });
}

/* ---------- precision rose-gold desktop cursor & promise spotlight ---------- */
function initCustomCursor() {
  if (!FINE || REDUCE) return;
  const dot = $(".cursor-dot");
  const halo = $(".cursor-halo");
  const tag = $(".cursor-tag");
  if (!dot || !halo) return;

  let mx = 0,
    my = 0,
    hx = 0,
    hy = 0,
    raf = 0,
    last = 0;

  const loop = (now) => {
    const k = 1 - Math.exp(-Math.min(now - last, 50) / 80);
    last = now;
    hx += (mx - hx) * k;
    hy += (my - hy) * k;
    dot.style.translate = `${mx}px ${my}px`;
    halo.style.translate = `${hx}px ${hy}px`;
    if (tag) tag.style.translate = `${hx}px ${hy}px`;
    raf = Math.abs(mx - hx) > 0.1 || Math.abs(my - hy) > 0.1 ? requestAnimationFrame(loop) : 0;
  };

  document.addEventListener(
    "mousemove",
    (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!raf) {
        last = performance.now();
        if (!document.documentElement.classList.contains("cursor-on")) {
          hx = mx;
          hy = my;
          document.documentElement.classList.add("cursor-on");
        }
        raf = requestAnimationFrame(loop);
      }
    },
    { passive: true }
  );

  document.addEventListener("mousedown", (e) => {
    dot.classList.add("is-down");
    halo.classList.add("is-down");
    if (LOW_POWER) return;
    const ripple = document.createElement("div");
    ripple.className = "click-ripple";
    ripple.style.translate = `${e.clientX}px ${e.clientY}px`;
    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 580);
  });

  document.addEventListener("mouseup", () => {
    dot.classList.remove("is-down");
    halo.classList.remove("is-down");
  });

  const interactiveSel = 'a, button, [role="button"], input, textarea, .gallery-item, .memory-content, .popup-gallery-item, .ex-card, .polaroid-deck';
  let curHover = false;
  let curLabel = "";

  const syncHover = (target) => {
    if (!target || !target.closest) return;
    const inOverlay = !!($(".image-lightbox-overlay") || $(".popup-modal.active"));
    const labeled = !inOverlay && target.closest("[data-cursor]");
    const label = labeled ? labeled.getAttribute("data-cursor") : "";
    const hit = !!target.closest(interactiveSel);

    if (label !== curLabel) {
      curLabel = label;
      if (tag) {
        tag.textContent = label;
        tag.classList.toggle("is-visible", !!label);
      }
    }
    if (hit !== curHover) {
      curHover = hit;
      halo.classList.toggle("is-hover", hit);
      dot.classList.toggle("is-hover", hit);
    }
  };

  document.addEventListener("mouseover", (e) => syncHover(e.target), { passive: true });
  document.addEventListener("click", (e) => setTimeout(() => syncHover(e.target), 10), { passive: true });
  document.addEventListener("mouseleave", () => {
    document.documentElement.classList.remove("cursor-on");
    if (tag) tag.classList.remove("is-visible");
  });
}

function initCardSpotlight() {
  if (!FINE || REDUCE) return;
  $$(".promise").forEach((card) => {
    card.addEventListener(
      "mousemove",
      (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      },
      { passive: true }
    );
  });
}

/* ---------- rose-gold celebratory particles ---------- */
function spawnParticle(text, style, frames, opts) {
  const el = document.createElement("div");
  el.className = "fx-particle";
  el.setAttribute("aria-hidden", "true");
  el.textContent = text;
  Object.assign(el.style, style);
  el.style.opacity = "0";
  document.body.appendChild(el);
  const anim = el.animate(frames, Object.assign({ fill: "forwards" }, opts));
  anim.onfinish = () => el.remove();
}

function getPalette() {
  const cs = getComputedStyle(document.documentElement);
  return [
    cs.getPropertyValue("--rose").trim() || "#d44667",
    cs.getPropertyValue("--gold").trim() || "#c49552",
    "#eb7690",
    "#e6be8a",
    "#f2a7b8",
  ];
}

function heartBurst(x, y, count = 14) {
  if (REDUCE) return;
  const colors = getPalette();
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + rand(-0.25, 0.25);
    const dist = rand(46, 120);
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist - rand(30, 80);
    const isSparkle = i % 3 === 0;
    spawnParticle(
      isSparkle ? "\u2726" : "\u2665",
      { color: colors[i % colors.length], fontSize: `${rand(13, 21).toFixed(0)}px` },
      [
        { transform: `translate(${x}px, ${y}px) scale(0.5)`, opacity: 0 },
        { transform: `translate(${x + dx * 0.45}px, ${y + dy * 0.45}px) scale(1.15)`, opacity: 1, offset: 0.28 },
        { transform: `translate(${x + dx}px, ${y + dy}px) scale(0.45) rotate(${rand(-40, 40)}deg)`, opacity: 0 },
      ],
      { duration: rand(1000, 1550), delay: i * 26, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
    );
  }
}

function heartConfetti(n = 34) {
  if (REDUCE) return;
  const colors = getPalette();
  for (let i = 0; i < n; i++) {
    const x = rand(20, innerWidth - 20);
    const isSpark = i % 4 === 0;
    spawnParticle(
      isSpark ? "\u2726" : "\u2665",
      { color: colors[i % colors.length], fontSize: `${rand(13, 24).toFixed(0)}px` },
      [
        { transform: `translate(${x}px, -24px) rotate(${rand(0, 180)}deg)`, opacity: 0.95 },
        {
          transform: `translate(${x + rand(-90, 90)}px, ${innerHeight + 28}px) rotate(${rand(240, 620)}deg)`,
          opacity: 0,
        },
      ],
      { duration: rand(2400, 4400), delay: i * 70, easing: "cubic-bezier(0.25, 0.46, 0.45, 0.94)" }
    );
  }
}

/* ---------- Gift Vault tab switcher ---------- */
function initGiftVault() {
  const tabs = $$(".vault-tab");
  const panels = {
    vinyl: $("#giftPanelVinyl"),
    lock: $("#giftPanelLock"),
    letter: $("#giftPanelLetter"),
    jar: $("#giftPanelJar"),
  };
  if (!tabs.length) return;

  const activate = (key) => {
    tabs.forEach((t) => {
      const on = t.dataset.vault === key;
      t.classList.toggle("active", on);
      t.setAttribute("aria-selected", String(on));
    });
    Object.entries(panels).forEach(([k, p]) => {
      if (p) p.classList.toggle("active", k === key);
    });
  };

  tabs.forEach((t) => {
    t.addEventListener("click", () => activate(t.dataset.vault));
  });
}

/* ---------- Gift II: Bespoke SVG Engraved Love Lock ---------- */
function initLoveLock() {
  const lock = $("#loveLock");
  const panel = $("#lockMessagePanel");
  const hint = $("#lockHint");
  if (!lock || !panel) return;

  lock.addEventListener("click", () => {
    const open = lock.classList.toggle("unlocked");
    lock.setAttribute("aria-pressed", String(open));
    lock.setAttribute("data-cursor", open ? "Lock" : "Unlock");
    panel.classList.toggle("is-open", open);
    if (hint) {
      hint.textContent = open
        ? "Unlocked — our promise is open"
        : "Tap the lock to unlock our promise";
    }
    if (!open) return;
    playSoftChime([523.25, 659.25, 783.99, 987.77], 0.035);
    if (!REDUCE) {
      const r = lock.getBoundingClientRect();
      heartBurst(r.left + r.width / 2, r.top + r.height / 2, 18);
      if (!LOW_POWER) heartConfetti(26);
    }
  });
}

/* ---------- Gift III: Bulletproof Wax-Sealed Heirloom Love Letter ---------- */
let letterTimers = [];
function clearLetterTimers() {
  letterTimers.forEach((id) => clearTimeout(id));
  letterTimers = [];
}

function triggerLetterCascade() {
  clearLetterTimers();
  const greeting = $("#typewriterGreeting");
  const paragraphs = $$(".letter-content p:not(.typewriter-text)");
  const sig = $(".signature");

  if (REDUCE) {
    if (greeting) greeting.classList.add("typed");
    paragraphs.forEach((p) => p.classList.add("visible"));
    if (sig) sig.classList.add("visible");
    return;
  }

  if (greeting) {
    const startTyping = () => {
      greeting.classList.remove("typing", "typed");
      greeting.style.setProperty("--tw", `${greeting.scrollWidth}px`);
      greeting.style.setProperty("--steps", String([...greeting.textContent.trim()].length || 1));
      void greeting.offsetWidth;
      greeting.classList.add("typing");
      greeting.addEventListener(
        "animationend",
        (e) => {
          if (e.animationName === "typing") greeting.classList.add("typed");
        },
        { once: true }
      );
    };
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(
      startTyping,
      startTyping
    );
  }

  paragraphs.forEach((p, idx) => {
    letterTimers.push(setTimeout(() => p.classList.add("visible"), 340 + idx * 115));
  });
  if (sig) {
    letterTimers.push(setTimeout(() => sig.classList.add("visible"), 340 + paragraphs.length * 115 + 110));
  }
}

function initLoveLetter() {
  const stage = $("#letterStage");
  const envelope = $("#letterEnvelope");
  const sealBtn = $("#waxSealBtn");
  const refoldBtn = $("#letterRefoldBtn");
  if (!stage) return;

  const openLetter = (originEl) => {
    if (stage.classList.contains("is-open")) return;
    if (!REDUCE) {
      const target = originEl || sealBtn || envelope;
      if (target) {
        const r = target.getBoundingClientRect();
        heartBurst(r.left + r.width / 2, r.top + r.height / 2, 14);
      }
      playSoftChime([440, 554.37, 659.25], 0.03);
    }
    stage.classList.add("is-open");
    requestAnimationFrame(() => triggerLetterCascade());
  };

  const sealLetter = () => {
    if (!stage.classList.contains("is-open")) return;
    clearLetterTimers();
    stage.classList.remove("is-open");
    const greeting = $("#typewriterGreeting");
    if (greeting) greeting.classList.remove("typing", "typed");
    $$(".letter-content p:not(.typewriter-text)").forEach((p) => p.classList.remove("visible"));
    const sig = $(".signature");
    if (sig) sig.classList.remove("visible");
    playSoftChime([554.37, 440], 0.022);
    stage.scrollIntoView({ behavior: REDUCE ? "auto" : "smooth", block: "center" });
    if (sealBtn) setTimeout(() => sealBtn.focus({ preventScroll: true }), 80);
  };

  if (sealBtn) {
    sealBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openLetter(sealBtn);
    });
  }
  if (envelope) {
    envelope.addEventListener("click", () => openLetter(sealBtn || envelope));
  }
  if (refoldBtn) {
    refoldBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      sealLetter();
    });
  }
}

/* ---------- Gift IV: Interactive Keepsake Memory Jar + Personal Note Vault ---------- */
function initKeepsakeJar() {
  const card = $("#jarNoteCard");
  const tagEl = $("#jarNoteTag");
  const titleEl = $("#jarNoteTitle");
  const bodyEl = $("#jarNoteBody");
  const drawBtn = $("#jarDrawBtn");
  const favBtn = $("#jarFavBtn");
  const delBtn = $("#jarDeleteBtn");
  const composeToggle = $("#jarComposeToggle");
  const composer = $("#jarComposer");
  const titleIn = $("#jarTitleInput");
  const bodyIn = $("#jarBodyInput");
  if (!card || !drawBtn) return;

  let customNotes = [];
  let favIds = new Set();
  try {
    const savedN = JSON.parse(localStorage.getItem("anniversaryJarNotes") || "[]");
    if (Array.isArray(savedN)) customNotes = savedN;
    const savedF = JSON.parse(localStorage.getItem("anniversaryJarFavs") || "[]");
    if (Array.isArray(savedF)) savedF.forEach((id) => favIds.add(id));
  } catch (e) {}

  const allNotes = () => [...defaultJarNotes, ...customNotes];
  let curIdx = 0;

  const render = (animate = false) => {
    const list = allNotes();
    if (!list.length) return;
    curIdx = ((curIdx % list.length) + list.length) % list.length;
    const note = list[curIdx];
    const isFav = favIds.has(note.id);
    if (tagEl) {
      tagEl.textContent = `Keepsake ${String(curIdx + 1).padStart(2, "0")} / ${String(list.length).padStart(2, "0")} \u00b7 ${note.tag || "Personal Note"}`;
    }
    if (titleEl) titleEl.textContent = note.title;
    if (bodyEl) bodyEl.textContent = note.body;
    if (favBtn) {
      favBtn.classList.toggle("is-faved", isFav);
      favBtn.setAttribute("aria-pressed", String(isFav));
      const u = favBtn.querySelector("use");
      if (u) u.setAttribute("href", isFav ? "#i-heart-fill" : "#i-heart");
    }
    if (delBtn) delBtn.hidden = !note.custom;

    if (animate && !REDUCE && card.animate) {
      card.animate(
        [
          { opacity: 0, transform: "translateY(14px) rotate(-1.5deg) scale(0.97)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 420, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
      );
    }
  };

  drawBtn.addEventListener("click", () => {
    const list = allNotes();
    if (list.length > 1) {
      let next = curIdx;
      while (next === curIdx) next = Math.floor(Math.random() * list.length);
      curIdx = next;
    }
    playSoftChime([587.33, 739.99], 0.024);
    render(true);
  });

  if (favBtn) {
    favBtn.addEventListener("click", () => {
      const note = allNotes()[curIdx];
      if (!note) return;
      if (favIds.has(note.id)) favIds.delete(note.id);
      else {
        favIds.add(note.id);
        const r = favBtn.getBoundingClientRect();
        heartBurst(r.left + r.width / 2, r.top + r.height / 2, 8);
      }
      try {
        localStorage.setItem("anniversaryJarFavs", JSON.stringify([...favIds]));
      } catch (e) {}
      render(false);
    });
  }

  if (delBtn) {
    delBtn.addEventListener("click", () => {
      const note = allNotes()[curIdx];
      if (!note || !note.custom) return;
      customNotes = customNotes.filter((n) => n.id !== note.id);
      try {
        localStorage.setItem("anniversaryJarNotes", JSON.stringify(customNotes));
      } catch (e) {}
      curIdx = 0;
      render(true);
    });
  }

  if (composeToggle && composer) {
    composeToggle.addEventListener("click", () => {
      composer.hidden = !composer.hidden;
      if (!composer.hidden && titleIn) titleIn.focus();
    });
    composer.addEventListener("submit", (e) => {
      e.preventDefault();
      const t = titleIn.value.trim();
      const b = bodyIn.value.trim();
      if (!t || !b) return;
      const newNote = {
        id: "custom-" + Date.now(),
        tag: "Your Note",
        title: t,
        body: b,
        custom: true,
      };
      customNotes.push(newNote);
      try {
        localStorage.setItem("anniversaryJarNotes", JSON.stringify(customNotes));
      } catch (err) {}
      titleIn.value = "";
      bodyIn.value = "";
      composer.hidden = true;
      curIdx = allNotes().length - 1;
      playSoftChime([523.25, 659.25, 783.99], 0.03);
      render(true);
    });
  }

  render(false);
}

/* ---------- Gift I Vinyl Turntable + Hero + Clean Floating Music Capsule ---------- */
let musicCtl = null;
function fmtTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

function initMusicPlayer() {
  const player = $("#musicPlayer");
  const btn = $("#playPauseBtn");
  const info = $("#musicInfo");
  const scrub = $("#musicScrub");
  const timeEl = $("#musicTime");
  const collapseBtn = $("#musicCollapseBtn");

  const heroBtn = $("#heroPlayBtn");
  const heroLabel = $("#heroPlayLabel");

  const vinylCab = $("#vinylCabinet");
  const vinylBtn = $("#vinylPlayBtn");
  const vinylLabel = $("#vinylPlayLabel");
  const vinylScrub = $("#vinylScrub");
  const vinylTime = $("#vinylTime");

  if (!btn) return;
  if (player && innerWidth <= 768) player.classList.add("is-compact");

  const audio = new Audio("November the 2nd.aac");
  audio.loop = true;
  audio.preload = "metadata";

  let userPaused = false;
  let ducked = false;
  let scrubbing = false;
  let fadeRaf = 0;

  const setBtnIcon = (target, icon) => {
    if (!target) return;
    const u = target.querySelector("use");
    if (u) u.setAttribute("href", `#i-${icon}`);
  };

  const setUI = (playing, statusText) => {
    if (player) player.classList.toggle("playing", playing);
    if (vinylCab) vinylCab.classList.toggle("is-playing", playing);
    setBtnIcon(btn, playing ? "pause" : "play");
    btn.setAttribute("aria-pressed", String(playing));
    if (heroBtn) {
      setBtnIcon(heroBtn, playing ? "pause" : "play");
      if (heroLabel) heroLabel.textContent = playing ? "Pause our song" : "Play our song";
    }
    if (vinylBtn) {
      setBtnIcon(vinylBtn, playing ? "pause" : "play");
      if (vinylLabel) vinylLabel.textContent = playing ? "Lift the needle" : "Drop the needle";
    }
    if (info && statusText) info.textContent = statusText;
    if ("mediaSession" in navigator) {
      navigator.mediaSession.playbackState = playing ? "playing" : "paused";
    }
  };

  const fadeTo = (targetVol, ms, onDone) => {
    cancelAnimationFrame(fadeRaf);
    const v0 = audio.volume;
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - t0) / ms);
      audio.volume = Math.max(0, Math.min(1, v0 + (targetVol - v0) * p));
      if (p < 1) fadeRaf = requestAnimationFrame(step);
      else if (onDone) onDone();
    };
    fadeRaf = requestAnimationFrame(step);
  };

  const gestures = ["pointerdown", "keydown"];
  const disarm = () => gestures.forEach((t) => document.removeEventListener(t, arm, true));

  const play = () => {
    audio.volume = 0;
    return audio
      .play()
      .then(() => {
        fadeTo(1, 1300);
        setUI(true, innerWidth <= 520 ? "November the 2nd" : "November the 2nd \u00b7 Adhitya");
        disarm();
      })
      .catch((e) => {
        if (!e || e.name !== "AbortError") {
          setUI(false, audio.error ? "Music unavailable" : "November the 2nd");
        }
      });
  };

  const pause = (smooth = false) => {
    if (smooth && !audio.paused) {
      fadeTo(0, 340, () => audio.pause());
    } else {
      cancelAnimationFrame(fadeRaf);
      audio.pause();
    }
    setUI(false, "November the 2nd \u00b7 Paused");
  };

  const userPlay = () => {
    userPaused = false;
    ducked = false;
    play();
  };
  const userPause = () => {
    userPaused = true;
    ducked = false;
    pause(false);
  };

  const togglePlayback = () => (audio.paused ? userPlay() : userPause());

  function arm(e) {
    if (userPaused || !audio.paused || audio.error) return;
    if (player && player.contains(e.target)) return;
    if (heroBtn && heroBtn.contains(e.target)) return;
    if (vinylBtn && vinylBtn.contains(e.target)) return;
    if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return;
    play();
  }

  btn.addEventListener("click", () => {
    if (player && player.classList.contains("is-compact")) {
      player.classList.remove("is-compact");
    }
    togglePlayback();
  });
  if (heroBtn) heroBtn.addEventListener("click", togglePlayback);
  if (vinylBtn) vinylBtn.addEventListener("click", togglePlayback);

  if (collapseBtn && player) {
    collapseBtn.addEventListener("click", () => player.classList.toggle("is-compact"));
  }

  const fmtMiniTime = (cur, dur) =>
    innerWidth <= 520 ? fmtTime(cur) : `${fmtTime(cur)} / ${fmtTime(dur)}`;

  const syncScrubbers = (pct, cur, dur) => {
    [scrub, vinylScrub].forEach((s) => {
      if (!s) return;
      s.value = String(pct);
      s.style.setProperty("--prog", `${pct.toFixed(2)}%`);
    });
    if (timeEl) timeEl.textContent = fmtMiniTime(cur, dur);
    if (vinylTime) vinylTime.textContent = `${fmtTime(cur)} / ${fmtTime(dur)}`;
  };

  audio.addEventListener("timeupdate", () => {
    if (scrubbing || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
    const pct = (audio.currentTime / audio.duration) * 100;
    syncScrubbers(pct, audio.currentTime, audio.duration);
  });

  audio.addEventListener("loadedmetadata", () => {
    if (Number.isFinite(audio.duration)) syncScrubbers(0, 0, audio.duration);
  });
  audio.addEventListener("error", () => {
    setUI(false, "Music unavailable");
    disarm();
  });

  [scrub, vinylScrub].forEach((s) => {
    if (!s) return;
    s.addEventListener("input", () => {
      scrubbing = true;
      const pct = parseFloat(s.value) || 0;
      const dur = Number.isFinite(audio.duration) ? audio.duration : 0;
      syncScrubbers(pct, (pct / 100) * dur, dur);
    });
    const commit = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        audio.currentTime = ((parseFloat(s.value) || 0) / 100) * audio.duration;
      }
      scrubbing = false;
    };
    s.addEventListener("change", commit);
    s.addEventListener("pointerup", commit);
  });

  if ("mediaSession" in navigator && typeof MediaMetadata !== "undefined") {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: "November the 2nd",
      artist: "Adhitya Sofyan",
      album: "Our Beautiful Journey",
    });
    navigator.mediaSession.setActionHandler("play", userPlay);
    navigator.mediaSession.setActionHandler("pause", userPause);
  }

  musicCtl = {
    duck(on) {
      if (on) {
        if (!audio.paused) {
          ducked = true;
          pause(true);
        }
      } else if (ducked) {
        ducked = false;
        if (!userPaused) play();
      }
    },
  };

  gestures.forEach((t) => document.addEventListener(t, arm, true));
  play();
}

/* ---------- dialogs & Chapter Story Reader with 01–09 Quick-Jump Bar ---------- */
let lastFocus = null;

function trapTab(e) {
  if (e.key !== "Tab") return;
  const box = $(".image-lightbox-overlay") || $(".popup-modal.active");
  if (!box) return;
  const focusables = $$(
    'button, a[href], input, textarea, video[controls], [tabindex]:not([tabindex="-1"])',
    box
  ).filter((el) => !el.hidden && !el.disabled && el.getClientRects().length);
  if (!focusables.length) {
    e.preventDefault();
    return;
  }
  const active = document.activeElement;
  if (!box.contains(active)) {
    e.preventDefault();
    focusables[0].focus();
  } else if (e.shiftKey && active === focusables[0]) {
    e.preventDefault();
    focusables[focusables.length - 1].focus();
  } else if (!e.shiftKey && active === focusables[focusables.length - 1]) {
    e.preventDefault();
    focusables[0].focus();
  }
}

function openPopup(popup, trigger) {
  const already = popup.classList.contains("active");
  if (!already) {
    lastFocus = trigger || document.activeElement;
    pushLayer(() => closePopup(popup));
  }
  popup.classList.add("active");
  popup.setAttribute("aria-hidden", "false");
  document.body.classList.add("popup-open");
  setTimeout(() => {
    const closeBtn = $(".popup-close", popup);
    if (closeBtn && !popup.contains(document.activeElement)) {
      closeBtn.focus({ preventScroll: true });
    }
  }, 60);
}

function closePopup(popup) {
  if (!popup.classList.contains("active")) return;
  popup.classList.remove("active");
  popup.setAttribute("aria-hidden", "true");
  popup.dispatchEvent(new Event("closed"));
  if (!$(".popup-modal.active") && !$(".image-lightbox-overlay")) {
    document.body.classList.remove("popup-open");
  }
  if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
}

function initPopups() {
  $$(".popup-modal").forEach((p) => {
    p.addEventListener("click", (e) => {
      if (e.target === p) requestClose();
    });
    const x = $(".popup-close", p);
    if (x) x.addEventListener("click", requestClose);
  });

  document.addEventListener("keydown", trapTab);
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || $(".image-lightbox-overlay")) return;
    if ($(".popup-modal.active")) requestClose();
  });

  const memory = $("#memoryPopup");
  const cards = $$(".memory-content").filter((el) => memoryDetails[el.getAttribute("data-memory")]);
  if (!memory || !cards.length) return;

  const metaEl = $("#memoryPopupMeta");
  const titleEl = $("#memoryPopupTitle");
  const bodyEl = $("#memoryPopupContent");
  const jumpBar = $("#chapterJumpBar");
  const box = $(".popup-content", memory);
  const prevB = $("#memoryPrevBtn");
  const nextB = $("#memoryNextBtn");
  const countEl = $("#memoryCount");
  let cur = 0;

  const jumpPills = [];
  if (jumpBar && !jumpBar.children.length) {
    cards.forEach((c, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chapter-jump-pill";
      b.textContent = String(i + 1).padStart(2, "0");
      b.setAttribute("aria-label", `Jump to chapter ${i + 1}`);
      b.addEventListener("click", () => show(i, i >= cur ? 1 : -1));
      jumpBar.appendChild(b);
      jumpPills.push(b);
    });
  }

  function show(i, dir) {
    if (i < 0 || i >= cards.length) return;
    cur = i;
    const m = memoryDetails[cards[i].getAttribute("data-memory")];
    if (metaEl) metaEl.textContent = `${m.chapter} \u00b7 ${m.date} \u00b7 ${m.place}`;
    if (titleEl) titleEl.textContent = m.title;
    if (bodyEl) bodyEl.innerHTML = m.content;
    if (box) box.scrollTop = 0;
    if (countEl) countEl.textContent = `${i + 1} / ${cards.length}`;
    if (prevB) prevB.disabled = i === 0;
    if (nextB) nextB.disabled = i === cards.length - 1;
    jumpPills.forEach((p, idx) => p.classList.toggle("active", idx === i));
    if (dir && !REDUCE && titleEl && bodyEl) {
      [metaEl, titleEl, bodyEl].forEach((n) => {
        if (!n || !n.animate) return;
        n.animate(
          [
            { opacity: 0, transform: `translateX(${dir * 22}px)` },
            { opacity: 1, transform: "none" },
          ],
          { duration: 340, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
        );
      });
    }
  }

  if (prevB) prevB.addEventListener("click", () => show(cur - 1, -1));
  if (nextB) nextB.addEventListener("click", () => show(cur + 1, 1));

  document.addEventListener("keydown", (e) => {
    if (!memory.classList.contains("active") || $(".image-lightbox-overlay")) return;
    if (e.key === "ArrowRight") show(cur + 1, 1);
    else if (e.key === "ArrowLeft") show(cur - 1, -1);
  });

  let sx = 0,
    sy = 0;
  if (box) {
    box.addEventListener(
      "touchstart",
      (e) => {
        sx = e.touches[0].clientX;
        sy = e.touches[0].clientY;
      },
      { passive: true }
    );
    box.addEventListener(
      "touchend",
      (e) => {
        const dx = e.changedTouches[0].clientX - sx;
        const dy = e.changedTouches[0].clientY - sy;
        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) {
          show(cur + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );
  }

  cards.forEach((el, idx) => {
    el.setAttribute("role", "button");
    el.tabIndex = 0;
    const open = () => {
      show(idx, 0);
      openPopup(memory, el);
    };
    el.addEventListener("click", open);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

/* ---------- bulletproof full-frame Cinema Lightbox (Zoom, Favorite, Swipe, Filmstrip) ---------- */
function openLightbox(list, start, options = {}) {
  if ($(".image-lightbox-overlay") || !list || !list.length) return;
  const opener = document.activeElement;
  let idx = Math.max(0, Math.min(start, list.length - 1));
  let zoomed = false;
  let panX = 0;
  let panY = 0;
  let slideshowOn = false;
  let slideTimer = 0;
  let slideAnim = null;
  let closed = false;
  let currentMedia = null;

  const overlay = document.createElement("div");
  overlay.className = "image-lightbox-overlay";
  overlay.tabIndex = -1;
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", "Memory viewer");

  const sBar = document.createElement("div");
  sBar.className = "lb-slideshow-bar";
  const sProg = document.createElement("div");
  sProg.className = "lb-slideshow-progress";
  sBar.appendChild(sProg);
  overlay.appendChild(sBar);

  const topbar = document.createElement("div");
  topbar.className = "lb-topbar";

  const meta = document.createElement("div");
  meta.className = "lb-meta";
  const countEl = document.createElement("span");
  countEl.className = "lb-count";
  const albumEl = document.createElement("span");
  albumEl.className = "lb-album-label";
  meta.append(countEl, albumEl);

  const controls = document.createElement("div");
  controls.className = "lb-controls";

  const mkBtn = (label, icon, onClick) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "lb-btn";
    b.setAttribute("aria-label", label);
    b.title = label;
    b.innerHTML = `<svg class="ic" aria-hidden="true"><use href="#i-${icon}"/></svg>`;
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      onClick();
    });
    controls.appendChild(b);
    return b;
  };

  const favBtn = mkBtn("Favorite memory", "heart", () => {
    const item = list[idx];
    if (!item) return;
    const on = toggleMediaFav(item.src);
    syncFavBtn(on);
    if (on && !REDUCE) {
      const r = favBtn.getBoundingClientRect();
      heartBurst(r.left + r.width / 2, r.top + r.height / 2, 8);
    }
  });
  const slideBtn = mkBtn("Toggle slideshow", "play", () => setSlideshow(!slideshowOn));
  const zoomBtn = mkBtn("Zoom photo", "zoom-in", () => toggleZoom());
  const closeBtn = mkBtn("Close viewer", "close", requestClose);
  topbar.append(meta, controls);
  overlay.appendChild(topbar);

  const stage = document.createElement("div");
  stage.className = "image-lightbox-stage";

  const mkNav = (cls, label, icon, dir) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `image-lightbox-nav ${cls}`;
    b.setAttribute("aria-label", label);
    b.innerHTML = `<svg class="ic" aria-hidden="true"><use href="#i-${icon}"/></svg>`;
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      go(dir);
    });
    stage.appendChild(b);
    return b;
  };

  const prevBtn = mkNav("prev", "Previous memory", "chevron-left", -1);
  const nextBtn = mkNav("next", "Next memory", "chevron-right", 1);
  const mediaSlot = document.createElement("div");
  mediaSlot.className = "lb-media-slot";
  stage.appendChild(mediaSlot);
  overlay.appendChild(stage);

  const strip = document.createElement("div");
  strip.className = "lb-filmstrip";
  strip.setAttribute("aria-label", "Album filmstrip");
  const thumbBtns = list.map((item, n) => {
    const tb = document.createElement("button");
    tb.type = "button";
    tb.className = "lb-thumb";
    tb.setAttribute("aria-label", `Jump to memory ${n + 1}`);
    const ti = new Image();
    ti.loading = "lazy";
    ti.decoding = "async";
    ti.alt = "";
    ti.src = item.type === "video" ? posterOf(item.src) : thumb(item.src);
    tb.appendChild(ti);
    tb.addEventListener("click", (e) => {
      e.stopPropagation();
      const dir = n >= idx ? 1 : -1;
      idx = n;
      show(dir);
    });
    strip.appendChild(tb);
    return tb;
  });
  overlay.appendChild(strip);

  document.body.appendChild(overlay);
  document.body.classList.add("popup-open");
  pushLayer(close);

  function syncFavBtn(on) {
    favBtn.classList.toggle("is-active", on);
    favBtn.setAttribute("aria-pressed", String(on));
    const u = favBtn.querySelector("use");
    if (u) u.setAttribute("href", on ? "#i-heart-fill" : "#i-heart");
  }

  function resetZoom() {
    zoomed = false;
    panX = 0;
    panY = 0;
    if (currentMedia) {
      currentMedia.classList.remove("is-zoomed", "is-dragging");
      currentMedia.style.transform = "";
    }
    const u = zoomBtn.querySelector("use");
    if (u) u.setAttribute("href", "#i-zoom-in");
    zoomBtn.classList.remove("is-active");
  }

  function applyZoomTransform() {
    if (!currentMedia) return;
    currentMedia.style.transform = zoomed ? `translate3d(${panX}px, ${panY}px, 0) scale(2)` : "";
  }

  function toggleZoom() {
    const item = list[idx];
    if (!item || item.type === "video" || !currentMedia) return;
    zoomed = !zoomed;
    if (!zoomed) {
      resetZoom();
    } else {
      panX = 0;
      panY = 0;
      currentMedia.classList.add("is-zoomed");
      applyZoomTransform();
      const u = zoomBtn.querySelector("use");
      if (u) u.setAttribute("href", "#i-zoom-out");
      zoomBtn.classList.add("is-active");
      if (slideshowOn) setSlideshow(false);
    }
  }

  function stopSlideTimer() {
    clearTimeout(slideTimer);
    slideTimer = 0;
    if (slideAnim) {
      slideAnim.cancel();
      slideAnim = null;
    }
    sProg.style.transform = "scaleX(0)";
  }

  function scheduleNextSlide() {
    stopSlideTimer();
    if (!slideshowOn || closed) return;
    const item = list[idx];
    if (item && item.type === "video") return;
    const dur = 4200;
    if (!REDUCE && sProg.animate) {
      slideAnim = sProg.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], {
        duration: dur,
        easing: "linear",
        fill: "forwards",
      });
    }
    slideTimer = setTimeout(() => {
      if (slideshowOn && !closed) go(1);
    }, dur);
  }

  function setSlideshow(on) {
    slideshowOn = on && list.length > 1;
    overlay.classList.toggle("is-slideshow", slideshowOn);
    slideBtn.classList.toggle("is-active", slideshowOn);
    const u = slideBtn.querySelector("use");
    if (u) u.setAttribute("href", slideshowOn ? "#i-pause" : "#i-play");
    if (slideshowOn) {
      resetZoom();
      scheduleNextSlide();
    } else {
      stopSlideTimer();
    }
  }

  function show(dir) {
    resetZoom();
    stopSlideTimer();
    const item = list[idx];
    let el;
    if (musicCtl) musicCtl.duck(item.type === "video");

    if (item.type === "video") {
      el = document.createElement("video");
      el.controls = true;
      el.autoplay = true;
      el.playsInline = true;
      el.poster = posterOf(item.src);
      setSrc(el, vsrc(item.src), item.src);
      el.addEventListener("ended", () => {
        if (slideshowOn && !closed) go(1);
      });
      zoomBtn.hidden = true;
    } else {
      el = new Image();
      el.decoding = "async";
      el.alt = item.album ? `${item.album} — memory ${idx + 1}` : "Our memory";
      setSrc(el, view(item.src), item.src);
      el.addEventListener("dblclick", (e) => {
        e.stopPropagation();
        toggleZoom();
      });
      zoomBtn.hidden = false;
    }

    el.className = "image-lightbox-media";
    currentMedia = el;
    mediaSlot.replaceChildren(el);

    if (!REDUCE && el.animate) {
      el.animate(
        [
          { opacity: 0, transform: `translateX(${dir * 28}px) scale(0.975)` },
          { opacity: 1, transform: "none" },
        ],
        { duration: 300, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
      );
    }

    countEl.textContent = `${idx + 1} / ${list.length}`;
    albumEl.textContent = item.album || "Our Memories";
    syncFavBtn(mediaFavs.has(item.src));
    prevBtn.hidden = nextBtn.hidden = list.length < 2;
    slideBtn.hidden = list.length < 2;

    thumbBtns.forEach((tb, n) => {
      const on = n === idx;
      tb.classList.toggle("active", on);
      if (on) tb.scrollIntoView({ behavior: REDUCE ? "auto" : "smooth", inline: "center", block: "nearest" });
    });

    [1, -1].forEach((d) => {
      const next = list[(idx + d + list.length) % list.length];
      if (next && next.type !== "video") {
        const pre = new Image();
        pre.src = view(next.src);
      }
    });

    if (slideshowOn) scheduleNextSlide();
  }

  function go(d) {
    idx = (idx + d + list.length) % list.length;
    show(d);
  }

  function close() {
    if (closed) return;
    closed = true;
    stopSlideTimer();
    document.removeEventListener("keydown", onKey);
    if (musicCtl) musicCtl.duck(false);
    const v = $("video", overlay);
    if (v) v.pause();
    overlay.classList.remove("visible");
    setTimeout(() => {
      overlay.remove();
      if (!$(".popup-modal.active")) document.body.classList.remove("popup-open");
      if (opener && opener.focus) opener.focus({ preventScroll: true });
    }, 260);
  }

  function onKey(e) {
    if (e.key === "Escape") {
      if (zoomed) resetZoom();
      else requestClose();
    } else if (e.key === "ArrowRight") go(1);
    else if (e.key === "ArrowLeft") go(-1);
    else if (e.key === " " && list[idx].type !== "video") {
      e.preventDefault();
      setSlideshow(!slideshowOn);
    } else if (e.key === "+" || e.key === "=") {
      if (!zoomed) toggleZoom();
    } else if (e.key === "-" || e.key === "0") {
      if (zoomed) resetZoom();
    } else if (e.key.toLowerCase() === "f") {
      favBtn.click();
    }
  }
  document.addEventListener("keydown", onKey);

  stage.addEventListener("click", (e) => {
    if (e.target === stage || e.target === mediaSlot) {
      if (zoomed) resetZoom();
      else requestClose();
    }
  });

  let dragging = false;
  let startX = 0,
    startY = 0,
    basePanX = 0,
    basePanY = 0,
    lastTap = 0;

  stage.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button") || e.target.tagName === "VIDEO") return;
    const now = Date.now();
    if (e.pointerType === "touch" && now - lastTap < 280) {
      toggleZoom();
      lastTap = 0;
      return;
    }
    lastTap = now;
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    basePanX = panX;
    basePanY = panY;
    if (currentMedia) currentMedia.classList.add("is-dragging");
  });

  stage.addEventListener("pointermove", (e) => {
    if (!dragging || !currentMedia) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (zoomed) {
      panX = Math.max(-320, Math.min(320, basePanX + dx));
      panY = Math.max(-240, Math.min(240, basePanY + dy));
      applyZoomTransform();
    } else if (Math.abs(dy) > Math.abs(dx) && dy > 0) {
      currentMedia.style.transform = `translate3d(0, ${dy}px, 0) scale(${Math.max(0.84, 1 - dy / 900)})`;
      overlay.style.background = `hsla(14, 18%, 5%, ${Math.max(0.35, 0.96 - dy / 520)})`;
    } else if (Math.abs(dx) > 10) {
      currentMedia.style.transform = `translate3d(${dx * 0.45}px, 0, 0)`;
    }
  });

  const endDrag = (e) => {
    if (!dragging) return;
    dragging = false;
    if (currentMedia) currentMedia.classList.remove("is-dragging");
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    overlay.style.background = "";
    if (zoomed) return;
    if (dy > 110 && Math.abs(dy) > Math.abs(dx) * 1.3) requestClose();
    else if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.3) go(dx < 0 ? 1 : -1);
    else if (currentMedia) currentMedia.style.transform = "";
  };

  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", endDrag);

  requestAnimationFrame(() => overlay.classList.add("visible"));
  show(0);
  if (options.autoplaySlideshow) setSlideshow(true);
  closeBtn.focus({ preventScroll: true });
}

/* ---------- Collector's Archive: Fan-Peek Albums + Filterable 36-Item Wall + Modal ---------- */
function initGalleryAndLightbox() {
  const popup = $("#galleryPopup");
  const grid = $("#popupGalleryGrid");
  const tabsWrap = $("#albumTabs");
  const titleEl = $("#galleryPopupTitle");
  const kickerEl = $("#galleryPopupKicker");
  const modalSlideBtn = $("#modalSlideshowBtn");

  const albumsView = $("#albumsView");
  const exhibitionView = $("#exhibitionView");
  const exFilters = $("#exhibitionFilters");
  const exGrid = $("#exhibitionGrid");
  const viewSwitchBtns = $$(".view-switch-btn");
  const viewFavsBtn = $("#viewFavoritesBtn");
  const startSlideBtn = $("#startSlideshowBtn");

  let activeAlbumKey = "galleryTrigger";
  let activeWallFilter = "all-memories";

  saveMediaFavs();

  if (popup) {
    popup.addEventListener("closed", () => {
      if (grid) grid.replaceChildren();
      if (musicCtl) musicCtl.duck(false);
    });
  }

  // Modal album switcher tabs
  if (tabsWrap && !tabsWrap.children.length) {
    albumMeta.forEach((m) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "album-tab";
      b.setAttribute("role", "tab");
      b.dataset.album = m.key;
      b.textContent = m.short;
      b.addEventListener("click", () => populateModal(m.key));
      tabsWrap.appendChild(b);
    });
  }

  function populateModal(key) {
    if (!grid) return;
    activeAlbumKey = galleryAssets[key] ? key : "all-memories";
    const meta = albumMeta.find((m) => m.key === activeAlbumKey) || albumMeta[0];
    if (titleEl) titleEl.textContent = meta.title;
    if (kickerEl) kickerEl.textContent = meta.kicker;

    if (tabsWrap) {
      $$(".album-tab", tabsWrap).forEach((t) => {
        const on = t.dataset.album === activeAlbumKey;
        t.classList.toggle("active", on);
        t.setAttribute("aria-selected", String(on));
      });
    }

    const list = galleryAssets[activeAlbumKey];
    grid.replaceChildren();

    list.forEach((item, idx) => {
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "popup-gallery-item";
      cell.setAttribute("aria-label", `View ${item.album || "memory"} ${idx + 1} of ${list.length}`);

      const img = new Image();
      img.loading = "lazy";
      img.decoding = "async";
      img.alt = `${item.album || "Our memory"} #${idx + 1}`;
      if (item.type === "video") img.src = posterOf(item.src);
      else setSrc(img, thumb(item.src), item.src);
      img.addEventListener("load", () => {
        if (img.naturalWidth > img.naturalHeight * 1.1) cell.classList.add("is-landscape");
        cell.classList.add("loaded");
      });
      img.addEventListener("error", () => cell.classList.add("is-error"));
      cell.appendChild(img);

      if (item.type === "video") {
        const pill = document.createElement("span");
        pill.className = "popup-video-pill";
        pill.setAttribute("aria-hidden", "true");
        pill.innerHTML =
          '<span class="popup-video-circle"><svg class="ic"><use href="#i-play"/></svg></span>';
        cell.appendChild(pill);
      }

      cell.addEventListener("click", () => openLightbox(list, idx));
      grid.appendChild(cell);
    });
  }

  function openAlbum(key, trigger) {
    populateModal(key);
    if (popup) openPopup(popup, trigger);
  }

  // Album covers + 2 backing hover fan-peek cards
  $$(".gallery-item").forEach((el) => {
    const items = galleryAssets[el.id] || [];
    const coverFrame = $(".gallery-cover-frame", el) || el;
    const first = items[0];
    if (first) {
      const img = new Image();
      img.className = "tile-cover";
      img.alt = el.dataset.albumTitle || "Memory album cover";
      img.loading = "eager";
      img.decoding = "async";
      const coverSrc = first.type === "video" ? posterOf(first.src) : thumb(first.src);
      img.addEventListener("load", () => el.classList.add("has-cover"));
      setSrc(img, coverSrc, first.type === "video" ? coverSrc : first.src);
      if (img.complete && img.naturalWidth > 0) el.classList.add("has-cover");
      coverFrame.prepend(img);
    }

    // Fan-out preview prints on desktop fine-pointer
    if (FINE && items.length >= 3) {
      [items[1], items[2]].forEach((peekItem, pIdx) => {
        const peek = document.createElement("div");
        peek.className = `album-peek album-peek-${pIdx + 1}`;
        peek.setAttribute("aria-hidden", "true");
        const pImg = new Image();
        pImg.loading = "lazy";
        pImg.decoding = "async";
        pImg.alt = "";
        pImg.src = peekItem.type === "video" ? posterOf(peekItem.src) : thumb(peekItem.src);
        peek.appendChild(pImg);
        el.prepend(peek);
      });
    }

    el.setAttribute("role", "button");
    el.tabIndex = 0;
    const label = el.dataset.albumTitle || "Memories album";
    el.setAttribute("aria-label", `Open ${label}`);
    const open = () => openAlbum(el.id, el);
    el.addEventListener("click", open);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });

  // Inline Exhibition Wall (All 36 + Favorites filter)
  const wallFilters = [
    ...albumMeta,
    { key: "favorites", short: "Favorites \u2665", title: "My Favorites" },
  ];

  if (exFilters && !exFilters.children.length) {
    wallFilters.forEach((f) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "album-tab";
      b.setAttribute("role", "tab");
      b.dataset.filter = f.key;
      b.textContent = f.short;
      b.addEventListener("click", () => renderWall(f.key));
      exFilters.appendChild(b);
    });
  }

  function renderWall(filterKey) {
    if (!exGrid) return;
    activeWallFilter = filterKey;
    if (exFilters) {
      $$(".album-tab", exFilters).forEach((b) => {
        const on = b.dataset.filter === activeWallFilter;
        b.classList.toggle("active", on);
        b.setAttribute("aria-selected", String(on));
      });
    }
    const list =
      activeWallFilter === "favorites"
        ? galleryAssets["all-memories"].filter((a) => mediaFavs.has(a.src))
        : galleryAssets[activeWallFilter] || galleryAssets["all-memories"];

    exGrid.replaceChildren();
    if (!list.length) {
      const empty = document.createElement("div");
      empty.className = "ex-empty";
      empty.textContent = "Tap the heart on any photo or video to save your favorites here.";
      exGrid.appendChild(empty);
      return;
    }

    list.forEach((item, idx) => {
      const card = document.createElement("div");
      card.className = "ex-card";
      card.setAttribute("role", "button");
      card.tabIndex = 0;
      card.setAttribute("aria-label", `Open ${item.album} ${idx + 1}`);

      const img = new Image();
      img.loading = "lazy";
      img.decoding = "async";
      img.alt = `${item.album} #${idx + 1}`;
      if (item.type === "video") img.src = posterOf(item.src);
      else setSrc(img, thumb(item.src), item.src);
      img.addEventListener("load", () => {
        if (img.naturalWidth > img.naturalHeight * 1.1) card.classList.add("is-landscape");
      });
      card.appendChild(img);

      if (item.type === "video") {
        const pill = document.createElement("span");
        pill.className = "popup-video-pill";
        pill.setAttribute("aria-hidden", "true");
        pill.innerHTML =
          '<span class="popup-video-circle"><svg class="ic"><use href="#i-play"/></svg></span>';
        card.appendChild(pill);
      }

      const fBtn = document.createElement("button");
      fBtn.type = "button";
      const isFav = mediaFavs.has(item.src);
      fBtn.className = "ex-fav-btn" + (isFav ? " is-faved" : "");
      fBtn.setAttribute("aria-label", isFav ? "Remove from favorites" : "Add to favorites");
      fBtn.innerHTML = `<svg class="ic" aria-hidden="true"><use href="#i-${isFav ? "heart-fill" : "heart"}"/></svg>`;
      fBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const nowFav = toggleMediaFav(item.src);
        fBtn.classList.toggle("is-faved", nowFav);
        const u = fBtn.querySelector("use");
        if (u) u.setAttribute("href", nowFav ? "#i-heart-fill" : "#i-heart");
        if (nowFav && !REDUCE) {
          const r = fBtn.getBoundingClientRect();
          heartBurst(r.left + r.width / 2, r.top + r.height / 2, 7);
        }
      });
      card.appendChild(fBtn);

      const open = () => openLightbox(list, idx);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
      exGrid.appendChild(card);
    });
  }

  const switchView = (mode, wallFilter) => {
    viewSwitchBtns.forEach((b) => {
      const on = b.dataset.view === mode;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", String(on));
    });
    if (albumsView) albumsView.hidden = mode !== "albums";
    if (exhibitionView) exhibitionView.classList.toggle("active", mode === "wall");
    if (mode === "wall") renderWall(wallFilter || activeWallFilter);
  };

  viewSwitchBtns.forEach((b) => b.addEventListener("click", () => switchView(b.dataset.view)));

  if (viewFavsBtn) {
    viewFavsBtn.addEventListener("click", () => switchView("wall", "favorites"));
  }

  favListeners.add(() => {
    if (exhibitionView && exhibitionView.classList.contains("active")) {
      renderWall(activeWallFilter);
    }
  });

  if (startSlideBtn) {
    startSlideBtn.addEventListener("click", () => {
      const photosOnly = galleryAssets["all-memories"].filter((a) => a.type === "image");
      openLightbox(photosOnly, 0, { autoplaySlideshow: true });
    });
  }

  if (modalSlideBtn) {
    modalSlideBtn.addEventListener("click", () => {
      const list = galleryAssets[activeAlbumKey] || galleryAssets["all-memories"];
      openLightbox(list, 0, { autoplaySlideshow: true });
    });
  }
}

/* ---------- live Jakarta timepiece, dynamic milestones & animated stats ---------- */
const JAKARTA = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Jakarta",
  year: "numeric",
  month: "numeric",
  day: "numeric",
  hour: "numeric",
  minute: "numeric",
  second: "numeric",
  hourCycle: "h23",
});

const YEAR_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
const shownClock = {};
let TOTAL_DAYS = 0;
let CURRENT_HOUR = 0;

function ordinal(n) {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

function setClockText(id, val) {
  if (shownClock[id] === val) return;
  const first = shownClock[id] === undefined;
  shownClock[id] = val;
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = val;
  if (!first && !REDUCE && el.animate) {
    el.animate(
      [
        { transform: "translateY(-18%)", opacity: 0.48 },
        { transform: "none", opacity: 1 },
      ],
      { duration: 260, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
    );
  }
}

function setYearsCopy(y) {
  const w = YEAR_WORDS[y] || String(y);
  $$("[data-years]").forEach((e) => {
    if (e.textContent !== w) e.textContent = w;
  });
}

const pad2 = (v) => String(v).padStart(2, "0");

function updateCountdown() {
  const n = {};
  JAKARTA.formatToParts(new Date()).forEach((p) => {
    if (p.type !== "literal") n[p.type] = +p.value;
  });

  let y = n.year - 2023;
  let mo = n.month - 11;
  let d = n.day - 2;
  if (d < 0) {
    d += new Date(Date.UTC(n.year, n.month - 1, 0)).getUTCDate();
    mo--;
  }
  if (mo < 0) {
    mo += 12;
    y--;
  }

  setClockText("years", y);
  setYearsCopy(y);
  setClockText("months", mo);
  setClockText("days", d);
  setClockText("hours", pad2(n.hour));
  setClockText("minutes", pad2(n.minute));
  setClockText("seconds", pad2(n.second));

  const today = Date.UTC(n.year, n.month - 1, n.day);
  const total = Math.max(0, Math.floor((today - Date.UTC(2023, 10, 2)) / 864e5));
  TOTAL_DAYS = total;
  CURRENT_HOUR = n.hour;

  const isAnniv = n.month === 11 && n.day === 2;
  const nextAnnivYear = n.month > 11 || (n.month === 11 && n.day > 2) ? n.year + 1 : n.year;
  const prevAnnivYear = nextAnnivYear - 1;
  const nextAnnivUtc = Date.UTC(nextAnnivYear, 10, 2);
  const prevAnnivUtc = Date.UTC(prevAnnivYear, 10, 2);
  const daysLeft = Math.round((nextAnnivUtc - today) / 864e5);
  const yearSpan = Math.max(1, Math.round((nextAnnivUtc - prevAnnivUtc) / 864e5));
  const yearPct = isAnniv ? 100 : Math.min(100, Math.max(2, ((yearSpan - daysLeft) / yearSpan) * 100));

  const sub = $("#countdownSub");
  if (sub) {
    const html = isAnniv
      ? `Happy ${ordinal(y)} Anniversary! <strong>${total.toLocaleString()} days</strong> of us`
      : `<strong>${total.toLocaleString()}</strong> days together &middot; <strong>${daysLeft.toLocaleString()}</strong> days until our ${ordinal(nextAnnivYear - 2023)} anniversary`;
    if (sub.dataset.v !== html) {
      sub.dataset.v = html;
      sub.innerHTML = html;
    }
  }

  const orbit = $("#yearOrbitFill");
  if (orbit) orbit.style.width = `${yearPct.toFixed(1)}%`;

  const nextRound = Math.ceil((total + 1) / 100) * 100;
  const untilRound = nextRound - total;
  const dayM = $("#nextDayMilestone");
  const annivM = $("#nextAnnivMilestone");
  if (dayM) {
    const txt = `Next day milestone: <strong>Day ${nextRound.toLocaleString()}</strong> in ${untilRound} ${untilRound === 1 ? "day" : "days"}`;
    if (dayM.dataset.v !== txt) {
      dayM.dataset.v = txt;
      dayM.innerHTML = txt;
    }
  }
  if (annivM) {
    const txt = isAnniv
      ? `Celebrating <strong>${ordinal(y)} Anniversary</strong> today`
      : `<strong>${ordinal(nextAnnivYear - 2023)} Anniversary</strong> &middot; Nov 2, ${nextAnnivYear}`;
    if (annivM.dataset.v !== txt) {
      annivM.dataset.v = txt;
      annivM.innerHTML = txt;
    }
  }

  if (isAnniv && !REDUCE) {
    let done = false;
    try {
      done = !!sessionStorage.getItem("annivConfetti");
      sessionStorage.setItem("annivConfetti", "1");
    } catch (e) {}
    if (!done) setTimeout(() => heartConfetti(52), 1100);
  }
}

function initCountdown() {
  const tick = () => {
    updateCountdown();
    setTimeout(tick, 1000 - (Date.now() % 1000) + 20);
  };
  tick();
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) updateCountdown();
  });
}

function initStats() {
  const els = $$(".stat-num");
  if (!els.length) return;
  const val = {
    days: () => TOTAL_DAYS,
    weeks: () => Math.floor(TOTAL_DAYS / 7),
    moons: () => Math.floor(TOTAL_DAYS / 29.53),
    hours: () => TOTAL_DAYS * 24 + CURRENT_HOUR,
  };
  const fmt = (n) => Math.round(n).toLocaleString();
  const run = (el) => {
    const f = val[el.dataset.stat];
    if (!f) return;
    const end = f();
    if (REDUCE) {
      el.textContent = fmt(end);
      return;
    }
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - t0) / 1500);
      el.textContent = fmt(end * (1 - Math.pow(1 - p, 4)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if (!("IntersectionObserver" in window)) {
    els.forEach(run);
    return;
  }
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          io.unobserve(e.target);
          run(e.target);
        }
      }),
    { threshold: 0.35 }
  );
  els.forEach((el) => io.observe(el));
}

/* ---------- footer send-a-heart keepsake counter ---------- */
function initHeartSender() {
  const btn = $("#heartSendBtn");
  const counter = $("#heartCounter");
  if (!btn || !counter) return;

  let count = 0;
  try {
    count = parseInt(localStorage.getItem("anniversaryLoveTaps") || "0", 10) || 0;
  } catch (e) {}

  const render = () => {
    if (count > 0) {
      counter.textContent = `Sent with love ${count.toLocaleString()} ${count === 1 ? "time" : "times"}`;
    }
  };
  render();

  btn.addEventListener("click", () => {
    count += 1;
    try {
      localStorage.setItem("anniversaryLoveTaps", String(count));
    } catch (e) {}
    render();
    const r = btn.getBoundingClientRect();
    heartBurst(r.left + r.width / 2, r.top + r.height / 2, 12);
    playSoftChime([659.25, 880], 0.025);
  });
}

/* ---------- scroll reveal, nav spy & single-rAF scroll orchestrator ---------- */
function initReveal() {
  const targets = $$(
    ".section-header, .memory-item, .stat-card, .milestone-ribbon, .gallery-item, .promise, .note"
  );
  if (REDUCE || !("IntersectionObserver" in window)) {
    targets.forEach((t) => t.classList.add("visible"));
    return;
  }

  const staggerSel = ".stat-card, .gallery-item, .promise, .note";
  targets.forEach((t) => {
    if (!t.matches(staggerSel) || !t.parentElement) return;
    const idx = [...t.parentElement.children].filter((c) => c.matches(staggerSel)).indexOf(t);
    if (idx > 0) t.style.transitionDelay = `${Math.min(idx, 5) * 60}ms`;
  });

  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        const t = e.target;
        t.classList.add("visible");
        io.unobserve(t);
        if (t.style.transitionDelay) {
          setTimeout(() => {
            t.style.transitionDelay = "";
          }, 900);
        }
      }),
    { rootMargin: "120px 0px 60px 0px", threshold: 0.01 }
  );
  targets.forEach((t) => io.observe(t));
}

function initNavSpy() {
  const links = $$(".nav-links a, .mobile-nav-sheet a");
  if (!links.length || !("IntersectionObserver" in window)) return;

  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        const id = e.target.id;
        links.forEach((l) => {
          const on = l.getAttribute("href") === `#${id}`;
          l.classList.toggle("active", on);
          if (on) l.setAttribute("aria-current", "true");
          else l.removeAttribute("aria-current");
        });
      }),
    { rootMargin: "-42% 0px -54% 0px" }
  );

  $$("header, main > section").forEach((s) => io.observe(s));
}

function initScrollFx() {
  const bar = $("#scrollProgress");
  const nav = $("#navContainer");
  const topBtn = $("#scrollToTop");
  const ring = $("#scrollRingFill");
  const lane = $("#memoryLane");
  const memItems = lane ? $$(".memory-item", lane) : [];
  const ringCirc = 2 * Math.PI * 22;

  let fill = null;
  let heart = null;
  if (lane) {
    fill = document.createElement("div");
    fill.className = "lane-fill";
    fill.setAttribute("aria-hidden", "true");
    lane.appendChild(fill);

    heart = document.createElement("div");
    heart.className = "lane-heart";
    heart.setAttribute("aria-hidden", "true");
    heart.textContent = "\u2665";
    lane.appendChild(heart);
  }

  let busy = false;
  const update = () => {
    busy = false;
    const y = Math.max(0, scrollY);
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const pct = Math.min(1, y / max);

    if (bar) bar.style.transform = `scaleX(${pct})`;
    if (nav) nav.classList.toggle("scrolled", y > 24);
    if (topBtn) topBtn.classList.toggle("active", y > 320);
    if (ring) ring.style.strokeDashoffset = (ringCirc * (1 - pct)).toFixed(2);

    if (fill && lane) {
      const r = lane.getBoundingClientRect();
      const triggerY = innerHeight * 0.56;
      const p = Math.min(1, Math.max(0, (triggerY - r.top) / Math.max(1, r.height)));
      fill.style.transform = `scaleY(${p})`;
      heart.style.translate = `0 ${(p * r.height).toFixed(1)}px`;
      heart.style.opacity = p > 0.005 && p < 0.995 ? "1" : "0";
      memItems.forEach((item) => {
        const ir = item.getBoundingClientRect();
        item.classList.toggle("reached", ir.top + 38 <= triggerY);
      });
    }
  };

  addEventListener(
    "scroll",
    () => {
      if (!busy) {
        busy = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
  addEventListener("resize", update, { passive: true });
  if (topBtn) {
    topBtn.addEventListener("click", () => scrollTo({ top: 0, behavior: REDUCE ? "auto" : "smooth" }));
  }
  update();
}

/* ---------- bootstrap ---------- */
document.addEventListener("DOMContentLoaded", () => {
  [
    initIntro,
    initThemeToggle,
    initMobileNav,
    initPolaroidDeck,
    initGiftVault,
    initLoveLock,
    initLoveLetter,
    initKeepsakeJar,
    initCountdown,
    initStats,
    initReveal,
    initPopups,
    initGalleryAndLightbox,
    initHeartSender,
    initScrollFx,
    initNavSpy,
    initCustomCursor,
    initMagneticButtons,
    initCardSpotlight,
  ].forEach(safe);

  safe(function music() {
    if (document.readyState === "complete") initMusicPlayer();
    else addEventListener("load", () => safe(initMusicPlayer), { once: true });
  });

  (window.requestIdleCallback || ((f) => setTimeout(f, 180)))(() => {
    safe(initPetalCanvas);
  });
});
