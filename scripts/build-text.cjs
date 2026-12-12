// index.html is the source of truth; regenerate the plain view after changes.
const fs = require("node:fs");
let html = fs.readFileSync("index.html", "utf8");
function replaceOnce(pattern, replacement, label) {
  if (!pattern.test(html)) throw new Error("Missing expected " + label);
  html = html.replace(pattern, replacement);
}
replaceOnce(/<style>[\s\S]*?<\/style>/, "", "style block");
replaceOnce(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, "", "structured data");
replaceOnce(/<img class="hero-image"[^>]*>/, "", "hero image");
replaceOnce(/<title>[^<]*<\/title>/, "<title>Textansicht | Christian Engelhardt</title>", "title");
replaceOnce(/<link rel="alternate"[^>]*>/, "", "alternate link");
replaceOnce(/<a href="\/text.html">Textansicht<\/a>/, '<a href="/">Gestaltete Ansicht</a>', "view link");
fs.writeFileSync("text.html", html);
