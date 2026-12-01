(function () {
  const FALLBACK_ICONS = [
    { label: "CSS3", slug: "css3", color: "1572B6", category: "Frontend" },
    { label: "HTML5", slug: "html5", color: "E34F26", category: "Frontend" },
    { label: "TypeScript", slug: "typescript", color: "3178C6", category: "Languages" },
    { label: "JavaScript", slug: "javascript", color: "F7DF1E", category: "Languages" },
    { label: "Go", slug: "go", color: "00ADD8", category: "Languages" },
    { label: "Python", slug: "python", color: "3776AB", category: "Languages" },
    { label: "Docker", slug: "docker", color: "2496ED", category: "Cloud" },
    { label: "Redis", slug: "redis", color: "DC382D", category: "Databases" },
    { label: "PostgreSQL", slug: "postgresql", color: "4169E1", category: "Databases" },
    { label: "FastAPI", slug: "fastapi", color: "009688", category: "Backend" },
    { label: "Node.js", slug: "nodedotjs", color: "339933", category: "Backend" },
    { label: "React", slug: "react", color: "61DAFB", category: "Frontend" },
    { label: "Linux", slug: "linux", color: "FCC624", category: "Cloud" },
    { label: "AWS", slug: "amazonaws", color: "232F3E", category: "Cloud" }
  ];

  const STATS_KEY = "badge_svg_studio_stats_v1";

  const state = {
    icons: FALLBACK_ICONS.slice(),
    category: "All",
    search: "",
    stats: {
      generated: 0,
      copied: 0,
      up: 0,
      down: 0
    }
  };

  function loadStats() {
    try {
      const saved = JSON.parse(localStorage.getItem(STATS_KEY) || "null");
      if (saved && typeof saved === "object") {
        state.stats = {
          generated: Number(saved.generated) || 0,
          copied: Number(saved.copied) || 0,
          up: Number(saved.up) || 0,
          down: Number(saved.down) || 0
        };
      }
    } catch (_) {
      // تجاهل أخطاء التخزين المحلي
    }
  }

  function saveStats() {
    try {
      localStorage.setItem(STATS_KEY, JSON.stringify(state.stats));
    } catch (_) {
      // تجاهل أخطاء التخزين المحلي
    }
  }

  function renderStats() {
    document.getElementById("generated-count").textContent = String(state.stats.generated);
    document.getElementById("copied-count").textContent = String(state.stats.copied);
    document.getElementById("votes-summary").textContent = `👍 ${state.stats.up} / 👎 ${state.stats.down}`;
  }

  function incrementStat(key) {
    state.stats[key] = (Number(state.stats[key]) || 0) + 1;
    saveStats();
    renderStats();
  }

  function getCurrentBadgeConfig() {
    return {
      slug: document.getElementById("badge-slug").value,
      label: document.getElementById("badge-label").value,
      style: document.getElementById("badge-style").value,
      color: document.getElementById("badge-color").value
    };
  }

  function updateBadgePreviewAndSnippets(countGeneration) {
    const cfg = getCurrentBadgeConfig();
    const snippets = window.BadgeGenerator.buildSnippets(cfg);

    document.getElementById("html-snippet").value = snippets.html;
    document.getElementById("markdown-snippet").value = snippets.markdown;

    const previewBox = document.getElementById("badge-preview-box");
    previewBox.replaceChildren();

    const img = document.createElement("img");
    img.src = snippets.url;
    img.alt = cfg.label || "Badge";
    img.style.height = "28px";
    img.style.display = "block";
    previewBox.appendChild(img);

    if (countGeneration) {
      incrementStat("generated");
    }
  }

  function updateCustomSvgPreview() {
    const text = document.getElementById("custom-svg-text").value;
    const color = document.getElementById("custom-svg-color").value;
    const svgEl = window.BadgeGenerator.createCustomBadgeSvgElement(text, color);

    const preview = document.getElementById("custom-svg-preview");
    preview.replaceChildren(svgEl);
  }

  function renderIconsGrid() {
    const grid = document.getElementById("icons-grid");
    grid.replaceChildren();

    const q = state.search.trim().toLowerCase();
    const filtered = state.icons.filter((item) => {
      const matchCat = state.category === "All" || item.category === state.category;
      const matchQuery =
        !q ||
        item.label.toLowerCase().includes(q) ||
        item.slug.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });

    for (const item of filtered) {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "tool-card";

      const nameEl = document.createElement("span");
      nameEl.className = "tool-name";
      nameEl.textContent = item.label;

      const catEl = document.createElement("span");
      catEl.className = "tool-cat";
      catEl.textContent = item.category;

      card.appendChild(nameEl);
      card.appendChild(catEl);

      card.addEventListener("click", () => {
        document.getElementById("badge-label").value = item.label;
        document.getElementById("badge-slug").value = item.slug;
        document.getElementById("badge-color").value = item.color;
        updateBadgePreviewAndSnippets(true);
      });

      grid.appendChild(card);
    }
  }

  async function loadExternalIcons() {
    try {
      const res = await fetch("data/icons.json", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        state.icons = data;
        renderIconsGrid();
      }
    } catch (_) {
      // الإبقاء على القائمة الافتراضية الآمنة عند التشغيل المباشر
    }
  }

  async function copyText(text) {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
    } catch (_) {
      const temp = document.createElement("textarea");
      temp.value = text;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      document.body.removeChild(temp);
    }
    incrementStat("copied");
  }

  function downloadBlob(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function bindEvents() {
    document.getElementById("icon-search").addEventListener("input", (e) => {
      state.search = e.target.value;
      renderIconsGrid();
    });

    document.querySelectorAll("#category-filters .cat-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#category-filters .cat-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.category = btn.getAttribute("data-category") || "All";
        renderIconsGrid();
      });
    });

    ["badge-slug", "badge-label", "badge-style", "badge-color"].forEach((id) => {
      const el = document.getElementById(id);
      const evt = el.tagName === "SELECT" ? "change" : "input";
      el.addEventListener(evt, () => updateBadgePreviewAndSnippets(false));
    });

    document.getElementById("copy-html-btn").addEventListener("click", () => {
      copyText(document.getElementById("html-snippet").value);
    });

    document.getElementById("copy-md-btn").addEventListener("click", () => {
      copyText(document.getElementById("markdown-snippet").value);
    });

    document.getElementById("download-badge-svg-btn").addEventListener("click", async () => {
      const cfg = getCurrentBadgeConfig();
      const url = window.BadgeGenerator.buildShieldsUrl(cfg);
      try {
        const resp = await fetch(url);
        const svgText = await resp.text();
        downloadBlob(svgText, `${(cfg.label || "badge").toLowerCase()}-badge.svg`, "image/svg+xml;charset=utf-8");
        incrementStat("generated");
      } catch (_) {
        window.open(url, "_blank", "noopener,noreferrer");
      }
    });

    document.getElementById("vote-up-btn").addEventListener("click", () => incrementStat("up"));
    document.getElementById("vote-down-btn").addEventListener("click", () => incrementStat("down"));

    document.getElementById("reset-stats-btn").addEventListener("click", () => {
      state.stats = { generated: 0, copied: 0, up: 0, down: 0 };
      saveStats();
      renderStats();
    });

    document.getElementById("import-github-btn").addEventListener("click", async () => {
      const username = document.getElementById("github-username").value;
      const statusEl = document.getElementById("github-status");
      statusEl.textContent = "جاري جلب اللغات من GitHub...";
      try {
        const result = await window.GitHubImporter.fetchUserLanguages(username);
        if (result.items.length > 0) {
          const existingSlugs = new Set(state.icons.map((i) => i.slug.toLowerCase()));
          for (const item of result.items) {
            if (!existingSlugs.has(item.slug.toLowerCase())) {
              state.icons.push(item);
              existingSlugs.add(item.slug.toLowerCase());
            }
          }
          renderIconsGrid();
        }
        statusEl.textContent = result.fromCache
          ? "تم تحميل اللغات من الكاش المحلي (صالح لمدة 24 ساعة)."
          : "تم استيراد اللغات بنجاح من أحدث المستودعات.";
      } catch (err) {
        statusEl.textContent = err.message || "تعذّر الاستيراد حالياً.";
      }
    });

    ["custom-svg-text", "custom-svg-color"].forEach((id) => {
      document.getElementById(id).addEventListener("input", updateCustomSvgPreview);
    });

    document.getElementById("download-custom-svg-btn").addEventListener("click", () => {
      const text = document.getElementById("custom-svg-text").value;
      const color = document.getElementById("custom-svg-color").value;
      const svgEl = window.BadgeGenerator.createCustomBadgeSvgElement(text, color);
      const serialized = window.BadgeGenerator.serializeSvgElement(svgEl);
      const safeName = (text || "custom-icon").trim().toLowerCase().replace(/[^a-z0-9-_]+/g, "-") || "custom-icon";
      downloadBlob(serialized, `${safeName}.svg`, "image/svg+xml;charset=utf-8");
      incrementStat("generated");
    });
  }

  loadStats();
  renderStats();
  renderIconsGrid();
  updateBadgePreviewAndSnippets(false);
  updateCustomSvgPreview();
  bindEvents();
  loadExternalIcons();
})();
