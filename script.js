/* ============================================================
   JOGOS ZERADOS EM 2026 — renderização
   Consome os dados de games.js (const GAMES_DATA)
   ============================================================ */

/* ---- tier colors (hex, usado nos placeholders gerados) ---- */
const TIER = {
  gold:   "#ffc93c",
  purple: "#a855f7",
  blue:   "#3b9bff",
  green:  "#3ecf6e",
  orange: "#ff9f2e",
  red:    "#ff4d4d",
  teal:   "#2dd4bf",
  lightgreen: "#7be08a",
};

/* ---- configuração de cada seção (ordem de exibição) ---- */
const TIER_CONFIG = [
  { key: "gold",   badge: "10,0",         icon: "👑", title: "Melhores Notas", subtitle: "Os jogos que mais se destacaram em 2026", grid: "gold" },
  { key: "purple", badge: "9,5+",         icon: "✨", title: "Excelentes",     subtitle: "Avaliações acima da média. Jogos incríveis!", grid: "purple" },
  { key: "blue",   badge: "8,0 – 9,0",    icon: "💎", title: "8,0 – 9,0",      subtitle: "Jogos muito bons", grid: "blue" },
  { key: "green",  badge: "7,0 – 7,9",    icon: "🍀", title: "7,0 – 7,9",      subtitle: "Bons jogos, valeram a pena", grid: "green" },
  { key: "orange", badge: "Abaixo de 7,0", icon: "⚠️", title: "Abaixo de 7,0",  subtitle: "Jogos que não conseguiram se destacar", grid: "orange" },
];

/* ---- dados ---- */
const GAMES = (typeof GAMES_DATA !== "undefined" && Array.isArray(GAMES_DATA))
  ? GAMES_DATA
  : [];

/* ---- sidebar ---- */
const DISTRIBUTION = [
  { label: "90 – 100", count: 6,  color: TIER.teal },
  { label: "80 – 89",  count: 21, color: TIER.green },
  { label: "70 – 79",  count: 22, color: TIER.lightgreen },
  { label: "60 – 69",  count: 4,  color: TIER.orange },
  { label: "0 – 59",   count: 1,  color: TIER.red },
];

/* ---- helpers ---- */
function hexA(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return `rgba(${r},${g},${b},${a})`;
}

function coverGradient(color, i) {
  const variants = [
    `linear-gradient(155deg, ${hexA(color, 0.45)} 0%, #0d1122 48%, ${hexA(color, 0.12)} 100%)`,
    `linear-gradient(135deg, #0d1122 0%, ${hexA(color, 0.35)} 55%, #0d1122 100%)`,
    `radial-gradient(circle at 72% 18%, ${hexA(color, 0.5)}, #0d1122 66%)`,
    `linear-gradient(200deg, ${hexA(color, 0.22)} 0%, #0d1122 60%, ${hexA(color, 0.4)} 100%)`,
  ];
  return variants[i % variants.length];
}

function initials(name) {
  return name
    .split(/\s+/)
    .filter((w) => !/^[+\d()&–-]+$/.test(w))
    .slice(0, 2)
    .map((w) => w.charAt(0).toUpperCase())
    .join("");
}

/* ============================================================
   SEÇÕES DE JOGOS
   ============================================================ */
function renderSections() {
  const root = document.getElementById("sections");
  root.innerHTML = "";

  if (!GAMES.length) {
    root.innerHTML =
      '<div class="section"><p style="color:var(--text-dim)">⚠️ Dados não carregados — verifique se games.js foi incluído antes de script.js.</p></div>';
    return;
  }

  TIER_CONFIG.forEach((cfg) => {
    const games = GAMES.filter((g) => g.tier === cfg.key);
    if (!games.length) return;

    const color = TIER[cfg.key];
    const el = document.createElement("section");
    el.className = `section section--${cfg.key} reveal`;

    el.innerHTML = `
      <div class="section__badge badge badge--${cfg.key}">
        <div class="badge__score">${cfg.badge}</div>
        <div class="badge__stars">★★★★★</div>
      </div>
      <div class="section__body">
        <div class="section__head">
          <span class="section__icon">${cfg.icon}</span>
          <div>
            <h2 class="section__title">${cfg.title}</h2>
            <p class="section__subtitle">${cfg.subtitle}</p>
          </div>
          <span class="section__count">${games.length} jogos</span>
        </div>
        <div class="grid grid--${cfg.grid}"></div>
      </div>
    `;

    const grid = el.querySelector(".grid");
    games.forEach((game, i) => {
      const card = document.createElement("article");
      card.className = "card" + (game.lowest ? " card--lowest" : "");
      card.innerHTML = `
        <div class="card__cover" style="--cover-bg:${coverGradient(color, i)}">
          <span class="card__letter">${game.name.charAt(0).toUpperCase()}</span>
          ${game.cover ? `<img class="card__img" src="${game.cover}" alt="${game.name}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()" />` : ""}
          <span class="card__score">${game.score}</span>
        </div>
        <div class="card__name">${game.name}</div>
      `;
      grid.appendChild(card);
    });

    root.appendChild(el);
  });
}

/* ============================================================
   SIDEBAR
   ============================================================ */
function renderChart() {
  const chart = document.getElementById("chart");
  const max = Math.max(...DISTRIBUTION.map((d) => d.count));

  DISTRIBUTION.forEach((d) => {
    const row = document.createElement("div");
    row.className = "chart__row";
    row.innerHTML = `
      <span class="chart__label">${d.label}</span>
      <div class="chart__track"><div class="chart__bar" style="--bar-color:${d.color}"></div></div>
      <span class="chart__val">${d.count}</span>
    `;
    row.dataset.width = ((d.count / max) * 100).toFixed(1);
    chart.appendChild(row);
  });
}

function renderTop5() {
  const list = document.getElementById("top5");
  const top = [...GAMES].sort((a, b) => b.score - a.score).slice(0, 5);

  top.forEach((g, i) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span class="top5__rank">${i + 1}</span>
      <span class="top5__thumb" style="background:${coverGradient(TIER.gold, i)}">
        ${initials(g.name)}
        ${g.cover ? `<img src="${g.cover}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()" />` : ""}
      </span>
      <span class="top5__meta"><span class="top5__name">${g.name}</span></span>
      <span class="top5__score">${g.score}</span>
    `;
    list.appendChild(li);
  });
}

function renderReplayCover() {
  const box = document.getElementById("replay-cover");
  const game = GAMES.find((g) => g.id === "alan-wake-2");
  if (box && game && game.cover) {
    const img = document.createElement("img");
    img.src = game.cover;
    img.alt = game.name;
    img.loading = "lazy";
    img.decoding = "async";
    img.referrerPolicy = "no-referrer";
    img.onerror = () => img.remove();
    box.appendChild(img);
  }
}

/* ============================================================
   ANIMAÇÕES
   ============================================================ */
function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          observer.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

function initChartAnimation() {
  const chart = document.getElementById("chart");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        chart.querySelectorAll(".chart__bar").forEach((bar) => {
          const row = bar.closest(".chart__row");
          bar.style.width = row.dataset.width + "%";
        });
        observer.unobserve(chart);
      });
    },
    { threshold: 0.4 }
  );
  observer.observe(chart);
}

/* ---- boot ---- */
renderSections();
renderChart();
renderTop5();
renderReplayCover();
initReveal();
initChartAnimation();

/* ============================================================
   RICK ROLL — modal de cookies + takeover do vídeo
   O clique em "Aceitar" é o gesto do usuário: ele destrava o
   áudio (autoplay com som), e 10s depois o vídeo toma a tela.
   ============================================================ */
function initRickroll() {
  const modal = document.getElementById("cookie-modal");
  const btn = document.getElementById("accept-cookies");
  const overlay = document.getElementById("rr-overlay");
  const video = document.getElementById("rr-video");

  if (!modal || !btn || !overlay || !video) return;

  // garantia extra: o vídeo sempre repete
  video.loop = true;

  btn.addEventListener("click", () => {
    const delay = Number(overlay.dataset.delay) || 10000;

    // destrava o áudio com o gesto do clique: toca em silêncio
    // (volume 0, sem muted) para o navegador autorizar som depois
    video.volume = 0;
    video.muted = false;
    const warmup = video.play();
    if (warmup && warmup.catch) warmup.catch(() => {});

    // fecha o modal — a página volta ao normal
    modal.classList.add("modal-backdrop--hidden");
    document.body.classList.remove("modal-open");

    // depois de N segundos: o vídeo toma conta da tela, com som, do início
    setTimeout(() => {
      try { video.currentTime = 0; } catch (e) {}
      video.volume = 1;
      video.muted = false;
      const play = video.play();
      if (play && play.catch) play.catch(() => {});
      overlay.classList.add("rr-overlay--active");
      try {
        const fs = document.documentElement.requestFullscreen;
        if (fs) document.documentElement.requestFullscreen().catch(() => {});
      } catch (e) {}
    }, delay);
  });

  // trava o scroll enquanto o modal estiver aberto
  document.body.classList.add("modal-open");
}

initRickroll();
