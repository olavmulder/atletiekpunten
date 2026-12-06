// Rendering van de oefeningenpagina. Data staat in exercisesData.js.

const exGrid = document.getElementById("ex-grid");
const exEmpty = document.getElementById("ex-empty");
const exCount = document.getElementById("ex-count");
const exSearch = document.getElementById("ex-search");
const exEvent = document.getElementById("ex-event");
const exCategories = document.getElementById("ex-categories");
const exModalEl = document.getElementById("ex-modal");
const exModalTitle = document.getElementById("ex-modal-title");
const exModalBody = document.getElementById("ex-modal-body");

let activeCategory = "all";

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

// Alleen http(s) of relatieve paden toestaan.
function safeUrl(url) {
  const value = String(url || "").trim();
  if (value === "") return "";
  if (/^(https?:)?\/\//i.test(value)) return value;
  if (/^[a-z][a-z0-9+.-]*:/i.test(value)) return "";
  return value;
}

function categoryInfo(key) {
  return CATEGORIES[key] || { label: key, icon: "", kleur: "secondary" };
}

function eventLabel(key) {
  return EVENT_GROUPS[key] || key;
}

function list(items) {
  return items.map((item) => `<li>${esc(item)}</li>`).join("");
}

function getResourceLabel(resource) {
  if (resource.titel) return resource.titel;
  return resource.type === "video" ? "Bekijk video" : resource.type === "image" ? "Afbeelding" : "Open link";
}

function renderResources(resources) {
  if (!resources || resources.length === 0) return "";

  const images = resources.filter((r) => r.type === "image" && safeUrl(r.url));
  const links = resources.filter((r) => r.type !== "image" && safeUrl(r.url));

  const imageHtml = images.map((r) => `
    <figure class="exercise-figure">
      <a href="${esc(safeUrl(r.url))}" target="_blank" rel="noopener">
        <img src="${esc(safeUrl(r.url))}" alt="${esc(getResourceLabel(r))}" loading="lazy">
      </a>
      ${r.titel ? `<figcaption class="text-muted small">${esc(r.titel)}</figcaption>` : ""}
    </figure>
  `).join("");

  const linkHtml = links.map((r) => `
    <li>
      <a href="${esc(safeUrl(r.url))}" target="_blank" rel="noopener noreferrer">
        ${r.type === "video" ? "▶ " : "🔗 "}${esc(getResourceLabel(r))}
      </a>
    </li>
  `).join("");

  return `
    <h3 class="h6 mt-4">Resources</h3>
    ${imageHtml ? `<div class="exercise-figures">${imageHtml}</div>` : ""}
    ${linkHtml ? `<ul class="exercise-links">${linkHtml}</ul>` : ""}
  `;
}

function section(title, items, ordered = false) {
  if (!items || items.length === 0) return "";
  const tag = ordered ? "ol" : "ul";
  return `<h3 class="h6 mt-4">${title}</h3><${tag}>${list(items)}</${tag}>`;
}

function renderDetail(ex) {
  const cat = categoryInfo(ex.categorie);
  const badges = [
    `<span class="badge text-bg-${esc(cat.kleur)}">${esc(cat.icon)} ${esc(cat.label)}</span>`,
    ...(ex.onderdelen || []).map((e) => `<span class="badge text-bg-light border">${esc(eventLabel(e))}</span>`),
    ex.niveau ? `<span class="badge text-bg-secondary">${esc(ex.niveau)}</span>` : "",
  ].join(" ");

  return `
    <div class="mb-3">${badges}</div>
    ${ex.doel ? `<h3 class="h6">Functie / doel</h3><p>${esc(ex.doel)}</p>` : ""}
    ${section("Materiaal", ex.materiaal)}
    ${section("Variaties", ex.variaties)}
    ${section("Coachingspunten", ex.coaching)}
    ${renderResources(ex.resources)}
  `;
}

function openExercise(id, updateHash = true) {
  const ex = EXERCISES.find((item) => item.id === id);
  if (!ex) return;
  exModalTitle.textContent = ex.naam;
  exModalBody.innerHTML = renderDetail(ex);
  if (updateHash) history.replaceState(null, "", `#${encodeURIComponent(id)}`);
  bootstrap.Modal.getOrCreateInstance(exModalEl).show();
}

function matchesFilters(ex) {
  if (activeCategory !== "all" && ex.categorie !== activeCategory) return false;
  if (exEvent.value !== "all" && !(ex.onderdelen || []).includes(exEvent.value)) return false;

  const query = exSearch.value.trim().toLowerCase();
  if (query === "") return true;

  const haystack = [
    ex.naam, ex.doel, categoryInfo(ex.categorie).label,
    ...(ex.materiaal || []), ...(ex.variaties || []), ...(ex.coaching || []),
    ...(ex.onderdelen || []).map(eventLabel),
  ].join(" ").toLowerCase();

  return query.split(/\s+/).every((word) => haystack.includes(word));
}

function renderGrid() {
  const results = EXERCISES.filter(matchesFilters)
    .sort((a, b) => a.naam.localeCompare(b.naam, "nl"));

  exGrid.innerHTML = results.map((ex) => {
    const cat = categoryInfo(ex.categorie);
    const hasMedia = (ex.resources || []).length > 0;
    return `
      <div class="col-12 col-md-6 col-xl-4">
        <button type="button" class="card exercise-card h-100 w-100 shadow-sm border-0 text-start" data-exercise="${esc(ex.id)}">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
              <h2 class="h6 mb-0">${esc(ex.naam)}</h2>
              <span class="badge text-bg-${esc(cat.kleur)} flex-shrink-0">${esc(cat.icon)} ${esc(cat.label)}</span>
            </div>
            <p class="text-muted small mb-2 exercise-goal">${esc(ex.doel)}</p>
            <div class="d-flex flex-wrap gap-1">
              ${(ex.onderdelen || []).map((e) => `<span class="badge text-bg-light border">${esc(eventLabel(e))}</span>`).join("")}
              ${hasMedia ? `<span class="badge text-bg-light border">📎</span>` : ""}
            </div>
          </div>
        </button>
      </div>
    `;
  }).join("");

  exEmpty.classList.toggle("d-none", results.length !== 0);
  exCount.textContent = `${results.length} van ${EXERCISES.length} oefeningen`;
}

function renderCategoryChips() {
  const counts = EXERCISES.reduce((acc, ex) => {
    acc[ex.categorie] = (acc[ex.categorie] || 0) + 1;
    return acc;
  }, {});

  const chips = [`<button type="button" class="btn btn-sm btn-primary" data-category="all">Alle (${EXERCISES.length})</button>`];
  Object.entries(CATEGORIES).forEach(([key, info]) => {
    if (!counts[key]) return; // lege categorieën verbergen
    chips.push(`<button type="button" class="btn btn-sm btn-outline-primary" data-category="${esc(key)}">${esc(info.icon)} ${esc(info.label)} (${counts[key]})</button>`);
  });
  exCategories.innerHTML = chips.join("");
}

function renderEventOptions() {
  const used = new Set(EXERCISES.flatMap((ex) => ex.onderdelen || []));
  const options = [`<option value="all">Alle onderdelen</option>`];
  Object.entries(EVENT_GROUPS).forEach(([key, label]) => {
    if (used.has(key)) options.push(`<option value="${esc(key)}">${esc(label)}</option>`);
  });
  exEvent.innerHTML = options.join("");
}

exCategories.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  exCategories.querySelectorAll("[data-category]").forEach((node) => {
    const active = node.dataset.category === activeCategory;
    node.classList.toggle("btn-primary", active);
    node.classList.toggle("btn-outline-primary", !active);
  });
  renderGrid();
});

exGrid.addEventListener("click", (event) => {
  const card = event.target.closest("[data-exercise]");
  if (card) openExercise(card.dataset.exercise);
});

exModalEl.addEventListener("hidden.bs.modal", () => {
  history.replaceState(null, "", location.pathname + location.search);
});

exSearch.addEventListener("input", renderGrid);
exEvent.addEventListener("change", renderGrid);

renderCategoryChips();
renderEventOptions();
renderGrid();

// Directe link naar een oefening: exercises.html#a-skip
window.addEventListener("load", () => {
  const id = decodeURIComponent(location.hash.replace(/^#/, ""));
  if (id) openExercise(id, false);
});
