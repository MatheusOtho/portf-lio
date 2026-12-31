import { plate } from "./art.js";
const $ = (s) => document.querySelector(s),
  all = (s) => Array.from(document.querySelectorAll(s));
const en = document.documentElement.lang === "en",
  t = (pt, eng) => (en ? eng : pt);
const root = document.documentElement;
const preference = matchMedia("(prefers-reduced-motion: reduce)");
const get = (k, store = "localStorage") => {
  try {
    return window[store].getItem(k);
  } catch {
    return null;
  }
};
const save = (k, v, store = "localStorage") => {
  try {
    window[store].setItem(k, v);
  } catch {
    /* private browsing */
  }
};
const sections = all("main section"),
  rail = all("aside a");
let last = scrollY,
  current = 0;
function update() {
  const y = scrollY;
  if (y < 60 || y < last - 3) $("header").classList.remove("away");
  else if (y > last + 3) $("header").classList.add("away");
  last = y;
  current = sections.findLastIndex(
    (s) => s.getBoundingClientRect().top <= innerHeight * 0.45,
  );
  if (y + innerHeight >= root.scrollHeight - 3) current = sections.length - 1;
  rail.forEach((a, j) =>
    j === current
      ? a.setAttribute("aria-current", "location")
      : a.removeAttribute("aria-current"),
  );
  $("#lang").hash = current > 0 ? sections[current].id : "";
  root.dataset.scene = sections[current]?.id || "home";
}
update();
addEventListener("scroll", update, { passive: true });
addEventListener("resize", update);
new ResizeObserver(update).observe($("main"));
$("#lang").onclick = () => {
  document.cookie =
    "lang=" + t("en", "pt") + "; Max-Age=31536000; Path=/; SameSite=Lax";
};
let focus;
function openPanel(id) {
  const dlg = document.getElementById(id);
  const old = $("dialog[open]");
  if (!old) focus = document.activeElement;
  else old.close();
  if (id === "palette") {
    search.value = "";
    search.oninput();
  }
  dlg.showModal();
  dlg.querySelector("input[type=search],form input")?.focus();
}
all("dialog").forEach((d) => {
  d.addEventListener("close", () => {
    if (!$("dialog[open]")) {
      focus?.focus({ preventScroll: true });
      focus = null;
    }
  });
  d.addEventListener("click", (e) => {
    if (e.target.closest('a[href^="#"]')) {
      focus = null;
      d.close();
    }
  });
});
all("[data-open]").forEach(
  (b) => (b.onclick = () => openPanel(b.dataset.open)),
);
all("[data-close]").forEach(
  (b) => (b.onclick = () => b.closest("dialog").close()),
);
const search = $("#palette input");
search.oninput = () =>
  all("#palette a,#palette [data-open]").forEach(
    (a) =>
      (a.hidden = !a.textContent
        .toLowerCase()
        .includes(search.value.toLowerCase())),
  );
search.onkeydown = (e) => {
  if (e.key === "Enter")
    $("#palette a:not([hidden]),#palette [data-open]:not([hidden])")?.click();
};
const commands = [
  "whoami",
  "about",
  "skills",
  "experience",
  "projects",
  "certifications",
  "contact",
  "resume",
  "help",
  "clear",
].filter((x) =>
  x === "projects" ? $("#projects") : x === "resume" ? $(".resume") : true,
);
const log = $("pre");
log.textContent = commands.join(" · ");
$("#terminal form").onsubmit = (e) => {
  e.preventDefault();
  const input = $("#terminal input"),
    word = input.value.trim().toLowerCase();
  input.value = "";
  if (!commands.includes(word))
    log.textContent += "\n" + t("Comando desconhecido", "Unknown command");
  else if (word === "clear") log.textContent = "";
  else if (word === "whoami")
    log.textContent += "\nMatheus Otho · " + $(".hero h3").textContent;
  else if (word === "help") log.textContent += "\n" + commands.join(" · ");
  else if (word === "resume") $(".resume").click();
  else {
    $("#terminal").close();
    focus = null;
    location.hash = word;
  }
  $("#terminal").scrollTop = $("#terminal").scrollHeight;
};
let keys = "";
addEventListener("keydown", (e) => {
  if (e.target.closest("input,select,textarea,[contenteditable]")) return;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    openPanel("palette");
    return;
  }
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  keys = (keys + e.key.replace("Arrow", "").toLowerCase()).slice(-40);
  if (keys.endsWith("upupdowndownleftrightleftrightba")) {
    root.classList.toggle("secret");
    save("secret", String(root.classList.contains("secret")));
    if (!root.classList.contains("still")) {
      const layer = document.createElement("div");
      layer.className = "matrix";
      layer.setAttribute("aria-hidden", "true");
      for (let j = 0; j < 44; j++) {
        const col = document.createElement("span");
        col.textContent = Array.from({ length: 32 }, () =>
          Math.round(Math.random()),
        ).join("");
        col.style.animationDelay = Math.random() + "s";
        layer.append(col);
      }
      document.body.append(layer);
      setTimeout(() => layer.remove(), 4200);
    }
  }
});
root.classList.toggle("secret", get("secret") === "true");
console.info("MO · Matheus Otho · Ctrl / ⌘ K");
function settings() {
  root.classList.toggle("still", preference.matches || $("#reduce").checked);
  if (root.classList.contains("still")) $("#intro").close();
  root.classList.toggle("grid-on", $("#grid").checked);
  root.classList.toggle("outline-on", $("#outline").checked);
  $("#stats").hidden = !$("#dev").checked;
  window.dispatchEvent(new Event("mo:settings"));
}
for (const key of ["reduce", "dev", "grid", "outline"]) {
  const input = $("#" + key);
  input.checked = get(key) === "true";
  input.onchange = () => {
    save(key, String(input.checked));
    settings();
  };
}
settings();
preference.onchange = settings;
let frames = 0,
  stamp = performance.now(),
  token;
function monitor(now) {
  frames++;
  if (now - stamp >= 1000) {
    const entry = performance.getEntriesByType("navigation")[0];
    $("#stats").textContent =
      Math.round((frames * 1000) / (now - stamp)) +
      " FPS · " +
      innerWidth +
      "×" +
      innerHeight +
      " · " +
      Math.round(entry.loadEventEnd) +
      " ms · React / TS · " +
      (root.dataset.quality || "Canvas 2D");
    stamp = now;
    frames = 0;
  }
  token = requestAnimationFrame(monitor);
}
function measure() {
  cancelAnimationFrame(token);
  if (!document.hidden && !$("#stats").hidden) {
    stamp = performance.now();
    frames = 0;
    token = requestAnimationFrame(monitor);
  }
}
measure();
addEventListener("mo:settings", measure);
document.addEventListener("visibilitychange", () => {
  measure();
  root.classList.toggle("sleep", document.hidden);
});
const clock = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "America/Sao_Paulo",
  timeStyle: "medium",
});
function tick() {
  $("time").textContent = clock.format(new Date());
}
tick();
setInterval(tick, 1000);
const now = new Date(),
  month = now.getFullYear() * 12 + now.getMonth();
all("progress").forEach(
  (p) => (p.value = Math.max(0, month - Number(p.dataset.start))),
);
all("[data-from]").forEach((el) => {
  const n = Math.max(
    0,
    Number(el.dataset.to || month) - Number(el.dataset.from) + 1,
  );
  el.textContent =
    n + " " + (n === 1 ? t("mês", "month") : t("meses", "months"));
});
$("#copy").onclick = async () => {
  const address = $("#contact .actions a").textContent;
  try {
    await navigator.clipboard.writeText(address);
    $("#contact output").textContent = t("E-mail copiado", "Email copied");
  } catch {
    const range = document.createRange();
    range.selectNodeContents($("#contact .actions a"));
    const sel = getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    $("#contact output").textContent = t(
      "Seleção pronta para copiar",
      "Selection ready to copy",
    );
  }
};
if ($("#projects"))
  $("#projects select").onchange = (e) =>
    all("[data-kind]").forEach(
      (c) => (c.hidden = !!e.target.value && c.dataset.kind !== e.target.value),
    );
$("#certifications .filters").oninput = () => {
  const term = $("#certifications input").value.trim().toLowerCase();
  const filters = all("#certifications select").map((s) => s.value);
  const software = $(".software-area");
  if (software)
    software.hidden = !!term || filters.some((v, j) => v && (j !== 0 || v !== software.dataset.area));
  for (const card of all(".cards article")) {
    const values = card.dataset.filter.split("|");
    card.hidden =
      !card.textContent.toLowerCase().includes(term) ||
      filters.some((v, j) => v && v !== values[j]);
  }
  $("#certifications output").textContent = all(
    ".cards article:not([hidden])",
  ).length;
};
$("#view").onclick = (e) => {
  const active = $(".cards").classList.toggle("carousel");
  e.target.textContent = active
    ? t("Grade", "Grid")
    : t("Carrossel", "Carousel");
  $(".cards").tabIndex = active ? 0 : -1;
};
for (const card of all("article,.cta")) {
  card.onpointermove = (e) => {
    if (root.classList.contains("still") || e.pointerType !== "mouse") return;
    const r = card.getBoundingClientRect(),
      x = e.clientX - r.left,
      y = e.clientY - r.top;
    card.style.setProperty("--x", x + "px");
    card.style.setProperty("--y", y + "px");
    if (card.matches(".cta"))
      card.style.transform =
        "translate(" +
        (x - r.width / 2) * 0.06 +
        "px," +
        (y - r.height / 2) * 0.1 +
        "px)";
    if (card.matches(".cards article") && !card.querySelector("[open]"))
      card.style.transform =
        "perspective(800px) rotateY(" +
        (x / r.width - 0.5) * 6 +
        "deg) rotateX(" +
        (y / r.height - 0.5) * -6 +
        "deg)";
  };
  card.onpointerleave = card.onclick = () => (card.style.transform = "");
}
const art = $(".art canvas");
plate(art);
function intro() {
  if (
    get("intro", "sessionStorage") ||
    $("dialog[open]") ||
    document.activeElement !== document.body ||
    scrollY > 0 ||
    location.hash ||
    root.classList.contains("still")
  )
    return;
  save("intro", "1", "sessionStorage");
  const panel = $("#intro"),
    ctx = $("#intro canvas").getContext("2d");
  if (!ctx) return;
  ctx.drawImage($("header img"), 110, 0, 280, 280);
  const data = ctx.getImageData(0, 0, 500, 280).data,
    points = [];
  for (let y = 0; y < 280; y += 4)
    for (let x = 0; x < 500; x += 4)
      if (data[(y * 500 + x) * 4 + 3] > 120)
        points.push([x, y, Math.random() * 500, Math.random() * 280]);
  // Only take focus after canvas preparation succeeds.
  panel.showModal();
  const fallback = setTimeout(() => panel.close(), 3500);
  panel.addEventListener("close", () => clearTimeout(fallback), { once: true });
  const start = performance.now();
  function draw(time) {
    if (!panel.open) return;
    const f = Math.max(0, 1 - (time - start) / 1600) ** 3;
    ctx.clearRect(0, 0, 500, 280);
    ctx.fillStyle = "#00ff88";
    for (const [x, y, u, v] of points)
      ctx.fillRect(x + (u - x) * f, y + (v - y) * f, 3, 3);
    if (time - start > 3300) panel.close();
    else requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}
$("header img")
  .decode()
  .then(intro)
  .catch(() => {});
const NS = "http://www.w3.org/2000/svg";
const globe = document.createElementNS(NS, "svg");
globe.setAttribute("viewBox", "0 0 400 400");
globe.setAttribute("class", "globe");
globe.setAttribute("aria-hidden", "true");
function node(tag, attrs) {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  globe.append(el);
  return el;
}
const line = { stroke: "#00ff8844", fill: "none" };
for (let a = 0; a < 180; a += 10)
  node("ellipse", {
    ...line,
    cx: 200,
    cy: 200,
    rx: Math.max(0.1, 172 * Math.sin((a * Math.PI) / 180)),
    ry: 172,
  });
for (let a = -80; a < 90; a += 10) {
  const w = 172 * Math.cos((a * Math.PI) / 180),
    y = 200 + 172 * Math.sin((a * Math.PI) / 180);
  node("path", { ...line, d: "M" + (200 - w) + " " + y + "h" + w * 2 });
}
// Orthographic projection, central meridian 25 degrees west.
const y = 200 + 172 * Math.sin((23.55 * Math.PI) / 180),
  x =
    200 -
    172 * Math.cos((23.55 * Math.PI) / 180) * Math.sin((21.63 * Math.PI) / 180);
node("path", {
  d:
    "M" + x + " " + y + " Q220 30 345 120 M" + x + " " + y + " Q-20 120 135 63",
  ...line,
  stroke: "#00ff88",
});
node("circle", { cx: x, cy: y, r: 9, fill: "#00ff8844" });
node("circle", { cx: x, cy: y, r: 4, fill: "#00ff88" });
node("text", {
  x: x + 12,
  y: y + 4,
  fill: "#fff",
  stroke: "#030706",
  "stroke-width": 4,
  "paint-order": "stroke",
}).textContent = "São Paulo";
$("#contact").prepend(globe);
