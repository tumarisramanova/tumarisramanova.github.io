// Builds each page from content.js
const page = document.body.dataset.page;

const esc = (s) => String(s).replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const button = (url, label, ghost) => url
  ? `<a class="btn ${ghost ? "ghost" : ""}" href="${esc(url)}" ${url.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${label}</a>`
  : "";

const tags = (list) => `<ul class="tags">${list.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;

const card = (p) => `
  <a class="card" ${p.external
    ? `href="${esc(p.external)}" target="_blank" rel="noopener"`
    : `href="project.html?id=${encodeURIComponent(p.id)}"`}>
    ${p.image ? `<img src="${esc(p.image)}" alt="">` : ""}
    <span class="label">${esc(p.tag)}</span>
    <h2>${esc(p.title)}</h2>
    <p>${esc(p.summary)}</p>
    <span class="more">${p.external ? "Open StoryMap ↗" : "Open project →"}</span>
  </a>`;

const mapTile = (m, year) => {
  const theme = m.theme || (SITE.themes[year] || [])[m.day - 1];
  const shots = [m.image, ...(m.more || [])];
  return `
  <figure class="map">
    <div class="shots ${shots.length > 1 ? "pair" : ""}">${shots.map((src) => `
      <button type="button" data-full="${esc(src)}" aria-label="Enlarge ${esc(m.title)}">
        <img src="${esc(src)}" alt="${esc(m.title)}" loading="lazy">
      </button>`).join("")}${m.video ? `<video src="${esc(m.video)}" poster="${esc(m.poster || "")}" controls muted loop playsinline preload="metadata"></video>` : ""}</div>
    <figcaption>
      <span class="label">Day ${esc(m.day)}${theme ? " · " + esc(theme) : ""}</span>
      <h3>${esc(m.title)}</h3>
      ${m.text ? `<p class="blurb">${esc(m.text)}</p>` : ""}
      ${m.tools ? `<p class="tools">${esc(m.tools)}</p>` : ""}
      ${(m.links || []).map(([l, u]) => `<a class="pill" href="${esc(u)}" target="_blank" rel="noopener">${esc(l)} ↗</a>`).join("")}
      ${m.details ? `<details><summary>Details</summary><dl>${m.details.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>${m.code ? `<pre>${esc(m.code)}</pre>` : ""}</details>` : ""}
    </figcaption>
  </figure>`;
};

const gallery = (y, i) => `
  <div class="grid panel" id="year-${esc(y.year)}" ${i ? "hidden" : ""}>${y.maps.length
    ? [...y.maps].sort((a, b) => a.day - b.day).map((m) => mapTile(m, y.year)).join("")
    : `<div class="slot">Maps coming soon</div>`}</div>`;

const linkify = (t) => esc(t).replace(/https:\/\/[^\s)]+/g, (u) => `<a href="${u}" target="_blank" rel="noopener">${u}</a>`);

const block = (b) => {
  if (b.h) return `<h2>${esc(b.h)}</h2>`;
  if (b.q) return `<h3 class="question">${esc(b.q)}</h3>`;
  if (b.p) return `<p>${linkify(b.p)}</p>`;
  if (b.table) return `<div class="tablewrap"><table><thead><tr>${b.table.cols.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${b.table.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>${b.table.note ? `<p class="note">${esc(b.table.note)}</p>` : ""}</div>`;
  if (b.list) return `<ul>${b.list.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;
  return `<figure class="map">${b.images.map((src) => `
      <button type="button" data-full="${esc(src)}" aria-label="Enlarge ${esc(b.fig)}">
        <img src="${esc(src)}" alt="${esc(b.fig)}" loading="lazy">
      </button>`).join("")}
    <figcaption>${esc(b.fig)}${b.source ? `<br>Source : ${linkify(b.source)}` : ""}</figcaption></figure>`;
};

const report = (p) => `<article class="report">${p.report.map(block).join("")}</article>`;

// Projects with parts: one button per part
const parts = (p) => `
  <div class="years" aria-label="Choose a part">${p.parts.map((x, i) =>
    `<button type="button" data-year="${i}" aria-pressed="${!i}">${esc(x.name)}</button>`).join("")}</div>
  ${p.parts.map((x, i) => `<article class="report panel" id="year-${i}" ${i ? "hidden" : ""}>${x.blocks.map(block).join("")}</article>`).join("")}`;

const views = {
  home: () => `
    <section class="hero">
      <div>
        <p class="hello">Hi, I'm</p>
        <h1 class="big">${esc(SITE.name)}</h1>
        <p class="lead">Applied Geoinformatics Master's student at the University of Salzburg, passionate about
          <strong>Earth Observation</strong>, <strong>GEOAI</strong>, <strong>Remote Sensing</strong>, and <strong>Space Technology</strong>.</p>
        <p>${button("projects.html", "View my projects")} ${button("contact.html", "Contact me", true)}</p>
      </div>
      <img class="portrait" src="${esc(SITE.photo)}" alt="Portrait of ${esc(SITE.name)}">
    </section>`,

  about: () => `
    <h1>About Me</h1>
    <div class="intro">${SITE.about.map((t) => `<p>${esc(t)}</p>`).join("")}</div>

    <h2 class="section">Research Interests</h2>
    ${tags(SITE.interests)}

    <h2 class="section">Experience</h2>
    <div class="timeline">${SITE.experience.map((e) => `
      <article class="item">
        <p class="label">${esc(e.years)}</p>
        <h3>${esc(e.title)}</h3>
        <p class="place">${esc(e.place)}</p>
        <ul class="points">${e.points.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
        ${tags(e.tools)}
      </article>`).join("")}</div>

    <h2 class="section">Education</h2>
    <div class="timeline">${SITE.education.map((e) => `
      <article class="item">
        <p class="label">${esc(e.years)}</p>
        <h3>${esc(e.title)}</h3>
        <p class="place">${esc(e.place)}</p>
      </article>`).join("")}</div>

    <h2 class="section">Skills</h2>
    ${tags(SITE.skills)}
    <p>${button(SITE.cv, "Download CV")}</p>`,

  projects: () => `
    <h1>Projects</h1>
    <div class="grid projects">${SITE.projects.map(card).join("")}</div>`,

  project: () => {
    const id = new URLSearchParams(location.search).get("id");
    const p = SITE.projects.find((x) => x.id === id && !x.external);
    if (!p) return `<h1>Project not found</h1><p>${button("projects.html", "Back to projects")}</p>`;
    document.title = `${p.title} | ${SITE.name}`;
    return `
      <p><a href="projects.html">← All projects</a></p>
      <span class="label">${esc(p.tag)}</span>
      <h1>${esc(p.title)}</h1>
      ${p.subtitle ? `<p class="subtitle">${esc(p.subtitle)}</p>` : ""}
      <div class="intro">${(p.description || []).map((t) => `<p>${esc(t)}</p>`).join("")}</div>
      <p>${button(p.link, "About the challenge ↗")} ${button(p.repo, "Explore GitHub repository ↗", true)}</p>
      ${p.facts ? `<dl class="facts">${p.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` : ""}
      ${p.parts ? parts(p) : ""}
      ${p.report ? report(p) : ""}
      ${p.years ? `<div class="years" aria-label="Choose a year">${(p.years || []).map((y, i) =>
        `<button type="button" data-year="${esc(y.year)}" aria-pressed="${!i}">${esc(y.year)}</button>`).join("")}</div>` : ""}
      ${(p.years || []).map(gallery).join("")}
      <dialog class="viewer"><button type="button">Close ✕</button><img alt=""></dialog>`;
  },

  publications: () => `
    <h1>Publications</h1>
    ${SITE.publications.map((p) => `
      <article class="item pub ${p.image ? "with-image" : ""}">
        <div>
          <p class="label">${esc(p.type)} · ${esc(p.year)}</p>
          <h3>${esc(p.title)}</h3>
          <p class="authors">${esc(p.authors).replace("Tumaris Ramanova", "<strong>Tumaris Ramanova</strong>")}</p>
          <p class="place">${esc(p.venue)}</p>
          <p class="summary">${esc(p.summary)}</p>
          <p>${p.links.map(([label, url]) => `<a class="pill" href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} ↗</a>`).join("")}</p>
        </div>
        ${p.image ? `<figure class="map">
          <button type="button" data-full="${esc(p.image)}" aria-label="Enlarge poster">
            <img src="${esc(p.image)}" alt="Poster: ${esc(p.title)}">
          </button></figure>` : ""}
      </article>`).join("")}
    <dialog class="viewer"><button type="button">Close ✕</button><img alt=""></dialog>`,

  contact: () => {
    const link = (url, icon, name, text) => `
      <a class="contact-card" href="${esc(url)}" ${url.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>
        <i class="${icon}" aria-hidden="true"></i>
        <h2>${name}</h2>
        <p>${esc(text)}</p>
      </a>`;
    return `
    <section class="contact">
      <h1>Let's Connect</h1>
      <p class="lead">Feel free to reach out about research, projects or opportunities.</p>
      <div class="contact-grid">
        ${link("mailto:" + SITE.email, "fa-solid fa-envelope", "Email", SITE.email)}
        ${link(SITE.github, "fa-brands fa-github", "GitHub", "tumarisramanova")}
        ${link(SITE.linkedin, "fa-brands fa-linkedin", "LinkedIn", "tumaris-ramanova")}
      </div>
    </section>`;
  }
};

const nav = [
  ["home", "index.html", "Home"],
  ["about", "about.html", "About Me"],
  ["projects", "projects.html", "Projects"],
  ["publications", "publications.html", "Publications"],
  ["contact", "contact.html", "Contact"]
];
const current = page === "project" ? "projects" : page;

document.body.innerHTML = `
  <header>
    <a class="logo" href="index.html">${esc(SITE.name)}</a>
    <nav>${nav.map(([key, url, label]) =>
      `<a href="${url}" ${key === current ? 'class="active" aria-current="page"' : ""}>${label}</a>`).join("")}</nav>
  </header>
  <main>${views[page]()}</main>
  <footer>© ${new Date().getFullYear()} ${esc(SITE.name)}</footer>`;

// Click a map to see it large
const viewer = document.querySelector(".viewer");
if (viewer) {
  document.querySelectorAll(".map button").forEach((b) => b.addEventListener("click", () => {
    const img = viewer.querySelector("img");
    img.src = b.dataset.full;
    img.alt = b.querySelector("img").alt;
    viewer.showModal();
  }));
  viewer.addEventListener("click", (e) => { if (e.target.tagName !== "IMG") viewer.close(); });
}

// Year buttons: show only the chosen year's maps
const yearButtons = document.querySelectorAll(".years button");
yearButtons.forEach((b) => b.addEventListener("click", () => {
  yearButtons.forEach((x) => x.setAttribute("aria-pressed", x === b));
  document.querySelectorAll(".panel").forEach((g) => { g.hidden = g.id !== "year-" + b.dataset.year; });
}));
