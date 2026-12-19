const $ = id => document.getElementById(id);
const el = (tag, props = {}) => Object.assign(document.createElement(tag), props);
const CATS = { all: "All", creature: "Creatures & bosses", mob: "Mobs & animals", player: "Player forms", item: "Items & armor" };
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const V = "?v=2"; // bump when renders change so browsers fetch them again
const url = (m, file) => `assets/${m.slug}/${file}.webp${V}`;
const { cell, cols } = SPRITE;

function drawFrame(ctx, img, frame) {
  ctx.clearRect(0, 0, cell, cell);
  if (img?.complete && img.naturalWidth)
    ctx.drawImage(img, (frame % cols) * cell, Math.floor(frame / cols) * cell, cell, cell, 0, 0, cell, cell);
}
const idleOf = m => m.animations.find(a => a.id === "idle");

/* ---------- contact ---------- */
document.querySelectorAll("[data-name]").forEach(e => e.textContent = CONTACT.name);
document.querySelectorAll("[data-discord]").forEach(e => e.textContent = CONTACT.discord);
for (const l of CONTACT.links) $("contact-links").append(el("a", { className: "btn primary", href: l.url, textContent: l.label, target: "_blank", rel: "noopener" }));

let toastTimer;
function toast(text) {
  // a modal dialog sits above the page, so the toast has to live inside it
  ($("viewer").open ? $("viewer") : document.body).append($("toast"));
  $("toast").textContent = text;
  $("toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").classList.remove("show"), 2600);
}
async function copy(text, done) {
  try { await navigator.clipboard.writeText(text); toast(done); }
  catch { toast(`Couldn't copy. My Discord is ${CONTACT.discord}`); }
}
document.querySelectorAll("[data-copy-user]").forEach(b => b.onclick = () => copy(CONTACT.discord, `Copied "${CONTACT.discord}" — add me on Discord!`));

/* ---------- request builder ---------- */
const PRICES = { simple: "$3 – $6", medium: "$8 – $15", complex: "$15 – $25" };
const form = $("form");
let reference = "";
function buildMessage() {
  const d = new FormData(form);
  const idea = d.get("idea").trim();
  $("estimate").textContent = PRICES[d.get("type")];
  $("tex-warn").hidden = d.get("tex") !== "larger";
  $("message").textContent = [
    `Hi ${CONTACT.name}! I'd like to commission a model.`,
    `• Type: ${d.get("type")} (${PRICES[d.get("type")]})`,
    `• Animations: ${d.get("anim")}`,
    `• Texture: ${d.get("tex")}`,
    reference && `• Similar to: ${reference}`,
    idea && `• Idea: ${idea}`
  ].filter(Boolean).join("\n");
}
form.oninput = buildMessage;
form.onsubmit = e => e.preventDefault();
$("copy-message").onclick = () => copy($("message").textContent, "Message copied — paste it in my DM!");
document.querySelectorAll("[data-type]").forEach(a => a.onclick = () => {
  form.elements.type.value = a.dataset.type; reference = ""; buildMessage();
});
buildMessage();

/* ---------- portfolio grid ---------- */
let hover = null; // card currently playing its idle animation
function card(m) {
  const b = el("button", { className: "card" });
  const thumb = el("span", { className: "thumb" });
  thumb.append(el("img", { src: url(m, "cover"), alt: m.name, loading: "lazy" }));
  const s = el("span", { className: "info", textContent: m.name });
  s.append(el("small", { textContent: [m.animations.length ? `${m.totalAnimations} animations` : "Model & texture", m.note && "Fan art"].filter(Boolean).join(" · ") }));
  b.append(thumb, s);
  b.onclick = () => { location.hash = m.slug; };
  b.dataset.cat = m.category;
  const idle = idleOf(m);
  if (idle && !calm) {
    let canvas, img;
    b.onpointerenter = e => {
      if (e.pointerType !== "mouse") return;
      if (!canvas) {
        canvas = el("canvas", { width: cell, height: cell });
        img = el("img", { src: url(m, "anim-idle") });
        img.hidden = true;
        thumb.append(canvas);
      }
      hover = { thumb, ctx: canvas.getContext("2d"), img, clip: idle, start: performance.now() };
      canvas.hidden = false;
    };
    b.onpointerleave = () => {
      thumb.classList.remove("live");
      if (canvas) canvas.hidden = true;
      hover = null;
    };
  }
  return b;
}
$("grid").append(...MODELS.map(card));
$("f-models").textContent = MODELS.length;

for (const [key, label] of Object.entries(CATS)) {
  const b = el("button", { textContent: label });
  b.append(el("small", { textContent: MODELS.filter(m => key === "all" || m.category === key).length }));
  b.setAttribute("aria-pressed", key === "all");
  b.onclick = () => {
    for (const o of $("filters").children) o.setAttribute("aria-pressed", o === b);
    for (const c of $("grid").children) c.hidden = key !== "all" && c.dataset.cat !== key;
  };
  $("filters").append(b);
}

/* ---------- hero showcase ---------- */
const FEATURED = ["mothok", "diamondhead", "sebosum", "fourarms", "lumishrew"].map(s => MODELS.find(m => m.slug === s)).filter(m => m && idleOf(m));
const showCtx = $("show-canvas").getContext("2d");
let show = null, showIndex = 0;
function feature(i) {
  const m = FEATURED[i];
  const img = new Image();
  img.onload = () => {
    show = { m, img, clip: idleOf(m), start: performance.now() };
    $("show-label").textContent = `${m.name} · click to open`;
    $("show-canvas").style.opacity = 1;
    drawFrame(showCtx, img, 0);
  };
  img.src = url(m, "anim-idle");
}
feature(0);
if (!calm) setInterval(() => {
  if (document.hidden || scrollY > innerHeight || $("viewer").open) return;
  $("show-canvas").style.opacity = 0;
  setTimeout(() => feature(showIndex = (showIndex + 1) % FEATURED.length), 350);
}, 6000);
$("showcase").onclick = () => { location.hash = (show?.m || FEATURED[0]).slug; };

/* ---------- viewer ---------- */
const ctx = $("canvas").getContext("2d");
let model, clip, sheet, frame = 0, pos = 0, playing = false, last = 0, acc = 0;
const fps = c => c.turn ? 8 : c.frames / c.length;

function draw() {
  drawFrame(ctx, sheet, frame);
  $("scrub").value = frame;
}
function setPlaying(p) { playing = p; acc = 0; $("play").textContent = p ? "❚❚" : "▶"; }
function press(button) {
  for (const b of document.querySelectorAll(".chips button")) b.setAttribute("aria-pressed", b === button);
}
function showStill(view, button) {
  press(button); setPlaying(false);
  $("still").src = url(model, view);
  $("still").alt = `${model.name}, ${view} view`;
  $("still").hidden = false;
  $("canvas").hidden = $("loading").hidden = $("hint").hidden = true;
  document.querySelector(".controls").style.visibility = "hidden";
}
function showClip(c, button) {
  press(button);
  clip = c; frame = pos = 0; setPlaying(!calm);
  $("still").hidden = true; $("canvas").hidden = false;
  $("hint").hidden = !c.turn;
  $("canvas").classList.toggle("drag", !!c.turn);
  document.querySelector(".controls").style.visibility = "visible";
  $("scrub").max = c.frames - 1;
  const img = sheet = new Image();
  $("loading").hidden = false; $("loading").textContent = "Loading…";
  img.onload = () => { if (sheet === img) { $("loading").hidden = true; draw(); } };
  img.onerror = () => { if (sheet === img) $("loading").textContent = "Could not load this animation."; };
  img.src = url(model, c.file);
  draw();
}
function chip(label, action) {
  const b = el("button", { textContent: label });
  b.onclick = () => action(b);
  return b;
}
function open(m) {
  model = m;
  $("v-name").textContent = m.name;
  $("v-meta").textContent = [`${m.cubes} cubes`, `${m.texture} texture`, m.totalAnimations && `${m.totalAnimations} animations` + (m.totalAnimations > m.animations.length ? ` (${m.animations.length} shown)` : ""), m.note].filter(Boolean).join(" · ");
  const turn = chip("360°", b => showClip({ turn: true, file: "turn", frames: 36, loop: true }, b));
  $("v-views").replaceChildren(turn, ...["cover", "front", "side", "back", "top"].map(v =>
    chip(v === "cover" ? "3/4" : v[0].toUpperCase() + v.slice(1), b => showStill(v, b))));
  $("v-anims").replaceChildren(...m.animations.map(a => chip(a.label, b => showClip({ ...a, file: `anim-${a.id}` }, b))));
  $("v-anim-wrap").hidden = !m.animations.length;
  if (!$("viewer").open) $("viewer").showModal();
  turn.click();
}
// previous / next stay inside the current filter
function step(dir) {
  const visible = MODELS.filter((_, i) => !$("grid").children[i].hidden);
  const list = visible.includes(model) ? visible : MODELS;
  const next = list[(list.indexOf(model) + dir + list.length) % list.length];
  history.replaceState(null, "", "#" + next.slug);
  open(next);
}

function tick(now) {
  const dt = Math.min((now - last) / 1000, 0.25); last = now;
  if (playing && $("viewer").open && sheet?.complete) {
    acc += dt * fps(clip) * Number($("speed").value);
    if (acc >= 1) {
      // one-shot animations hold the last pose for a moment, then replay
      const span = clip.frames + (clip.loop ? 0 : Math.round(fps(clip) * 0.8));
      pos = (pos + Math.floor(acc)) % span; acc %= 1;
      frame = Math.min(pos, clip.frames - 1);
      draw();
    }
  }
  const loop = (target, context) => {
    const n = Math.floor((now - target.start) / 1000 * fps(target.clip));
    drawFrame(context, target.img, Math.max(0, n) % target.clip.frames);
  };
  if (hover?.img.complete && hover.img.naturalWidth) { hover.thumb.classList.add("live"); loop(hover, hover.ctx); }
  if (show && !calm && !$("viewer").open) loop(show, showCtx);
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

$("play").onclick = () => setPlaying(!playing);
$("scrub").oninput = e => { setPlaying(false); frame = pos = Number(e.target.value); draw(); };

let dragX = null, dragFrame = 0;
$("canvas").onpointerdown = e => {
  if (!clip?.turn) return;
  setPlaying(false); dragX = e.clientX; dragFrame = frame;
  $("canvas").setPointerCapture(e.pointerId);
};
$("canvas").onpointermove = e => {
  if (dragX === null) return;
  frame = pos = (((dragFrame - Math.round((e.clientX - dragX) / 10)) % 36) + 36) % 36;
  draw();
};
$("canvas").onpointerup = $("canvas").onpointercancel = () => { dragX = null; };

$("v-prev").onclick = () => step(-1);
$("v-next").onclick = () => step(1);
$("v-request").onclick = () => {
  reference = model.name;
  form.elements.type.value = { item: "simple", mob: "medium" }[model.category] || "complex";
  form.elements.anim.value = model.animations.length ? "yes" : "no";
  buildMessage();
  $("viewer").close();
  location.hash = "request";
};
addEventListener("keydown", e => {
  if (!$("viewer").open || /INPUT|SELECT/.test(e.target.tagName)) return;
  if (e.key === "ArrowLeft") step(-1);
  if (e.key === "ArrowRight") step(1);
});

function route() {
  const m = MODELS.find(x => x.slug === location.hash.slice(1));
  if (m) open(m); else if ($("viewer").open) $("viewer").close();
}
addEventListener("hashchange", route);
$("v-close").onclick = () => $("viewer").close();
$("viewer").onclick = e => { if (e.target === $("viewer")) $("viewer").close(); };
$("viewer").onclose = () => {
  setPlaying(false);
  if (MODELS.some(x => x.slug === location.hash.slice(1))) history.replaceState(null, "", location.pathname + location.search + "#work");
};
route();

/* ---------- reveal on scroll + active section in the menu ---------- */
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const reveal = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("seen"); reveal.unobserve(e.target); }
  }), { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".reveal").forEach(s => reveal.observe(s));
  const links = [...document.querySelectorAll(".topbar nav a")];
  const spy = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle("on", a.hash === "#" + e.target.id));
  }), { rootMargin: "-30% 0px -60% 0px" });
  document.querySelectorAll("main section").forEach(s => spy.observe(s));
}
