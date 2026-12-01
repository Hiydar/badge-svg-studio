  function createCustomBadgeSvgElement(text, bgColor) {
    const labelText = String(text || "NETWORKS").trim() || "NETWORKS";
    const fillHex = /^#[0-9a-fA-F]{6}$/.test(String(bgColor || "").trim())
      ? String(bgColor).trim()
      : "#162436";

    const width = Math.max(210, labelText.length * 11 + 88);
    const height = 46;

    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("xmlns", SVG_NS);
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    svg.setAttribute("width", String(width));
    svg.setAttribute("height", String(height));
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", `${labelText} badge by Haidar63`);
    svg.style.display = "block";
    svg.style.maxWidth = "100%";
    svg.style.height = "auto";

    // خلفية الشارة الرئيسية
    const rect = document.createElementNS(SVG_NS, "rect");
    rect.setAttribute("x", "0");
    rect.setAttribute("y", "0");
    rect.setAttribute("width", String(width));
    rect.setAttribute("height", String(height));
    rect.setAttribute("rx", "8");
    rect.setAttribute("fill", fillHex);
    rect.setAttribute("stroke", "#ffffff");
    rect.setAttribute("stroke-opacity", "0.22");
    rect.setAttribute("stroke-width", "1");
    svg.appendChild(rect);

    // أيقونة الشبكات (عقد وروابط) على اليسار
    const iconGroup = document.createElementNS(SVG_NS, "g");
    iconGroup.setAttribute("transform", "translate(12, 11)");
    iconGroup.setAttribute("stroke", "#ffffff");
    iconGroup.setAttribute("stroke-width", "1.8");
    iconGroup.setAttribute("fill", fillHex);

    const line1 = document.createElementNS(SVG_NS, "line");
    line1.setAttribute("x1", "12");
    line1.setAttribute("y1", "4");
    line1.setAttribute("x2", "4");
    line1.setAttribute("y2", "18");

    const line2 = document.createElementNS(SVG_NS, "line");
    line2.setAttribute("x1", "12");
    line2.setAttribute("y1", "4");
    line2.setAttribute("x2", "20");
    line2.setAttribute("y2", "18");

    const line3 = document.createElementNS(SVG_NS, "line");
    line3.setAttribute("x1", "4");
    line3.setAttribute("y1", "18");
    line3.setAttribute("x2", "20");
    line3.setAttribute("y2", "18");

    const nodeTop = document.createElementNS(SVG_NS, "circle");
    nodeTop.setAttribute("cx", "12");
    nodeTop.setAttribute("cy", "4");
    nodeTop.setAttribute("r", "3");
    nodeTop.setAttribute("fill", "#ffffff");

    const nodeLeft = document.createElementNS(SVG_NS, "circle");
    nodeLeft.setAttribute("cx", "4");
    nodeLeft.setAttribute("cy", "18");
    nodeLeft.setAttribute("r", "3");
    nodeLeft.setAttribute("fill", "#ffffff");

    const nodeRight = document.createElementNS(SVG_NS, "circle");
    nodeRight.setAttribute("cx", "20");
    nodeRight.setAttribute("cy", "18");
    nodeRight.setAttribute("r", "3");
    nodeRight.setAttribute("fill", "#ffffff");

    iconGroup.appendChild(line1);
    iconGroup.appendChild(line2);
    iconGroup.appendChild(line3);
    iconGroup.appendChild(nodeTop);
    iconGroup.appendChild(nodeLeft);
    iconGroup.appendChild(nodeRight);
    svg.appendChild(iconGroup);

    // فاصل عمودي خفيف بين الأيقونة والنص
    const divider = document.createElementNS(SVG_NS, "line");
    divider.setAttribute("x1", "44");
    divider.setAttribute("y1", "9");
    divider.setAttribute("x2", "44");
    divider.setAttribute("y2", String(height - 9));
    divider.setAttribute("stroke", "#ffffff");
    divider.setAttribute("stroke-opacity", "0.25");
    divider.setAttribute("stroke-width", "1");
    svg.appendChild(divider);

    // نص الشارة الرئيسي
    const mainText = document.createElementNS(SVG_NS, "text");
    mainText.setAttribute("x", String(Math.round((width + 44) / 2)));
    mainText.setAttribute("y", "26");
    mainText.setAttribute("text-anchor", "middle");
    mainText.setAttribute("fill", "#ffffff");
    mainText.setAttribute("font-family", "system-ui, -apple-system, 'Segoe UI', sans-serif");
    mainText.setAttribute("font-size", "14");
    mainText.setAttribute("font-weight", "700");
    mainText.setAttribute("letter-spacing", "0.8");
    mainText.textContent = labelText;
    svg.appendChild(mainText);

    // توقيع Haidar63 في الزاوية السفلية اليمنى
    const sigText = document.createElementNS(SVG_NS, "text");
    sigText.setAttribute("x", String(width - 8));
    sigText.setAttribute("y", String(height - 5));
    sigText.setAttribute("text-anchor", "end");
    sigText.setAttribute("fill", "#ffffff");
    sigText.setAttribute("fill-opacity", "0.9");
    sigText.setAttribute("font-family", "system-ui, -apple-system, 'Segoe UI', sans-serif");
    sigText.setAttribute("font-size", "8");
    sigText.setAttribute("font-weight", "700");
    sigText.textContent = "Haidar63";
    svg.appendChild(sigText);

    return svg;
  }
