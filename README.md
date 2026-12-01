# ⚡ GitHub Badge & Tool Icon Studio

A lightweight, zero-cost ($0) web tool for generating developer tool badges, programming language badges, and custom SVG icons for GitHub `README.md` files without relying on complex backends or `Base64` data URIs restricted by GitHub Camo.

## ✨ Key Features

* **Searchable & Filterable Icon Library:** Browse tools by category (`Languages`, `Frontend`, `Backend`, `Databases`, `Cloud`) or filter instantly via search.
* **GitHub Language Importer:** Fetch languages from a GitHub user's recent repositories with a 24-hour `localStorage` cache to reduce API rate-limit usage.
* **Full Badge Customization:** Configure badge `Label`, Simple Icons `Slug`, background `Hex` color, `Logo Color`, and badge `Style` (`flat`, `for-the-badge`, `flat-square`, `plastic`).
* **Ready-to-Use HTML & Markdown:** Copy standard Markdown or HTML `<img>` snippets directly for `README.md` files, or download badges as `.svg`.
* **Custom SVG Badge Generator:** Create clean `.svg` badges with a permanent, compact `Haidar63` corner signature that preserves label clarity.
* **Local Usage Metrics:** Track generated badges, copy actions, and feedback votes in `localStorage`, with one-click reset support.

## 📁 Project Structure

```text
github-badge-studio/
├── index.html          # Main application markup
├── css/
│   └── style.css       # Dark mode styling and responsive layout
├── js/
│   ├── app.js          # UI rendering, event handling, and metrics
│   ├── generator.js    # Shields.io URL encoding and custom SVG builder
│   └── github-api.js   # GitHub REST API fetcher and 24-hour cache
└── data/
    └── icons.json      # Tool icons and category dataset
```

## 🚀 Getting Started

1. Upload or clone the `github-badge-studio` directory into a repository on [GitHub](https://github).
2. Enable **GitHub Pages** (`Settings > Pages`) to host it directly in the browser, or run it locally using a static server such as VS Code Live Server or `python -m http.server`.

## 🛠️ Built With

* **HTML5 & CSS3** (Responsive Dark Mode UI)
* **Vanilla JavaScript** (Safe DOM construction, URL encoding, `localStorage`)
* **Shields.io** ([Shields.io](https://shields.io)) for badge rendering
* **GitHub REST API** for repository language discovery

## 👤 Author & Signature

* **Haidar63** — Embedded automatically as a compact signature in exported custom SVG badges.
