// Turns content.js into the page. Edit only to change structure.
const C = CONTENT;
const $ = id => document.getElementById(id);
const link = (url, text, cls = "") => url ? `<a class="${cls}" href="${url}"${url.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${text}</a>` : "";
const row = (when, body) => `<article class="row"><p class="when">${when}</p><div>${body}</div></article>`;

document.querySelectorAll("[data-text]").forEach(el => el.textContent = C[el.dataset.text]);

$("actions").innerHTML = link("#work", "See my work", "btn") + link(C.resume, "Download resume", "btn ghost") + link(C.github, "GitHub") + link(C.linkedin, "LinkedIn");

// Photo switch
$("frame").innerHTML = C.photos.map((p, i) => `<img src="${p.src}" alt="${p.alt}" class="${i ? "" : "on"}">`).join("");
$("switch").innerHTML = C.photos.map((p, i) => `<button type="button" aria-pressed="${!i}">${p.label}</button>`).join("");
$("switch").querySelectorAll("button").forEach((b, i, all) => b.onclick = () => {
  all.forEach((x, j) => x.setAttribute("aria-pressed", i === j));
  $("frame").querySelectorAll("img").forEach((img, j) => img.classList.toggle("on", i === j));
});

const theme = p => p.colors ? ` style="--cover:${p.colors[0]};--pop:${p.colors[1]}"` : "";
$("traits").innerHTML = C.traits.map(t => `<li>${t}</li>`).join("");
$("roles").innerHTML = C.leadership.map(r => `<li><span class="badge" aria-hidden="true">${r.badge}</span><div class="card"><h3>${r.role}</h3>${r.org ? `<p class="org">${r.org}</p>` : ""}${r.about ? `<p>${r.about}</p>` : ""}</div></li>`).join("");
$("eventlist").innerHTML = C.events.map(e => `<div class="card"><h3><span aria-hidden="true">${e.badge}</span> ${e.name}</h3><p>${e.about}</p></div>`).join("");

$("projects").innerHTML = C.projects.map(p => `<article class="project">
  <h3>${p.title}</h3>
  <div>${p.shot ? `<div class="cover"${theme(p)}><img src="${p.shot}" alt="First page of ${p.title}"></div>` : ""}${p.demo ? `<div class="demo" data-demo="${p.demo}"${theme(p)}></div>` : ""}<p>${p.about}</p>
  <ul class="tags">${p.tech.map(t => `<li>${t}</li>`).join("")}</ul>
  <p class="links">${link(p.code, "View code")}${link(p.live, "Open live demo")}</p></div></article>`).join("");

document.querySelectorAll("[data-demo]").forEach(box => DEMOS[box.dataset.demo]?.(box));

$("jobs").innerHTML = C.experience.map(j => row(j.when, `<h3>${j.role}</h3><p class="org">${j.org}</p><p>${j.about}</p>${j.photo ? `<img class="shot" src="${j.photo}" alt="${j.alt || ""}">` : ""}`)).join("");
$("schools").innerHTML = C.education.map(e => row(e.when, `<h3>${e.course}</h3><p class="org">${e.place}</p><p>${e.score}</p>`)).join("");
$("awards").innerHTML = C.achievements.map(a => `<li><h3>${a.title}</h3><p>${a.detail}</p></li>`).join("");
$("skilllist").innerHTML = Object.entries(C.skills).map(([k, v]) => `<div class="row"><dt>${k}</dt><dd>${v}</dd></div>`).join("");
$("certlist").innerHTML = C.certifications.map(c => `<li>${c}</li>`).join("");
$("contacts").innerHTML = link("mailto:" + C.email, C.email, "btn") + (C.phone ? link("tel:" + C.phone.replace(/\s/g, ""), C.phone) : "") + link(C.linkedin, "LinkedIn") + link(C.github, "GitHub");

// Avatar: waves and talks on tap, eyes follow the pointer
const buddy = $("buddy");
let line = 0;
if (C.avatarImage) buddy.innerHTML = `<img src="${C.avatarImage}" alt="">`;
buddy.onclick = () => {
  $("bubble").textContent = C.avatarLines[line++ % C.avatarLines.length];
  buddy.classList.remove("wave");
  void buddy.offsetWidth; // restarts the animation
  buddy.classList.add("wave");
};
addEventListener("pointermove", e => {
  const pupils = $("pupils");
  if (!pupils) return;
  const r = buddy.getBoundingClientRect();
  const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
  const d = Math.hypot(dx, dy) || 1, reach = Math.min(3.5, d / 30);
  pupils.setAttribute("transform", `translate(${dx / d * reach} ${dy / d * reach})`);
});
const designGrid = document.getElementById("design-gallery");
const lightbox = document.getElementById("design-lightbox");
const lightboxImg = document.getElementById("design-lightbox-img");
const lightboxCaption = document.getElementById("design-lightbox-caption");

if (designGrid && Array.isArray(CONTENT.designs)) {
  designGrid.innerHTML = CONTENT.designs
    .map(
      (item, i) => `
        <article class="design-card" data-index="${i}">
          <img src="${item.src}" alt="${item.alt}" loading="lazy">
          <div class="design-meta">
            <strong>${item.title}</strong>
            <span>${item.tag} · ${item.tool}</span>
          </div>
        </article>
      `
    )
    .join("");

  designGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".design-card");
    if (!card) return;
    const item = CONTENT.designs[Number(card.dataset.index)];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = `${item.title} — ${item.tool}`;
    lightbox.hidden = false;
  });
}

lightbox?.addEventListener("click", (e) => {
  if (e.target === lightbox || e.target.classList.contains("design-close")) {
    lightbox.hidden = true;
  }
});
