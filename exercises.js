// Rendering van de oefeningenpagina. Data staat in exercisesData.js.

const exGrid = document.getElementById("ex-grid");
const exEmpty = document.getElementById("ex-empty");
const exCount = document.getElementById("ex-count");
const exSearch = document.getElementById("ex-search");
const exEvent = document.getElementById("ex-event");
const exMaterial = document.getElementById("ex-material");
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

function lookupLabel(lookup, key) {
  const value = lookup[key];
  return typeof value === "string" ? value : value?.label || key;
}

function badges(ids, lookup, category = false) {
  return (ids || []).map((id) => {
    const info = category ? categoryInfo(id) : null;
    const label = lookupLabel(lookup, id);
    const className = category
      ? `text-bg-${esc(info.kleur)}`
      : "text-bg-light border";
    const icon = category && info.icon ? `${esc(info.icon)} ` : "";
    return `<span class="badge ${className}">${icon}${esc(label)}</span>`;
  }).join(" ");
}

function textSection(title, text) {
  if (!text) return "";
  return `<h3 class="h6 mt-4">${title}</h3><p class="exercise-text">${esc(text)}</p>`;
}

function listSection(title, items, lookup) {
  if (!items || items.length === 0) return "";
  const labels = items.map((id) => lookupLabel(lookup, id));
  return `<h3 class="h6 mt-4">${title}</h3><ul>${labels.map((label) => `<li>${esc(label)}</li>`).join("")}</ul>`;
}

function urlSection(url) {
  if (!url) return "";
  const safe = safeUrl(url);
  const content = safe
    ? `<a href="${esc(safe)}" target="_blank" rel="noopener noreferrer">${esc(url)}</a>`
    : esc(url);
  return `<h3 class="h6 mt-4">Link/URL</h3><p class="exercise-text">${content}</p>`;
}

function renderDetail(ex) {
  return `
    <div class="d-flex flex-wrap gap-1 mb-3">
      ${badges(ex.categorieen, CATEGORIES, true)}
      ${badges(ex.onderdelen, EVENT_GROUPS)}
    </div>
    ${textSection("Omschrijving", ex.omschrijving)}
    ${listSection("Materiaal", ex.materiaal, MATERIALS)}
    ${textSection("Doel / KPI", ex.doel)}
    ${urlSection(ex.url)}
    ${textSection("Variatie", ex.variatie)}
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
  if (activeCategory !== "all" && !(ex.categorieen || []).includes(activeCategory)) {
    return false;
  }
  if (exEvent.value !== "all" && !(ex.onderdelen || []).includes(exEvent.value)) {
    return false;
  }
  if (exMaterial.value !== "all" && !(ex.materiaal || []).includes(exMaterial.value)) {
    return false;
  }

  const query = exSearch.value.trim().toLowerCase();
  if (query === "") return true;

  const haystack = [
    ex.naam, ex.omschrijving, ex.doel, ex.url, ex.variatie,
    ...(ex.categorieen || []).map((id) => lookupLabel(CATEGORIES, id)),
    ...(ex.materiaal || []).map((id) => lookupLabel(MATERIALS, id)),
    ...(ex.onderdelen || []).map((id) => lookupLabel(EVENT_GROUPS, id)),
  ].join(" ").toLowerCase();
  return query.split(/\s+/).every((word) => haystack.includes(word));
}

function renderGrid() {
  const results = EXERCISES.filter(matchesFilters)
    .sort((a, b) => a.naam.localeCompare(b.naam, "nl"));

  exGrid.innerHTML = results.map((ex) => `
    <div class="col-12 col-md-6 col-xl-4">
      <button type="button" class="card exercise-card h-100 w-100 shadow-sm border-0 text-start" data-exercise="${esc(ex.id)}">
        <div class="card-body">
          <h2 class="h6 mb-2">${esc(ex.naam)}</h2>
          ${ex.omschrijving ? `<p class="text-muted small mb-2 exercise-goal">${esc(ex.omschrijving)}</p>` : ""}
          ${ex.doel ? `<p class="small mb-2"><strong>Doel / KPI:</strong> ${esc(ex.doel)}</p>` : ""}
          <div class="d-flex flex-wrap gap-1">
            ${badges(ex.categorieen, CATEGORIES, true)}
            ${badges(ex.onderdelen, EVENT_GROUPS)}
            ${badges(ex.materiaal, MATERIALS)}
            ${ex.url ? `<span class="badge text-bg-light border">🔗 Link</span>` : ""}
          </div>
        </div>
      </button>
    </div>
  `).join("");

  exEmpty.classList.toggle("d-none", results.length !== 0);
  exCount.textContent = `${results.length} van ${EXERCISES.length} oefeningen`;
}

function renderCategoryChips() {
  const counts = EXERCISES.reduce((acc, ex) => {
    [...new Set(ex.categorieen || [])].forEach((key) => {
      acc[key] = (acc[key] || 0) + 1;
    });
    return acc;
  }, {});

  const chips = [`<button type="button" class="btn btn-sm btn-primary" data-category="all">Alle (${EXERCISES.length})</button>`];
  Object.entries(CATEGORIES).forEach(([key, info]) => {
    if (!counts[key]) return;
    chips.push(`<button type="button" class="btn btn-sm btn-outline-primary" data-category="${esc(key)}">${esc(info.icon)} ${esc(info.label)} (${counts[key]})</button>`);
  });
  exCategories.innerHTML = chips.join("");
}

function renderOptions(select, lookup, usedIds, allLabel) {
  const options = [`<option value="all">${allLabel}</option>`];
  Object.entries(lookup).forEach(([key, value]) => {
    if (!usedIds.has(key)) return;
    options.push(`<option value="${esc(key)}">${esc(lookupLabel(lookup, key))}</option>`);
  });
  select.innerHTML = options.join("");
}

function renderFilters() {
  const usedEvents = new Set(EXERCISES.flatMap((ex) => ex.onderdelen || []));
  const usedMaterials = new Set(EXERCISES.flatMap((ex) => ex.materiaal || []));
  renderOptions(exEvent, EVENT_GROUPS, usedEvents, "Alle onderdelen");
  renderOptions(exMaterial, MATERIALS, usedMaterials, "Alle materialen");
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
exMaterial.addEventListener("change", renderGrid);

renderCategoryChips();
renderFilters();
renderGrid();

window.addEventListener("load", () => {
  const id = decodeURIComponent(location.hash.replace(/^#/, ""));
  if (id) openExercise(id, false);
});
