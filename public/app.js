const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const icon = (id) => '<svg aria-hidden="true"><use href="#' + id + '"/></svg>';
const num = (i) => String(i + 1).padStart(2, "0");
const gallery = $("#gallery"),
  home = $("#home"),
  detail = $("#project"),
  viewer = $("#viewer"),
  startTitle = document.title;

const imageFiles = {
  iconres: "a/iconres.webp",
  research: "a/research.webp",
  award: "a/readlr-iconres-award.jpg",
  ...projectMedia,
};
const isClip = (file) => /\.(mp4|webm)$/i.test(file);
const blank = (cls = "") => '<span aria-hidden="true" class="empty ' + cls + '"></span>';
function asset(key, alt = "", cls = "", lazy = true) {
  const file = imageFiles[key];
  if (!file) return cls === "flank" ? blank(cls) : "";
  if (isClip(file))
    return (
      '<video playsinline muted preload="metadata" ' +
      (alt ? "controls" : "") +
      ' class="' +
      cls +
      '" aria-label="' +
      alt +
      '" src="' +
      file +
      '#t=0.1"></video>'
    );
  return (
    '<img src="' +
    file +
    '" alt="' +
    alt +
    '" class="' +
    cls +
    '" ' +
    (lazy ? 'loading="lazy"' : "") +
    ' decoding="async" draggable="false">'
  );
}
const prefersStill = matchMedia("(prefers-reduced-motion: reduce)");
const sceneInfo = {
  readlr: {
    type: "Learning platform",
    copy: "I built the reading world for a phonics app with ten illustrated books. We studied how 32 first graders used it in Cebu City.",
    labels: ["Reading world", "Book carousel", "Word building"],
  },
  yonder: {
    type: "Travel planner",
    copy: "A trip planner for Filipino travelers. I designed boarding passes that open into daily plans, shared peso budgets and a photo journal.",
    labels: ["Timeline", "Tripboard", "Map", "Landing page", "Your trips"],
  },
  navu: {
    type: "Campus wayfinding",
    copy: "Our campus map couldn’t search for a room. I used findings from 59 survey responses to design a route from a class schedule to the right door.",
    labels: ["NavAR prototype", "Turn right", "Library", "Route planning", "Straight ahead"],
  },
  hangout: {
    type: "Events on web & Android",
    copy: "I designed matching web and Android flows for guests reserving a spot and hosts reviewing payments and checking people in.",
    labels: ["Home", "Event details", "Payment reviews"],
  },
  lexicon: {
    type: "Mobile UI & branding",
    copy: "I designed a hotel identity in teal and gold, carried it into a mobile booking prototype and made a 31-second pitch.",
    labels: ["Hotel", "Choose dates", "Room selection"],
  },
  harborhop: {
    type: "Ferry booking",
    copy: "I built both sides of our ferry app, from comparing Barkota sailings to managing bookings.",
    labels: ["Sailings", "Dashboard"],
  },
  brlo: {
    type: "Promotional website",
    copy: "A searchable directory of student businesses for the Business Registration & Licensing Office simulation.",
    labels: ["Landing page", "About", "Registry"],
  },
  routago: {
    type: "Conversational UI",
    copy: "I designed how our Cebu jeepney assistant shows riders where to board, transfer and get off.",
    labels: ["Chat", "Route Explorer"],
  },
  sharehub: {
    type: "Scrum Master",
    copy: "As Scrum Master, I tracked blockers and guided a student lending portal through five sprints.",
    labels: ["Sprint log", "Sign-in screen"],
  },
  studysync: {
    type: "My first Android project",
    copy: "We built a Kotlin planner that counts down to the next class, tracks assignment steps and keeps a photo journal.",
    labels: studyScreens.map((s) => s.label),
  },
};
const mediaSets = {
  readlr: ["rd1", "read3", "read6"],
  yonder: ["yon1", "yon3", "yon2", "yon4", "yon5"],
  navu: ["walk", "nav8", "nav2", "nav3", "nav7"],
  hangout: ["hang6", "hang7", "hang5"],
  lexicon: ["lex1", "lex3", "lex4"],
  harborhop: ["ferry1", "ferry2"],
  brlo: ["brlo1", "brlo3", "brlo2"],
  routago: ["route2", "route4"],
  sharehub: ["standup", "shareAccess"],
  studysync: studyScreens.map((s) => s.key),
};
const awardBadge = `<span class="honor"><svg viewBox="0 0 24 24"><path d="M7 3h10v5c0 8-10 8-10 0zm0 2H3q0 6 5 6m9-6h4q0 6-5 6m-4 3v6m-5 1h10"/></svg>ICONRES 2026 · Presenter &amp; team award</span>`;
const frame = (content, cls) => `<span class="hardware ${cls}"><span class="panel">${content}</span></span>`;
function sceneArt(id, i = 0) {
  const set = mediaSets[id] || [],
    n = set.length;
  const img = (j = 0) => asset(set[(i + j + n) % n]) || blank();
  switch (id) {
    case "readlr":
      return frame(img(), "tablet") + (i === 0 ? asset("milo", "", "milo") : "");
    case "yonder":
      return frame(img(), "laptop") + '<span class="base"></span>';
    case "navu":
    case "lexicon":
      return [-1, 1, 0]
        .map((j) => frame(img(j), "mobile " + (j === 0 ? "front" : j < 0 ? "left" : "right")))
        .join("");
    case "hangout":
      return frame(asset(i === 1 ? "hang3" : "hang1"), "browser") + frame(img(), "mobile");
    case "brlo":
    case "harborhop":
    case "routago":
      return frame(img(), "browser") + (id === "routago" ? asset("route1", "", "marker") : "");
    case "sharehub":
      return i === 0
        ? sprintPreview()
        : frame(asset("shareAccess", "ShareHub sign-in screen for CIT-U students"), "browser");
    case "studysync":
      return frame(img(1), "mobile rear") + frame(img(), "mobile front");
  }
}
function scene(p, i) {
  const c = sceneInfo[p.id],
    major = i < 4;
  const available = mediaSets[p.id].map((key, k) => (imageFiles[key] ? k : -1)).filter((k) => k >= 0);
  if (p.id === "hangout") {
    if (imageFiles.hang1 && !available.includes(0)) available.push(0);
    if (imageFiles.hang3 && !available.includes(1)) available.push(1);
  }
  const first = available[0] ?? 0;
  const canCycle = available.length > 1 && p.id !== "sharehub";
  const label = p.id === "sharehub" ? "" : ` aria-label="View ${p.name}"`;
  const media = `<div class="media"><div class="tilt"><div class="pieces">${sceneArt(p.id, first)}</div></div></div>`;
  const slider =
    available.length > 1
      ? `<div class="pager"><button aria-label="Previous ${p.name} preview" data-slide="-1">${icon("right")}</button><span aria-live="polite">${c.labels[first]}</span><button aria-label="Next ${p.name} preview" data-slide="1">${icon("right")}</button></div>`
      : "";
  return `<section class="show ${p.id} ${major ? "feature" : "minor"}" data-name="${p.id}" data-frames="${available.join(",")}" style="--hue:${p.tint}" aria-label="${p.name}">
  <div class="sticky">
    <div class="stage-inner">
    <div class="visual">${canCycle ? `<button class="swap" aria-label="Cycle ${p.name} screens" data-slide="1">${media}</button>` : `<a href="#project/${p.id}"${label}>${media}</a>`}${slider}</div>
    <div class="words">
      <span class="micro"><b>${num(i)}</b> / ${c.type}</span>
      <h3>${p.name}</h3><p>${c.copy}</p>${i === 0 ? awardBadge : ""}
      <a class="card button glass" href="#project/${p.id}" aria-label="Explore project · ${p.name}"><span>Explore project</span>${icon("ne")}</a>
    </div>
    </div>
  </div>
 </section>`;
}
gallery.innerHTML = projects.map(scene).join("");
const shows = $$(".show");
shows.forEach((el) => {
  const id = el.dataset.name,
    labels = sceneInfo[id].labels,
    available = el.dataset.frames.split(",").map(Number);
  let i = 0;
  $$("[data-slide]", el).forEach(
    (btn) =>
      (btn.onclick = () => {
        i = (i + Number(btn.dataset.slide) + available.length) % available.length;
        const pieces = $(".pieces", el);
        $$("video", pieces).forEach((video) => clipObserver.unobserve(video));
        pieces.innerHTML = sceneArt(id, available[i]);
        $(".pager span", el).textContent = labels[available[i]];
        watchClips(pieces);
        if (!stopped())
          pieces.animate(
            [
              {
                opacity: 0.4,
                transform: "translate3d(0,15px,-80px) rotateY(" + btn.dataset.slide * 12 + "deg)",
              },
              { opacity: 1, transform: "none" },
            ],
            { duration: 540, easing: "cubic-bezier(.2,.75,.23,1)" },
          );
      }),
  );
  const media = $(".visual", el);
  media.onpointermove = (e) => {
    if (stopped() || e.pointerType !== "mouse") return;
    const r = media.getBoundingClientRect();
    media.style.setProperty("--x", ((e.clientX - r.left) / r.width - 0.5) * 14 + "deg");
    media.style.setProperty("--y", (0.5 - (e.clientY - r.top) / r.height) * 12 + "deg");
  };
  media.onpointerleave = () => {
    media.style.removeProperty("--x");
    media.style.removeProperty("--y");
  };
});
const layoutButtons = $$("[data-layout]");
layoutButtons.forEach(
  (b) =>
    (b.onclick = () => {
      layoutButtons.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      gallery.classList.toggle("list", b.dataset.layout === "list");
      if (gallery.classList.contains("list")) $$("video", gallery).forEach((v) => v.pause());
      onScroll();
    }),
);
const toggle = $(".hamburger");
function menu(open) {
  $(".header").classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
}
toggle.onclick = () => menu(toggle.getAttribute("aria-expanded") !== "true");
document.addEventListener("click", (e) => {
  if (!toggle.contains(e.target)) menu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    menu(false);
    toggle.focus();
  }
});
let previousHash = "",
  lastCard = null;
function route() {
  if (viewer.open) viewer.close();
  const hash = location.hash,
    i = projects.findIndex((p) => hash === "#project/" + p.id);
  const fromCase = !detail.hidden;
  if (i !== -1) {
    $$("video", home).forEach((v) => v.pause());
    home.hidden = true;
    detail.hidden = false;
    document.title = projects[i].name + " — Dwight Angelo Sabandal";
    lastCard = $('.card[href="' + hash + '"]');
    renderCase(i);
    window.scrollTo({ top: 0, behavior: "instant" });
    detail.tabIndex = -1;
    detail.focus({ preventScroll: true });
    detail.removeAttribute("tabindex");
    if (!stopped())
      detail.animate(
        [
          { opacity: 0.15, transform: "translateY(10px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 400 },
      );
  } else {
    home.hidden = false;
    detail.hidden = true;
    detail.innerHTML = "";
    document.title = startTitle;
    const dest = document.getElementById(hash.slice(1)) || document.body;
    if (fromCase && (hash === "#work" || !hash) && lastCard) {
      lastCard.focus({ preventScroll: true });
      lastCard.closest(".show").scrollIntoView({ block: "center", behavior: "instant" });
    } else if (fromCase || !previousHash) {
      dest.scrollIntoView({ behavior: "instant" });
    }
  }
  previousHash = hash || "#top";
  onScroll();
}
history.scrollRestoration = "manual";
window.addEventListener("hashchange", route);
document.addEventListener("click", (e) => {
  const a = e.target.closest("a");
  if (!a || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
  if (a.hash === "#work" && a.closest("nav")) lastCard = null;
  if (a.hash === "#contact" && !detail.hidden) {
    e.preventDefault();
    $("#contact").scrollIntoView();
  }
  if (a.hash === "#top" && !detail.hidden && a.closest("footer")) {
    e.preventDefault();
    window.scrollTo({ top: 0 });
  }
});
const links = $$("nav a"),
  pause = $(".pause");
const stopped = () => prefersStill.matches || document.body.classList.contains("paused");
pause.onclick = () => {
  const off = document.body.classList.toggle("paused");
  pause.setAttribute("aria-label", off ? "Play animation" : "Pause animation");
  pause.title = pause.getAttribute("aria-label");
  pause.innerHTML = off
    ? '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M7 5v14l11-7z"/></svg>'
    : '<svg viewBox="0 0 24 24"><path d="M8 6v12m8-12v12"/></svg>';
  watchClips(gallery);
  document.dispatchEvent(new Event("motionchange"));
  onScroll();
};
const clamp = (n) => Math.min(1, Math.max(0, n));
function onScroll() {
  const d = document.documentElement,
    top = scrollY,
    h = innerHeight;
  d.style.setProperty("--progress", clamp(top / Math.max(d.scrollHeight - h, 1)));
  document.body.classList.toggle("scrolled", top > 16 || !detail.hidden);
  if (!home.hidden) {
    $(".hero").style.setProperty("--away", stopped() ? 0 : clamp(top / h));
    if (!gallery.classList.contains("list")) {
      const rects = shows.map((s) => s.getBoundingClientRect());
      shows.forEach((s, i) => {
        const r = rects[i];
        if (r.bottom < 0 || r.top > h) return;
        const large = s.classList.contains("feature") && innerWidth > 760;
        const p = stopped() ? 0 : 1 - clamp((h - r.top) / (large ? h * 1.08 : h * 0.75));
        const out = stopped() ? 0 : clamp((h * 0.92 - r.bottom) / (h * 0.94));
        s.style.setProperty("--in", (p * p).toFixed(4));
        s.style.setProperty(
          "--turn",
          stopped()
            ? "0"
            : (clamp((h * 0.39 - r.top) / Math.max(h * 0.8, r.height - h * 0.65)) - 0.5).toFixed(4),
        );
        s.style.setProperty("--out", (out * out).toFixed(4));
      });
    }
  }
  const current = !detail.hidden
    ? links[1]
    : links.filter((a) => $(a.hash).getBoundingClientRect().top < h * 0.34).pop();
  const atFooter = $("#contact").getBoundingClientRect().top < h * 0.65;
  links.forEach((a) => {
    a.classList.toggle("current", a === current && !atFooter);
    if (a === current && !atFooter) a.setAttribute("aria-current", "location");
    else a.removeAttribute("aria-current");
  });
}
let queued = false;
function update() {
  if (!queued) {
    queued = true;
    requestAnimationFrame(() => {
      onScroll();
      queued = false;
    });
  }
}
window.addEventListener("scroll", update, { passive: true });
window.addEventListener("resize", update);
document.addEventListener("toggle", update, true);
// Play only the visible preview. The project page provides full controls.
const clipObserver = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting || stopped() || home.hidden) target.pause();
      else {
        target.muted = true;
        target.loop = true;
        target.play().catch(() => {});
      }
    }
  },
  { threshold: 0.1 },
);
function watchClips(root) {
  $$("video", root).forEach((video) => {
    clipObserver.unobserve(video);
    clipObserver.observe(video);
  });
}
watchClips(gallery);
prefersStill.addEventListener("change", () => {
  watchClips(gallery);
  update();
});
function clock() {
  $("#clock").textContent = new Intl.DateTimeFormat("en-PH", {
    timeZone: "Asia/Manila",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date());
}
clock();
setInterval(clock, 15000);
$("#year").textContent = new Date().getFullYear();
let timeout;
$$(".contact-row").forEach((row) => {
  const link = $("a", row);
  const label = link.protocol === "tel:" ? "Phone number" : "Email";
  $(".copy-contact", row).addEventListener("click", async () => {
    const message = $("#notice");
    try {
      await navigator.clipboard.writeText(link.pathname);
      message.textContent = label + " copied";
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents($("span", link) || link);
      selection.removeAllRanges();
      selection.addRange(range);
      message.textContent = label + " selected. Copy to clipboard.";
    }
    clearTimeout(timeout);
    timeout = setTimeout(() => (message.textContent = ""), 3000);
  });
});
installViewer();
route();
