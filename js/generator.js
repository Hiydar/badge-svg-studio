function validateBadgeInput({ label, hex }) {
  if (!label || !label.trim()) throw new Error("النص فارغ");
  if (label.trim().length > 40) throw new Error("النص طويل جداً (الحد الأقصى 40 حرفاً)");
  const cleanHex = hex.replace(/^#/, "").trim();
  if (!/^([0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(cleanHex)) {
    throw new Error("لون غير صالح (استخدم Hex مثل 3776AB)");
  }
  return cleanHex;
}

function encodeShieldsText(text) {
  const escaped = String(text).replace(/-/g, "--").replace(/_/g, "__").replace(/ /g, "_");
  return encodeURIComponent(escaped);
}

function buildShieldsBadge({ label, slug, hex, logoColor, style }) {
  const cleanHex = validateBadgeInput({ label, hex });
  const cleanLabel = label.trim();
  const cleanSlug = (slug || "").trim();
  const cleanLogoColor = (logoColor || "white").trim().replace(/^#/, "");
  const cleanStyle = style || "flat";

  const params = new URLSearchParams({ style: cleanStyle });
  if (cleanSlug) {
    params.set("logo", cleanSlug);
    params.set("logoColor", cleanLogoColor);
  }

  const url = `https://img.shields.io/badge/${encodeShieldsText(cleanLabel)}-${cleanHex}?${params.toString()}`;
  const safeMdLabel = cleanLabel.replace(/[\[\]]/g, "\\$&");
  const safeAltLabel = cleanLabel.replace(/"/g, "&quot;");

  return {
    url,
    label: cleanLabel,
    markdown: `![${safeMdLabel}](${url})`,
    html: `<img src="${url}" alt="${safeAltLabel}" />`
  };
}

function buildCustomSvg({ text, color }) {
  const safeText = (text || "TOOL").replace(/[<>&"']/g, "");
  const safeColor = color || "#1f6feb";
  const width = Math.max(120, safeText.length * 9 + 46);
  const height = 28;
  const dirAttr = /[\u0600-\u06FF]/.test(safeText) ? ' direction="rtl"' : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="${width}" height="${height}" rx="4" fill="${safeColor}" />
  <text x="12" y="17.5" fill="#ffffff" font-family="DejaVu Sans,Arial,sans-serif" font-size="10.5" font-weight="bold"${dirAttr}>${safeText}</text>
  <text x="${width - 6}" y="${height - 4}" fill="rgba(255,255,255,0.65)" font-family="sans-serif" font-size="6.5" font-weight="600" text-anchor="end">Haidar63</text>
</svg>`;
}

function triggerFileDownload(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
