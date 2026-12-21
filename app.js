// 해시 주소(#/works/아이디)로 페이지를 바꾸는 간단한 라우터. 서버 없이 파일로 열어도 동작합니다.
const app = document.getElementById("app");
const CATEGORIES = { all: "전체", exhibition: "개인전", project: "프로젝트", video: "영상" };
const img = (name) => `images/${name}.jpg`;
let filter = "all";

// pages.js(window.WORK_IMAGES)의 사진 목록을 각 작품에 붙입니다.
WORKS.forEach((w) => { w.images = (window.WORK_IMAGES || {})[w.id] || []; });

function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

function card(w) {
  return `<a class="card" href="#/works/${w.id}">
    <div class="thumb">${w.images.length ? `<img src="${img(w.images[0])}" alt="${esc(w.title)}" loading="lazy">` : ""}</div>
    <h3>${esc(w.title)}</h3><p>${w.year} · ${CATEGORIES[w.category]}</p></a>`;
}

function home() {
  const latest = WORKS[0];
  app.innerHTML = `
    <section class="hero"><a href="#/works/${latest.id}"><img src="${img(latest.images[2] || latest.images[0])}" alt="${esc(latest.title)}"></a>
      <p>${esc(latest.title)}, ${latest.year} — ${esc(latest.info)}</p></section>
    <div class="grid">${WORKS.slice(0, 6).map(card).join("")}</div>`;
}

function works() {
  const list = filter === "all" ? WORKS : WORKS.filter((w) => w.category === filter);
  app.innerHTML = `<h1>Works</h1>
    <div class="filters">${Object.entries(CATEGORIES).map(([k, v]) =>
      `<button data-f="${k}" class="${k === filter ? "on" : ""}">${v}</button>`).join("")}</div>
    <div class="grid">${list.map(card).join("")}</div>`;
  app.querySelectorAll(".filters button").forEach((b) =>
    b.addEventListener("click", () => { filter = b.dataset.f; works(); }));
}

function work(id) {
  const i = WORKS.findIndex((w) => w.id === id);
  if (i < 0) return works();
  const w = WORKS[i], prev = WORKS[i - 1], next = WORKS[i + 1];
  app.innerHTML = `<article class="work">
    <h1>${esc(w.title)}</h1>
    <p class="meta">${w.year} · ${esc(w.info)}</p>
    ${w.text ? `<p class="text">${esc(w.text)}</p>` : ""}
    ${w.video ? `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${w.video}" title="${esc(w.title)}" allowfullscreen loading="lazy"></iframe></div>` : ""}
    <div class="gallery">${w.images.map((n) => `<img src="${img(n)}" alt="${esc(w.title)}" loading="lazy">`).join("")}</div>
    ${w.review ? `<section class="review"><h2>${esc(w.review.title)}</h2><p class="lead">${esc(w.review.author)}</p><p>${esc(w.review.text)}</p></section>` : ""}
    <nav class="pager">
      <span>${prev ? `<a href="#/works/${prev.id}">← ${esc(prev.title)}</a>` : ""}</span>
      <span>${next ? `<a href="#/works/${next.id}">${esc(next.title)} →</a>` : ""}</span>
    </nav></article>`;
  app.querySelectorAll(".gallery img").forEach((el) => el.addEventListener("click", () => openLightbox(el.src)));
}

function page(tplId) {
  app.innerHTML = document.getElementById(tplId).innerHTML;
}

function route() {
  const [, section, id] = location.hash.replace(/^#/, "").split("/");
  document.querySelectorAll(".top nav a").forEach((a) =>
    a.classList.toggle("on", a.getAttribute("href") === `#/${section}`));
  if (section === "works" && id) work(decodeURIComponent(id));
  else if (section === "works") works();
  else if (section === "about") page("about-tpl");
  else if (section === "contact") page("contact-tpl");
  else home();
  window.scrollTo(0, 0);
}

const lightbox = document.getElementById("lightbox");
function openLightbox(src) { lightbox.querySelector("img").src = src; lightbox.hidden = false; }
lightbox.addEventListener("click", () => { lightbox.hidden = true; });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") lightbox.hidden = true; });

window.addEventListener("hashchange", route);
route();
