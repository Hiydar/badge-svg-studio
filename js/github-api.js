(function () {
  const CACHE_TTL_MS = 24 * 60 * 60 * 1000;

  const LANGUAGE_MAP = {
    Python: { label: "Python", slug: "python", color: "3776AB", category: "Languages" },
    JavaScript: { label: "JavaScript", slug: "javascript", color: "F7DF1E", category: "Languages" },
    TypeScript: { label: "TypeScript", slug: "typescript", color: "3178C6", category: "Languages" },
    Go: { label: "Go", slug: "go", color: "00ADD8", category: "Languages" },
    HTML: { label: "HTML5", slug: "html5", color: "E34F26", category: "Frontend" },
    CSS: { label: "CSS3", slug: "css3", color: "1572B6", category: "Frontend" },
    Shell: { label: "Linux", slug: "linux", color: "FCC624", category: "Cloud" },
    Dockerfile: { label: "Docker", slug: "docker", color: "2496ED", category: "Cloud" }
  };

  function readCache(username) {
    try {
      const raw = localStorage.getItem(`gh_lang_cache_${username.toLowerCase()}`);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (Date.now() - parsed.timestamp > CACHE_TTL_MS) return null;
      return parsed.items;
    } catch (_) {
      return null;
    }
  }

  function writeCache(username, items) {
    try {
      localStorage.setItem(
        `gh_lang_cache_${username.toLowerCase()}`,
        JSON.stringify({ timestamp: Date.now(), items })
      );
    } catch (_) {
      // تجاهل أخطاء التخزين المحلي
    }
  }

  async function fetchUserLanguages(username) {
    const cleanUser = String(username || "").trim();
    if (!cleanUser) {
      throw new Error("يرجى إدخال اسم مستخدم GitHub صالح.");
    }

    const cached = readCache(cleanUser);
    if (cached) {
      return { items: cached, fromCache: true };
    }

    const endpoint = `https://api.github.com/users/${encodeURIComponent(cleanUser)}/repos?sort=updated&per_page=10`;
    const response = await fetch(endpoint, {
      headers: { Accept: "application/vnd.github+json" }
    });

    if (!response.ok) {
      throw new Error("تعذّر جلب المستودعات من GitHub حالياً.");
    }

    const repos = await response.json();
    const seen = new Set();
    const extracted = [];

    for (const repo of repos) {
      const lang = repo && repo.language;
      if (!lang || seen.has(lang)) continue;
      seen.add(lang);

      const mapped = LANGUAGE_MAP[lang] || {
        label: lang,
        slug: lang.toLowerCase().replace(/[^a-z0-9]/g, ""),
        color: "232F3E",
        category: "Languages"
      };
      extracted.push(mapped);
    }

    writeCache(cleanUser, extracted);
    return { items: extracted, fromCache: false };
  }

  window.GitHubImporter = {
    fetchUserLanguages
  };
})();
