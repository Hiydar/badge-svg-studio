(function () {
  const SVG_NS = "http://www.w3.org/2000/svg";

  function sanitizeHex(hex) {
    const cleaned = String(hex || "").replace(/^#/, "").trim();
    return /^[0-9a-fA-F]{3,8}$/.test(cleaned) ? cleaned : "232F3E";
  }

  function buildShieldsUrl({ label, slug, color, style }) {
    const safeLabel = encodeURIComponent(String(label || "Badge").trim().replace(/-/g, "--"));
    const safeColor = sanitizeHex(color);
    const safeStyle = encodeURIComponent(String(style || "flat").trim());
    const safeSlug = encodeURIComponent(String(slug || "").trim().toLowerCase());

    const base = `https://img.shields.io/badge/${safeLabel}-${safeColor}`;
    const params = new URLSearchParams();
    params.set("style", safeStyle);
    if (safeSlug) {
      params.set("logo", safeSlug);
      params.set("logoColor", "white");
    }
    return `${base}?${params.toString()}`;
  }

  function buildSnippets({ label, slug, color, style }) {
    const url = buildShieldsUrl({ label, slug, color, style });
    const altText = String(label || "Badge").replace(/"/g, "&quot;");
    const html = `<img src="${url}" alt="${altText}" />`;
    const markdown = `![${String(label || "Badge")}](${url})`;
    return { url, html, markdown };
  }

  function createCustomBadgeSvgElement(text, bgColor) {
    const labelText = String(text || "CUSTOM TOOL").trim() || "CUSTOM TOOL";
    const fillHex = /^#[0-9a-fA-F]{6}$/.test(String(bgColor || "").trim())
      ? String(bgColor).trim()
      : "#1d6fe8";

    const width = Math.max(168, labelText.length * 10 + 48);
    const height = 42;

    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("xmlns", SVG_NS);
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    svg.setAttribute("width", String(width));
    svg.setAttribute("height", String(height));
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", labelText);

    const rect = document.createElementNS(SVG_NS, "rect");
    rect.setAttribute("x", "0");
    rect.setAttribute("y", "0");
    rect.setAttribute("width", String(width));
    rect.setAttribute("height", String(height));
    rect.setAttribute("rx", "6");
    rect.setAttribute("fill", fillHex);

    const mainText = document.createElementNS(SVG_NS, "text");
    mainText.setAttribute("x", String(Math.round(width / 2)));
    mainText.setAttribute("y", "24");
    mainText.setAttribute("text-anchor", "middle");
    mainText.setAttribute("fill", "#ffffff");
    mainText.setAttribute("font-family", "system-ui, -apple-system, sans-serif");
    mainText.setAttribute("font-size", "13");
    mainText.setAttribute("font-weight", "700");
    mainText.setAttribute("letter-spacing", "0.6");
    mainText.textContent = labelText;

    // توقيع Haidar63 الإلزامي المدمج في الزاوية السفلية اليمنى
    const sigText = document.createElementNS(SVG_NS, "text");
    sigText.setAttribute("x", String(width - 7));
    sigText.setAttribute("y", String(height - 5));
    sigText.setAttribute("text-anchor", "end");
    sigText.setAttribute("fill", "#ffffff");
    sigText.setAttribute("fill-opacity", "0.82");
    sigText.setAttribute("font-family", "system-ui, -apple-system, sans-serif");
    sigText.setAttribute("font-size", "7.5");
    sigText.setAttribute("font-weight", "600");
    sigText.textContent = "Haidar63";

    svg.appendChild(rect);
    svg.appendChild(mainText);
    svg.appendChild(sigText);

    return svg;
  }

  function serializeSvgElement(svgEl) {
    return new XMLSerializer().serializeToString(svgEl);
  }

  window.BadgeGenerator = {
    buildShieldsUrl,
    buildSnippets,
    createCustomBadgeSvgElement,
    serializeSvgElement
  };
})();
