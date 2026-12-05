import {
  rawFileUrl,
  resolveRepositoryMedia,
  resolveRepositoryPath,
  repository,
} from "./githubService.js";

const TRUSTED_IFRAME_HOSTS = new Set([
  "youtube-nocookie.com", "www.youtube-nocookie.com", "youtube.com", "www.youtube.com", "m.youtube.com",
  "player.vimeo.com",
]);
const VIDEO_FILE = /\.(mp4|webm|ogg)(?:$|[?#])/i;

function escapeAttribute(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function videoEmbedUrl(value) {
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    let id = "";

    if (host === "youtu.be") {
      id = url.pathname.split("/").filter(Boolean)[0] || "";
    } else if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      id = url.searchParams.get("v") || url.pathname.match(/^\/(?:embed|shorts|live)\/([^/?]+)/)?.[1] || "";
    }
    if (id && /^[\w-]+$/.test(id)) {
      return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}`;
    }

    if (host === "vimeo.com" || host === "player.vimeo.com") {
      const vimeoId = url.pathname.match(/\/(?:video\/)?(\d+)/)?.[1];
      if (vimeoId) return `https://player.vimeo.com/video/${vimeoId}`;
    }
  } catch {
    return null;
  }
  return null;
}

function isVideoFile(value) {
  try {
    return VIDEO_FILE.test(new URL(value, window.location.href).pathname);
  } catch {
    return false;
  }
}

function createVideo(url, title = "Reproduzir vídeo") {
  return `<div class="media-frame"><video controls preload="metadata" playsinline aria-label="${escapeAttribute(title)}" src="${escapeAttribute(url)}"></video></div>`;
}

function createIframe(url, title = "Vídeo incorporado") {
  return `<div class="media-frame"><iframe src="${escapeAttribute(url)}" title="${escapeAttribute(title)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>`;
}

function isSafeLink(href) {
  try {
    const protocol = new URL(href, window.location.href).protocol;
    return ["http:", "https:", "mailto:"].includes(protocol);
  } catch {
    return false;
  }
}

function renderLink(token, markdownPath, branch) {
  const href = token.href || "";
  const title = token.title ? ` title="${escapeAttribute(token.title)}"` : "";
  const label = token.text || href;
  const embed = videoEmbedUrl(href);
  if (embed) return createIframe(embed, label);

  if (isVideoFile(href)) {
    return createVideo(resolveRepositoryMedia(href, markdownPath, branch), label);
  }

  const localMarkdownPath = /\.md(?:[?#]|$)/i.test(href)
    ? resolveRepositoryPath(href, markdownPath, branch)
    : null;
  const destination = localMarkdownPath && /\.md$/i.test(localMarkdownPath)
    ? `#${encodeURIComponent(localMarkdownPath)}`
    : resolveRepositoryMedia(href, markdownPath, branch);
  if (!isSafeLink(destination)) return escapeAttribute(label);
  const external = /^https?:\/\//i.test(destination);
  return `<a href="${escapeAttribute(destination)}"${title}${external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${label}</a>`;
}

function normalizeRawMedia(container, markdownPath, branch) {
  container.querySelectorAll("iframe").forEach((frame) => {
    let url;
    try {
      url = new URL(frame.getAttribute("src") || "", window.location.href);
    } catch {
      frame.remove();
      return;
    }

    if (url.protocol !== "https:" || !TRUSTED_IFRAME_HOSTS.has(url.hostname.toLowerCase())) {
      frame.remove();
      return;
    }
    frame.setAttribute("loading", "lazy");
    frame.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    frame.setAttribute("allowfullscreen", "");
    frame.setAttribute("title", frame.getAttribute("title") || "Vídeo incorporado");
    const wrapper = document.createElement("div");
    wrapper.className = "media-frame";
    frame.replaceWith(wrapper);
    wrapper.append(frame);
  });

  container.querySelectorAll("video[src], video source[src]").forEach((media) => {
    const source = media.getAttribute("src");
    if (source) media.setAttribute("src", resolveRepositoryMedia(source, markdownPath, branch));
  });
  container.querySelectorAll("video").forEach((video) => {
    video.setAttribute("controls", "");
    video.setAttribute("playsinline", "");
    if (!video.parentElement?.classList.contains("media-frame")) {
      const wrapper = document.createElement("div");
      wrapper.className = "media-frame";
      video.replaceWith(wrapper);
      wrapper.append(video);
    }
  });

  container.querySelectorAll("img[src]").forEach((image) => {
    image.setAttribute("src", resolveRepositoryMedia(image.getAttribute("src"), markdownPath, branch));
  });
}

export function renderMarkdown(markdown, markdownPath, branch) {
  const renderer = new window.marked.Renderer();
  renderer.link = (token) => renderLink(token, markdownPath, branch);
  renderer.code = ({ text, lang }) => {
    let highlighted;
    if (lang && window.hljs.getLanguage(lang)) {
      highlighted = window.hljs.highlight(text, { language: lang }).value;
    } else {
      highlighted = window.hljs.highlightAuto(text).value;
    }
    const languageClass = lang ? ` language-${escapeAttribute(lang)}` : "";
    return `<pre><code class="hljs${languageClass}">${highlighted}</code></pre>`;
  };

  const rendered = window.marked.parse(markdown, {
    gfm: true,
    breaks: false,
    renderer,
  });

  const sanitized = window.DOMPurify.sanitize(rendered, {
    ADD_TAGS: ["iframe", "video", "source"],
    ADD_ATTR: [
      "allow", "allowfullscreen", "controls", "playsinline", "preload", "loading",
      "referrerpolicy", "src", "title", "width", "height",
    ],
    FORBID_TAGS: ["object", "embed"],
    FORBID_ATTR: ["style", "onerror", "onclick"],
  });

  const template = document.createElement("template");
  template.innerHTML = sanitized;
  normalizeRawMedia(template.content, markdownPath, branch);

  if (markdownPath !== "README.md") {
    const source = document.createElement("p");
    source.className = "article-meta";
    const link = document.createElement("a");
    link.href = rawFileUrl(markdownPath, branch);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Abrir arquivo original no GitHub";
    source.append(link);
    template.content.prepend(source);
  }

  return template.innerHTML;
}

export function getArticleTitle(markdown, path) {
  const heading = markdown.match(/^#\s+(.+)$/m)?.[1];
  if (heading) return heading.replace(/[*_`]/g, "").trim();
  const basename = path.split("/").pop().replace(/\.md$/i, "");
  return basename.replace(/[-_]/g, " ").replace(/\b\w/g, (letter) => letter.toLocaleUpperCase("pt-BR"));
}

export function getRepositoryUrl() {
  return repository.url;
}
