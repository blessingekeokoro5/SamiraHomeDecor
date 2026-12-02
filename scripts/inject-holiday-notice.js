const fs = require("node:fs");
const path = require("node:path");

const assets = [
  ["holiday-closure.css", '  <link rel="stylesheet" href="/css/holiday-closure.css?v=3">'],
  ["holiday-closure.js", '  <script defer src="/js/holiday-closure.js?v=4"></script>'],
];

const skip = new Set(["assets", "node_modules", "netlify", "scripts", "gift-photos", "vendor"]);
function addNotice(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || skip.has(entry.name)) continue;
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      addNotice(file);
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      const html = fs.readFileSync(file, "utf8");
      if (!/<\/head>/i.test(html)) continue;
      let updated = html.replace(/<script>HolidayClosure\.mount\(\);<\/script>\s*/g, "");
      for (const [name, tag] of assets) {
        if (updated.includes(name)) {
          // Preserve script order for pages that explicitly use HolidayClosure.
          updated = updated.replace(
            name === "holiday-closure.js" ? /holiday-closure\.js\?v=\d+/g : /holiday-closure\.css\?v=\d+/g,
            name + (name.endsWith(".js") ? "?v=4" : "?v=3"),
          );
        } else {
          updated = updated.replace(/<\/head>/i, closing => tag + "\n" + closing);
        }
      }
      if (updated !== html) fs.writeFileSync(file, updated);
    }
  }
}

addNotice(path.join(__dirname, ".."));
