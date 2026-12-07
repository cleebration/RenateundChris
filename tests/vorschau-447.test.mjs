// Auftrag 447: jede gebaute Seite hat Vorschaubild (og:image) und die Zeile „Ein Kunstprojekt von cleebration“ im Fuß.
// Läuft nach `npm run build` gegen dist/.
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
const DIST = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..", "dist");
const seiten = [];
(function lauf(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) lauf(p); else if (e.name.endsWith(".html")) seiten.push(p); } })(DIST);
let mitFuss = 0, ohneBild = [], ohneZeile = [];
for (const p of seiten) {
  const h = fs.readFileSync(p, "utf8");
  if (!h.includes('<footer class="site')) continue; // nur Seiten mit Website-Fuß (Atlas-App u. a. eigene Hülle)
  mitFuss++;
  if (!/<meta property="og:image" content="https:\/\/[^"]+"/.test(h)) ohneBild.push(path.relative(DIST, p));
  if (!h.includes("Ein Kunstprojekt von <a href=\"https://www.cleebration.com\"")) ohneZeile.push(path.relative(DIST, p));
}
assert.ok(mitFuss > 5, `zu wenige Seiten mit Fuß: ${mitFuss}`);
assert.deepEqual(ohneBild, [], "Seiten ohne Vorschaubild");
assert.deepEqual(ohneZeile, [], "Seiten ohne Kunstprojekt-Zeile");
console.log(`vorschau-447: ${mitFuss}/${mitFuss} Seiten mit Vorschaubild + Kunstprojekt-Zeile`);
