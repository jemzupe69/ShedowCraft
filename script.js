const resources = [
  {
    title: "Przykładowy skrypt powitalny",
    description: "Prosty skrypt Skript wyświetlający wiadomość powitalną po wejściu gracza na serwer.",
    category: "skrypt",
    extension: ".sk",
    version: "Skript",
    tags: ["Powitanie", "Początkujący"],
    file: "downloads/przykladowy-skrypt.sk"
  }
];

const grid = document.getElementById("fileGrid");
const empty = document.getElementById("emptyState");
const count = document.getElementById("fileCount");
const search = document.getElementById("searchInput");
let selectedCategory = "all";

function renderResources() {
  const term = search.value.trim().toLocaleLowerCase("pl");
  const filtered = resources.filter(item => {
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    const searchable = [item.title, item.description, item.extension, item.version, ...item.tags].join(" ").toLocaleLowerCase("pl");
    return matchesCategory && searchable.includes(term);
  });

  count.textContent = filtered.length === 1 ? "1 plik" : filtered.length + " plików";
  grid.innerHTML = filtered.map(item => `
    <article class="file-card">
      <div class="card-top"><div class="file-type">${escapeHtml(item.extension)}</div><span class="free-label">DARMOWE</span></div>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.description)}</p>
      <div class="card-meta"><span class="tag">${escapeHtml(item.version)}</span>${item.tags.map(tag => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}</div>
      <a class="download-link" href="${encodeURI(item.file)}" download><span>Pobierz plik</span><span>↓</span></a>
    </article>`).join("");

  empty.hidden = filtered.length !== 0;
  grid.hidden = filtered.length === 0;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

search.addEventListener("input", renderResources);
document.getElementById("filters").addEventListener("click", event => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  selectedCategory = button.dataset.category;
  document.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === button));
  renderResources();
});

const invite = window.SHEDOWCRAFT_CONFIG?.discordInvite || "#";
["discordTop", "discordHero", "discordOrder", "discordFooter"].forEach(id => {
  const link = document.getElementById(id);
  if (link) link.href = invite;
});

document.getElementById("mobileMenu").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});
document.querySelectorAll(".nav-link").forEach(link => link.addEventListener("click", () => {
  document.getElementById("mainNav").classList.remove("open");
  document.querySelectorAll(".nav-link").forEach(item => item.classList.toggle("active", item === link));
}));
document.getElementById("year").textContent = new Date().getFullYear();
renderResources();