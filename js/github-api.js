async function fetchUserLanguages(username, options = {}) {
  const cleanUser = (username || "").trim();
  if (!cleanUser) {
    throw new Error("يرجى إدخال اسم المستخدم على GitHub");
  }

  const perPage = options.perPage || 10;
  const ttlMs = options.ttlMs || 24 * 60 * 60 * 1000;
  const cacheKey = `gh_cache_${cleanUser.toLowerCase()}`;

  const cached = JSON.parse(localStorage.getItem(cacheKey) || "null");
  if (cached && (Date.now() - cached.ts) < ttlMs) {
    return {
      languages: cached.langs,
      fromCache: true,
      remaining: null
    };
  }

  const endpoint = `https://api.github.com/users/${encodeURIComponent(cleanUser)}/repos?per_page=${perPage}&sort=pushed`;
  const res = await fetch(endpoint);
  const remaining = res.headers.get("X-RateLimit-Remaining");

  if (!res.ok) {
    throw new Error("تعذر الوصول للمستخدم أو تم تجاوز حد الطلبات");
  }

  const repos = await res.json();
  const languages = [...new Set(repos.map(repo => repo.language).filter(Boolean))];
  localStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), langs: languages }));

  return {
    languages,
    fromCache: false,
    remaining
  };
}
