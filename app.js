const $ = id => document.getElementById(id);
const el = (tag, props = {}) => Object.assign(document.createElement(tag), props);
const CATS = { all: "All", creature: "Creatures & bosses", mob: "Mobs & animals", player: "Player forms", item: "Items & armor" };

function card(m) {
  const b = el("button", { className: "card" });
  b.append(el("img", { src: `assets/${m.slug}/cover.webp`, alt: m.name, loading: "lazy" }));
  const s = el("span", { textContent: m.name });
  const n = m.animations.length;
  s.append(el("small", { textContent: [n ? `${m.totalAnimations} animations` : "Model & texture", m.note && "Fan art"].filter(Boolean).join(" · ") }));
  b.append(s);
  b.onclick = () => { location.hash = m.slug; };
  b.dataset.cat = m.category;
  return b;
}
$("grid").append(...MODELS.map(card));

for (const [key, label] of Object.entries(CATS)) {
  const b = el("button", { textContent: label });
  b.setAttribute("aria-pressed", key === "all");
  b.onclick = () => {
    for (const o of $("filters").children) o.setAttribute("aria-pressed", o === b);
    for (const c of $("grid").children) c.hidden = key !== "all" && c.dataset.cat !== key;
  };
  $("filters").append(b);
}

if (CONTACT.discord) $("contact-text").textContent = `Discord: ${CONTACT.discord} — we can talk about your idea and check out examples of my past work.`;
for (const l of CONTACT.links) $("contact-links").append(el("a", { className: "btn primary", href: l.url, textContent: l.label, target: "_blank", rel: "noopener" }));

/* ---------- viewer ---------- */
const ctx = $("canvas").getContext("2d");
let model, clip, sheet, frame = 0, pos = 0, playing = false, last = 0, acc = 0;
const fps = () => clip.turn ? 8 : clip.frames / clip.length;

function draw() {
  const { cell, cols } = SPRITE;
  ctx.clearRect(0, 0, cell, cell);
  if (!sheet?.complete || !sheet.naturalWidth) return;
  ctx.drawImage(sheet, (frame % cols) * cell, Math.floor(frame / cols) * cell, cell, cell, 0, 0, cell, cell);
  $("scrub").value = frame;
}
function setPlaying(p) { playing = p; acc = 0; $("play").textContent = p ? "❚❚" : "▶"; }
function press(button) {
  for (const b of document.querySelectorAll(".chips button")) b.setAttribute("aria-pressed", b === button);
}
function showStill(view, button) {
  press(button); setPlaying(false);
  $("still").src = `assets/${model.slug}/${view}.webp`;
  $("still").alt = `${model.name}, ${view} view`;
  $("still").hidden = false; $("canvas").hidden = true; $("loading").hidden = true;
  document.querySelector(".controls").style.visibility = "hidden";
}
function showClip(c, button) {
  press(button);
  clip = c; frame = pos = 0; setPlaying(true);
  $("still").hidden = true; $("canvas").hidden = false;
  $("canvas").classList.toggle("drag", !!c.turn);
  document.querySelector(".controls").style.visibility = "visible";
  $("scrub").max = c.frames - 1;
  const img = sheet = new Image();
  $("loading").hidden = false; $("loading").textContent = "Loading…";
  img.onload = () => { if (sheet === img) { $("loading").hidden = true; draw(); } };
  img.onerror = () => { if (sheet === img) $("loading").textContent = "Could not load this animation."; };
  img.src = `assets/${model.slug}/${c.file}.webp`;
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

function tick(now) {
  const dt = Math.min((now - last) / 1000, 0.25); last = now;
  if (playing && $("viewer").open && sheet?.complete) {
    acc += dt * fps() * Number($("speed").value);
    if (acc >= 1) {
      // one-shot animations hold the last pose for a moment, then replay
      const span = clip.frames + (clip.loop ? 0 : Math.round(fps() * 0.8));
      pos = (pos + Math.floor(acc)) % span; acc %= 1;
      frame = Math.min(pos, clip.frames - 1);
      draw();
    }
  }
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
  frame = (((dragFrame - Math.round((e.clientX - dragX) / 10)) % 36) + 36) % 36;
  pos = frame; draw();
};
$("canvas").onpointerup = $("canvas").onpointercancel = () => { dragX = null; };

function route() {
  const m = MODELS.find(x => x.slug === location.hash.slice(1));
  if (m) open(m); else if ($("viewer").open) $("viewer").close();
}
addEventListener("hashchange", route);
$("v-close").onclick = () => $("viewer").close();
$("viewer").onclick = e => { if (e.target === $("viewer")) $("viewer").close(); };
$("viewer").onclose = () => {
  setPlaying(false);
  if (MODELS.some(x => x.slug === location.hash.slice(1))) history.replaceState(null, "", location.pathname + "#work");
};
route();
