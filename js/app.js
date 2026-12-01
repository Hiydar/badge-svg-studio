const FALLBACK_ICONS = [
  { name: "Python", slug: "python", hex: "3776AB", logoColor: "white", cat: "Languages" },
  { name: "Go", slug: "go", hex: "00ADD8", logoColor: "white", cat: "Languages" },
  { name: "JavaScript", slug: "javascript", hex: "F7DF1E", logoColor: "black", cat: "Languages" },
  { name: "TypeScript", slug: "typescript", hex: "3178C6", logoColor: "white", cat: "Languages" },
  { name: "C", slug: "c", hex: "A8B9CC", logoColor: "black", cat: "Languages" },
  { name: "C++", slug: "cplusplus", hex: "00599C", logoColor: "white", cat: "Languages" },
  { name: "Rust", slug: "rust", hex: "000000", logoColor: "white", cat: "Languages" },
  { name: "HTML5", slug: "html5", hex: "E34F26", logoColor: "white", cat: "Frontend" },
  { name: "CSS3", slug: "css3", hex: "1572B6", logoColor: "white", cat: "Frontend" },
  { name: "React", slug: "react", hex: "61DAFB", logoColor: "black", cat: "Frontend" },
  { name: "Vue.js", slug: "vuedotjs", hex: "4FC08D", logoColor: "white", cat: "Frontend" },
  { name: "Tailwind CSS", slug: "tailwindcss", hex: "06B6D4", logoColor: "white", cat: "Frontend" },
  { name: "Node.js", slug: "nodedotjs", hex: "339933", logoColor: "white", cat: "Backend" },
  { name: "FastAPI", slug: "fastapi", hex: "009688", logoColor: "white", cat: "Backend" },
  { name: "Express", slug: "express", hex: "000000", logoColor: "white", cat: "Backend" },
  { name: "PostgreSQL", slug: "postgresql", hex: "4169E1", logoColor: "white", cat: "Databases" },
  { name: "MySQL", slug: "mysql", hex: "4479A1", logoColor: "white", cat: "Databases" },
  { name: "SQLite", slug: "sqlite", hex: "003B57", logoColor: "white", cat: "Databases" },
  { name: "Redis", slug: "redis", hex: "DC382D", logoColor: "white", cat: "Databases" },
  { name: "MongoDB", slug: "mongodb", hex: "47A248", logoColor: "white", cat: "Databases" },
  { name: "Docker", slug: "docker", hex: "2496ED", logoColor: "white", cat: "Cloud" },
  { name: "AWS", slug: "amazonaws", hex: "232F3E", logoColor: "white", cat: "Cloud" },
  { name: "Linux", slug: "linux", hex: "FCC624", logoColor: "black", cat: "Cloud" },
  { name: "Git", slug: "git", hex: "F05032", logoColor: "white", cat: "Cloud" },
  { name: "GitHub", slug: "github", hex: "181717", logoColor: "white", cat: "Cloud" },
  { name: "Cloudflare", slug: "cloudflare", hex: "F38020", logoColor: "white", cat: "Cloud" }
];

let iconsData = [...FALLBACK_ICONS];
let activeCat = "All";
let currentBadgeUrl = "";
let currentMarkdown = "";
let currentHtml = "";

const metrics = {
  generated: Number(localStorage.getItem("m_gen") || 0),
  copied: Number(localStorage.getItem("m_copy") || 0),
  up: Number(localStorage.getItem("m_up") || 0),
  down: Number(localStorage.getItem("m_down") || 0)
};

function showToast(msg) {
  const el = document.getElementById("toastMsg");
  el.textContent = msg;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    el.textContent = "";
  }, 2200);
}

function updateMetricsUI() {
  localStorage.setItem("m_gen", metrics.generated);
  localStorage.setItem("m_copy", metrics.copied);
  localStorage.setItem("m_up", metrics.up);
  localStorage.setItem("m_down", metrics.down);
  document.getElementById("metricsBar").textContent =
    `الشارات المولّدة: ${metrics.generated} | نسخ الكود: ${metrics.copied} | التقييم: 👍 ${metrics.up} / 👎 ${metrics.down}`;
}

function renderBadge() {
  const errEl = document.getElementById("validationError");
  const label = document.getElementById("badgeLabel").value;
  const slug = document.getElementById("badgeSlug").value;
  const hex = document.getElementById("badgeHex").value;
  const logoColor = document.getElementById("logoColor").value;
  const style = document.getElementById("badgeStyle").value;

  try {
    const built = buildShieldsBadge({ label, slug, hex, logoColor, style });
    errEl.textContent = "";

    currentBadgeUrl = built.url;
    currentMarkdown = built.markdown;
    currentHtml = built.html;

    const previewBox = document.getElementById("badgePreview");
    previewBox.replaceChildren();
    const img = document.createElement("img");
    img.src = built.url;
    img.alt = built.label;
    img.onerror = () => {
      img.alt = "تعذر تحميل الشارة";
    };
    previewBox.appendChild(img);

    document.getElementById("htmlOutput").textContent = currentHtml;
    document.getElementById("markdownOutput").textContent = currentMarkdown;

    metrics.generated += 1;
    updateMetricsUI();
  } catch (err) {
    errEl.textContent = err.message;
  }
}

function renderCustomSvgPreview() {
  const text = document.getElementById("customSvgText").value;
  const color = document.getElementById("customSvgColor").value;
  const svg = buildCustomSvg({ text, color });
  document.getElementById("customSvgPreview").innerHTML = svg;
  return svg;
}

function renderIconsGrid() {
  const query = document.getElementById("searchInput").value.toLowerCase().trim();
  const grid = document.getElementById("iconsGrid");
  grid.replaceChildren();

  const filtered = iconsData.filter(item => {
    const matchCat = activeCat === "All" || item.cat === activeCat;
    const matchSearch = !query || item.name.toLowerCase().includes(query) || item.cat.toLowerCase().includes(query);
    return matchCat && matchSearch;
  });

  if (!filtered.length) {
    const emptyMsg = document.createElement("p");
    emptyMsg.className = "notice";
    emptyMsg.textContent = "لا توجد نتائج مطابقة";
    emptyMsg.style.gridColumn = "1 / -1";
    grid.appendChild(emptyMsg);
    return;
  }

  filtered.forEach(item => {
    const card = document.createElement("div");
    card.className = "icon-item";

    const title = document.createElement("strong");
    title.textContent = item.name;

    const category = document.createElement("small");
    category.textContent = item.cat;

    card.appendChild(title);
    card.appendChild(category);

    card.onclick = () => {
      document.getElementById("badgeLabel").value = item.name;
      document.getElementById("badgeSlug").value = item.slug;
      document.getElementById("badgeHex").value = item.hex;
      document.getElementById("logoColor").value = item.logoColor || "white";
      renderBadge();
    };

    grid.appendChild(card);
  });
}

async function loadIconsJson() {
  try {
    const res = await fetch("data/icons.json");
    if (!res.ok) throw new Error("Fallback");
    const data = await res.json();
    if (Array.isArray(data) && data.length > 0) {
      iconsData = data;
    }
  } catch {
    iconsData = [...FALLBACK_ICONS];
  } finally {
    renderIconsGrid();
  }
}

function bindEvents() {
  document.getElementById("importGhBtn").addEventListener("click", async () => {
    const username = document.getElementById("ghUsername").value;
    const statusEl = document.getElementById("ghStatus");
    const langsEl = document.getElementById("ghLanguages");
    langsEl.replaceChildren();

    if (!username.trim()) return;
    statusEl.textContent = "جاري جلب البيانات من GitHub API...";

    try {
      const result = await fetchUserLanguages(username);
      statusEl.textContent = result.fromCache
        ? "تم التحميل من الكاش المحلي (صالح لمدة 24 ساعة) — 0 طلب API."
        : `تم الجلب (1 طلب) | المتبقي في الساعة: ${result.remaining ?? "غير معروف"}`;

      result.languages.forEach(lang => {
        const btn = document.createElement("button");
        btn.className = "filter-btn";
        btn.textContent = lang;
        btn.onclick = () => {
          document.getElementById("badgeLabel").value = lang;
          document.getElementById("badgeSlug").value = lang.toLowerCase().replace(/[^a-z0-9]/g, "");
          renderBadge();
        };
        langsEl.appendChild(btn);
      });
    } catch (err) {
      statusEl.textContent = `خطأ: ${err.message}`;
    }
  });

  document.getElementById("categoryFilters").addEventListener("click", e => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    document.querySelectorAll("#categoryFilters .filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeCat = btn.dataset.cat;
    renderIconsGrid();
  });

  document.getElementById("searchInput").addEventListener("input", renderIconsGrid);

  ["badgeLabel", "badgeSlug", "badgeHex", "logoColor", "badgeStyle"].forEach(id => {
    document.getElementById(id).addEventListener("input", renderBadge);
  });

  document.getElementById("copyHtmlBtn").addEventListener("click", async () => {
    if (!currentHtml) return;
    await navigator.clipboard.writeText(currentHtml);
    metrics.copied += 1;
    updateMetricsUI();
    showToast("تم نسخ كود HTML!");
  });

  document.getElementById("copyMdBtn").addEventListener("click", async () => {
    if (!currentMarkdown) return;
    await navigator.clipboard.writeText(currentMarkdown);
    metrics.copied += 1;
    updateMetricsUI();
    showToast("تم نسخ كود Markdown!");
  });

  document.getElementById("downloadSvgBtn").addEventListener("click", async () => {
    if (!currentBadgeUrl) return;
    try {
      const res = await fetch(currentBadgeUrl);
      const svgText = await res.text();
      const slugName = (document.getElementById("badgeLabel").value.trim() || "badge")
        .toLowerCase()
        .replace(/\s+/g, "-");
      triggerFileDownload(`${slugName}-badge.svg`, svgText, "image/svg+xml");
      showToast("تم تحميل ملف SVG!");
    } catch {
      showToast("تعذر تنزيل SVG مباشرة؛ يمكنك نسخ HTML أو Markdown.");
    }
  });

  document.getElementById("voteUpBtn").addEventListener("click", () => {
    metrics.up += 1;
    updateMetricsUI();
    showToast("شكراً لتقييمك 👍");
  });

  document.getElementById("voteDownBtn").addEventListener("click", () => {
    metrics.down += 1;
    updateMetricsUI();
    showToast("تم تسجيل الملاحظة 👎");
  });

  document.getElementById("resetMetricsBtn").addEventListener("click", () => {
    metrics.generated = 0;
    metrics.copied = 0;
    metrics.up = 0;
    metrics.down = 0;
    updateMetricsUI();
    showToast("تم تصفير العدادات");
  });

  ["customSvgText", "customSvgColor"].forEach(id => {
    document.getElementById(id).addEventListener("input", renderCustomSvgPreview);
  });

  document.getElementById("exportCustomSvgBtn").addEventListener("click", () => {
    const svg = renderCustomSvgPreview();
    triggerFileDownload("custom-badge.svg", svg, "image/svg+xml");
    showToast("تم تحميل الأيقونة المخصصة!");
  });
}

bindEvents();
updateMetricsUI();
loadIconsJson();
renderBadge();
renderCustomSvgPreview();
