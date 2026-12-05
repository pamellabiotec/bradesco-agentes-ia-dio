import { fetchMarkdownContent, fetchMarkdownFiles, repository } from "./githubService.js";
import { getArticleTitle, getRepositoryUrl, renderMarkdown } from "./markdownParser.js";

const elements = {
  article: document.querySelector("#article-content"),
  breadcrumb: document.querySelector("#breadcrumb"),
  error: document.querySelector("#error-state"),
  focus: document.querySelector("#focus-toggle"),
  highlightTheme: document.querySelector("#highlight-theme"),
  loading: document.querySelector("#loading-state"),
  list: document.querySelector("#lesson-list"),
  mobileMenu: document.querySelector("#mobile-menu"),
  search: document.querySelector("#lesson-search"),
  sidebarScrim: document.querySelector("#sidebar-scrim"),
  source: document.querySelector("#source-link"),
  status: document.querySelector("#sync-status"),
  theme: document.querySelector("#theme-toggle"),
  readingArea: document.querySelector(".reading-area"),
};

let markdownFiles = [];
let currentPath = "README.md";
let pageRequest = 0;
const contentCache = new Map();

function titleFor(path) {
  const cached = contentCache.get(path);
  return cached ? getArticleTitle(cached, path) : path.split("/").pop().replace(/\.md$/i, "").replace(/[-_]/g, " ");
}

function groupByFolder(paths) {
  const groups = new Map();
  for (const path of paths) {
    const slashIndex = path.lastIndexOf("/");
    const folder = slashIndex < 0 ? "" : path.slice(0, slashIndex);
    if (!groups.has(folder)) groups.set(folder, []);
    groups.get(folder).push(path);
  }
  return groups;
}

function renderNavigation(filter = "") {
  const normalizedFilter = filter.trim().toLocaleLowerCase("pt-BR");
  const paths = markdownFiles
    .map((file) => file.path)
    .filter((path) => path !== "README.md")
    .filter((path) => !normalizedFilter
      || `${titleFor(path)} ${path}`.toLocaleLowerCase("pt-BR").includes(normalizedFilter));
  const groups = groupByFolder(paths);
  const fragment = document.createDocumentFragment();

  const home = document.createElement("a");
  home.className = "nav-link";
  home.href = "#";
  home.setAttribute("aria-current", currentPath === "README.md" ? "page" : "false");
  home.innerHTML = '<span class="nav-link-icon" aria-hidden="true">⌂</span><span>Início</span>';
  fragment.append(home);

  for (const [folder, entries] of groups) {
    if (folder) {
      const label = document.createElement("div");
      label.className = "nav-folder";
      label.textContent = folder.split("/").map((part) => part.replace(/[-_]/g, " ")).join(" / ");
      fragment.append(label);
    }

    for (const path of entries) {
      const link = document.createElement("a");
      link.className = "nav-link";
      link.href = `#${encodeURIComponent(path)}`;
      link.setAttribute("aria-current", path === currentPath ? "page" : "false");
      const icon = document.createElement("span");
      icon.className = "nav-link-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = "▤";
      const label = document.createElement("span");
      label.textContent = titleFor(path);
      link.append(icon, label);
      fragment.append(link);
    }
  }

  if (paths.length === 0 && normalizedFilter) {
    const empty = document.createElement("div");
    empty.className = "nav-empty";
    empty.textContent = "Nenhuma anotação encontrada.";
    fragment.append(empty);
  } else if (markdownFiles.length === 0) {
    const empty = document.createElement("div");
    empty.className = "nav-empty";
    empty.textContent = "Não há arquivos Markdown disponíveis.";
    fragment.append(empty);
  }
  elements.list.replaceChildren(fragment);
}

function pathFromHash() {
  if (!window.location.hash || window.location.hash === "#") return "README.md";
  try {
    return decodeURIComponent(window.location.hash.slice(1));
  } catch {
    return "";
  }
}

function showError(message) {
  elements.loading.hidden = true;
  elements.readingArea.setAttribute("aria-busy", "false");
  elements.article.replaceChildren();
  const heading = document.createElement("strong");
  heading.textContent = "Não foi possível carregar esta anotação";
  const details = document.createElement("span");
  details.textContent = message;
  elements.error.replaceChildren(heading, details);
  elements.error.hidden = false;
}

function setLoading(loading) {
  elements.readingArea.setAttribute("aria-busy", String(loading));
  elements.loading.hidden = !loading;
  elements.error.hidden = true;
  elements.article.hidden = loading;
}

async function openPage(path) {
  const requestId = ++pageRequest;
  const file = markdownFiles.find((entry) => entry.path === path);
  if (!file) {
    showError("O arquivo não está na lista de anotações deste repositório.");
    return;
  }

  currentPath = path;
  renderNavigation(elements.search.value);
  setLoading(true);
  elements.breadcrumb.innerHTML = path === "README.md"
    ? "<span>Caderno</span> <span aria-hidden=\"true\">/</span> <strong>Início</strong>"
    : `<span>Caderno</span> <span aria-hidden="true\">/</span> <strong>${escapeHtml(path.split("/").pop().replace(/\.md$/i, "").replace(/[-_]/g, " "))}</strong>`;

  try {
    let markdown = contentCache.get(path);
    if (!markdown) {
      markdown = await fetchMarkdownContent(path, file.branch);
      contentCache.set(path, markdown);
    }
    if (requestId !== pageRequest) return;
    elements.article.innerHTML = renderMarkdown(markdown, path, file.branch);
    elements.article.hidden = false;
    elements.source.href = getRepositoryUrl();
    document.title = `${getArticleTitle(markdown, path)} · Caderno Digital`;
    setLoading(false);
  } catch (error) {
    if (requestId !== pageRequest) return;
    showError(error instanceof Error ? error.message : "Ocorreu um erro inesperado.");
  }
  closeMobileNavigation();
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

function closeMobileNavigation() {
  document.body.classList.remove("mobile-nav-open");
  elements.mobileMenu.setAttribute("aria-expanded", "false");
}

function toggleTheme() {
  const dark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  elements.theme.setAttribute("aria-label", dark ? "Ativar tema claro" : "Ativar tema escuro");
  elements.highlightTheme.href = dark
    ? "https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.11.1/styles/github-dark.min.css"
    : "https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.11.1/styles/github.min.css";
  try {
    localStorage.setItem("notebook-theme", dark ? "dark" : "light");
  } catch {
    // O tema continua funcional mesmo quando o navegador bloqueia armazenamento local.
  }
}

function initializeTheme() {
  let savedTheme = "light";
  try {
    savedTheme = localStorage.getItem("notebook-theme") || "light";
  } catch {
    savedTheme = "light";
  }
  if (savedTheme === "dark") {
    document.documentElement.dataset.theme = "dark";
    elements.theme.setAttribute("aria-label", "Ativar tema claro");
    elements.highlightTheme.href = "https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.11.1/styles/github-dark.min.css";
  }
}

async function initialize() {
  elements.source.href = repository.url;
  initializeTheme();
  try {
    const result = await fetchMarkdownFiles();
    markdownFiles = result.files;
    elements.status.textContent = `${markdownFiles.length} arquivos Markdown`;
    renderNavigation();
    await openPage(pathFromHash());
  } catch (error) {
    elements.status.textContent = "Falha na conexão";
    showError(error instanceof Error ? error.message : "Não foi possível consultar o GitHub.");
  }
}

window.addEventListener("hashchange", () => openPage(pathFromHash()));
elements.search.addEventListener("input", () => renderNavigation(elements.search.value));
elements.focus.addEventListener("click", () => {
  const focused = document.body.classList.toggle("focus-mode");
  elements.focus.setAttribute("aria-pressed", String(focused));
});
elements.theme.addEventListener("click", toggleTheme);
elements.mobileMenu.addEventListener("click", () => {
  const open = document.body.classList.toggle("mobile-nav-open");
  elements.mobileMenu.setAttribute("aria-expanded", String(open));
});
elements.sidebarScrim.addEventListener("click", closeMobileNavigation);
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    elements.search.focus();
  }
  if (event.key === "Escape") closeMobileNavigation();
});

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initialize, { once: true });
} else {
  initialize();
}
