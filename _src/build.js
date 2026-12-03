// Builds the static site from _src/pages into the site root.
// Usage:  node _src/build.js
// Edit SITE below to change the developer name, email, domain or store links everywhere at once.

const fs = require("fs");
const path = require("path");

const SITE = {
  dev: "Hayder N AbdAli",
  tagline: "Indie mobile games, made with care",
  email: "hidar.najem@gmail.com",
  domain: "https://teknawy.click", // no trailing slash
  year: new Date().getFullYear(),
  apps: {
    domino: {
      name: "Crown Domino",
      pkg: "com.crowndomino.game",
      page: "games/crown-domino.html",
      icon: "assets/img/domino-icon.png",
    },
    arrow: {
      name: "Arrow Exit",
      pkg: "com.hidarnajm.arrowexit",
      page: "games/arrow-exit.html",
      icon: "assets/img/arrow-icon.png",
    },
  },
};
const play = (pkg) => `https://play.google.com/store/apps/details?id=${pkg}`;

const ROOT = path.resolve(__dirname, "..");
const PAGES = path.join(__dirname, "pages");

const NAV = [
  ["index.html", "Home"],
  ["games/index.html", "Games"],
  ["blog/index.html", "Blog"],
  ["about.html", "About"],
  ["contact.html", "Contact"],
];

const LOGO = `<svg viewBox="0 0 512 512" aria-hidden="true"><rect width="512" height="512" rx="112" fill="#1f2b42"/><rect x="112" y="118" width="288" height="78" rx="39" fill="#f5b84f"/><rect x="217" y="150" width="78" height="248" rx="39" fill="#f5b84f"/><circle cx="378" cy="372" r="34" fill="#fff"/></svg>`;

const badge = (k) =>
  `<a class="play-badge" href="${play(SITE.apps[k].pkg)}" target="_blank" rel="noopener"><img src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png" alt="Get ${SITE.apps[k].name} on Google Play" width="210" height="81"></a>`;
const BLURB = {
  domino: "Classic dominoes online with friends, or offline against the computer.",
  arrow: "Tap the arrows in the right order and clear the board. A calm logic puzzle.",
};

function fill(str, root) {
  return str
    .replace(/{{promo\.(\w+)}}/g, (_, k) =>
      `<div class="app-promo"><img src="${root}${SITE.apps[k].icon}" alt="" width="64" height="64"><div><strong>${SITE.apps[k].name}</strong><p>${BLURB[k]}</p></div>${badge(k)}</div>`)
    .replace(/{{badge\.(\w+)}}/g, (_, k) => badge(k))
    .replace(/{{play\.(\w+)}}/g, (_, k) => play(SITE.apps[k].pkg))
    .replace(/{{root}}/g, root)
    .replace(/{{dev}}/g, SITE.dev)
    .replace(/{{email}}/g, SITE.email)
    .replace(/{{domain}}/g, SITE.domain)
    .replace(/{{year}}/g, SITE.year);
}

function layout(meta, body, out) {
  const depth = out.split("/").length - 1;
  const root = "../".repeat(depth);
  const navActive = meta.nav || out;
  const nav = NAV.map(([href, label]) =>
    `<a href="${root}${href}"${navActive === href ? ' aria-current="page"' : ""}>${label}</a>`).join("");
  const url = `${SITE.domain}/${out === "index.html" ? "" : out}`;
  const title = meta.title === "home" ? `${SITE.dev} — ${SITE.tagline}` : `${meta.title} | ${SITE.dev}`;
  const ogImage = meta.image ? `${SITE.domain}/${meta.image}` : `${SITE.domain}/assets/img/domino-feature.jpg`;
  const jsonld = meta.jsonld ? `<script type="application/ld+json">${fill(JSON.stringify(meta.jsonld), root)}</script>` : "";

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${meta.description}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="${meta.type || "website"}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${meta.description}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${ogImage}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#1f2b42">
<meta name="google-site-verification" content="k-M0Wj5RI_p5N-It8eVOnpVdlRQbELvghkANK9J4iPM">
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1341061237626351" crossorigin="anonymous"></script>
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/assets/img/favicon-96.png" type="image/png" sizes="96x96">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@700;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${root}assets/css/style.css">
${jsonld}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap">
    <a class="logo" href="${root}index.html">${LOGO}<span>${SITE.dev}</span></a>
    <button class="menu-btn" aria-expanded="false" aria-controls="nav">Menu</button>
    <nav class="nav" id="nav" aria-label="Main">${nav}</nav>
  </div>
</header>
<main id="main">
${fill(body, root)}
</main>
<footer class="site-footer">
  <div class="wrap">
    <div class="cols">
      <div>
        <a class="logo" href="${root}index.html">${LOGO}<span>${SITE.dev}</span></a>
        <p class="muted" style="margin-top:10px;max-width:34ch">Independent developer of free mobile games for Android, available on Google Play.</p>
      </div>
      <div>
        <h4>Games</h4>
        <ul>
          <li><a href="${root}${SITE.apps.domino.page}">Crown Domino</a></li>
          <li><a href="${root}${SITE.apps.arrow.page}">Arrow Exit</a></li>
        </ul>
      </div>
      <div>
        <h4>Studio</h4>
        <ul>
          <li><a href="${root}blog/index.html">Blog</a></li>
          <li><a href="${root}about.html">About</a></li>
          <li><a href="${root}contact.html">Contact &amp; support</a></li>
        </ul>
      </div>
      <div>
        <h4>Legal</h4>
        <ul>
          <li><a href="${root}privacy-policy.html">Privacy policy</a></li>
          <li><a href="${root}terms.html">Terms of use</a></li>
          <li><a href="${root}delete-data.html">Delete your data</a></li>
        </ul>
      </div>
    </div>
    <div class="legal">© ${SITE.year} ${SITE.dev}. Google Play and the Google Play logo are trademarks of Google LLC.</div>
  </div>
</footer>
<script>
  (function () {
    var b = document.querySelector('.menu-btn'), n = document.getElementById('nav');
    b.addEventListener('click', function () {
      var o = n.classList.toggle('open'); b.setAttribute('aria-expanded', o);
    });
  })();
</script>
</body>
</html>
`;
}

// Each page file starts with a JSON block in an HTML comment: <!--{ ... }-->
const urls = [];
for (const file of fs.readdirSync(PAGES, { recursive: true })) {
  if (!file.endsWith(".html")) continue;
  const src = fs.readFileSync(path.join(PAGES, file), "utf8");
  const m = src.match(/^<!--([\s\S]*?)-->\s*/);
  if (!m) throw new Error(`Missing metadata in ${file}`);
  const meta = JSON.parse(m[1]);
  meta.description = fill(meta.description, "");
  const out = file.split(path.sep).join("/");
  const html = layout(meta, src.slice(m[0].length), out);
  const dest = path.join(ROOT, out);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, html);
  if (out !== "404.html") urls.push({ out, date: meta.date });
  console.log("built", out);
}

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(ROOT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${SITE.domain}/${u.out === "index.html" ? "" : u.out}</loc><lastmod>${u.date || today}</lastmod></url>`).join("\n")}
</urlset>
`);
fs.writeFileSync(path.join(ROOT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.domain}/sitemap.xml\n`);
console.log("built sitemap.xml, robots.txt");
