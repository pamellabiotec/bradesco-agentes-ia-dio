const OWNER = "pamellabiotec";
const REPOSITORY = "bradesco-agentes-ia-dio";
const API_ROOT = `https://api.github.com/repos/${OWNER}/${REPOSITORY}`;

export const repository = {
  owner: OWNER,
  name: REPOSITORY,
  url: `https://github.com/${OWNER}/${REPOSITORY}`,
};

async function fetchResponse(url) {
  const response = await fetch(url, {
    headers: { Accept: "application/vnd.github+json" },
  });

  if (!response.ok) {
    if (response.status === 403 || response.status === 429) {
      const reset = response.headers.get("x-ratelimit-reset");
      const resetText = reset
        ? ` Tente novamente após ${new Date(Number(reset) * 1000).toLocaleTimeString("pt-BR")}.`
        : "";
      throw new Error(`O GitHub limitou as requisições da API.${resetText}`);
    }
    if (response.status === 404) {
      throw new Error("O repositório ou o arquivo solicitado não foi encontrado.");
    }
    throw new Error(`Falha ao consultar o GitHub (HTTP ${response.status}).`);
  }

  return response;
}

export async function fetchMarkdownFiles() {
  const repositoryResponse = await fetchResponse(API_ROOT);
  const repositoryInfo = await repositoryResponse.json();
  const branch = repositoryInfo.default_branch;
  const treeResponse = await fetchResponse(`${API_ROOT}/git/trees/${encodeURIComponent(branch)}?recursive=1`);
  const tree = await treeResponse.json();

  if (tree.truncated) {
    throw new Error("A árvore de arquivos do repositório excedeu o limite da API do GitHub.");
  }

  const files = tree.tree
    .filter((entry) => entry.type === "blob" && /\.md$/i.test(entry.path))
    .map((entry) => ({ path: entry.path, branch }))
    .sort((a, b) => a.path.localeCompare(b.path, "pt-BR"));

  return { files, branch };
}

export async function fetchMarkdownContent(path, branch) {
  const url = rawFileUrl(path, branch);
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Não foi possível carregar "${path}" (HTTP ${response.status}).`);
  }
  return response.text();
}

export function rawFileUrl(path, branch) {
  const encodedPath = path.split("/").map(encodeURIComponent).join("/");
  return `https://raw.githubusercontent.com/${OWNER}/${REPOSITORY}/${encodeURIComponent(branch)}/${encodedPath}`;
}

export function resolveRepositoryPath(href, markdownPath, branch) {
  try {
    const source = new URL(href, rawFileUrl(markdownPath, branch));
    if (source.hostname !== "raw.githubusercontent.com"
      || source.pathname.split("/").slice(1, 3).join("/") !== `${OWNER}/${REPOSITORY}`) {
      return null;
    }

    const prefix = `/${OWNER}/${REPOSITORY}/${encodeURIComponent(branch)}/`;
    if (!source.pathname.startsWith(prefix)) return null;
    return decodeURIComponent(source.pathname.slice(prefix.length));
  } catch {
    return null;
  }
}

export function resolveRepositoryMedia(href, markdownPath, branch) {
  const relativePath = resolveRepositoryPath(href, markdownPath, branch);
  return relativePath ? rawFileUrl(relativePath, branch) : href;
}
