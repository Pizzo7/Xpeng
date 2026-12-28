/**
 * Checks the site folder against public/: missing pictures and films, unknown
 * models, homepage sections and links, and files that are too heavy.
 * Run with: npm run check:site
 */
import fs from "node:fs";
import path from "node:path";

// Visitors get the smaller sizes from build-images.mjs, so originals may be larger than what is sent.
const MAX_IMAGE_KB = 2000;
const MAX_FILM_MB = 5;
const SECTIONS = ["hero", "finder", "films", "why", "interiors", "experience", "values", "news", "warranty", "app"];
const ROUTES = {
  "/": true, "/models": true, "/test-drive": true, "/contact": true, "/privacy": true, "/terms": true,
  "/about": "about", "/charging-points": "charging", "/news": "news", "/ownership": "ownership",
  "/services": "services", "/showrooms": "showrooms",
};

const errors = [];
const warnings = [];
const used = new Set();
const read = (file) => JSON.parse(fs.readFileSync(path.join("site", file), "utf8"));

const config = read("config.json");
const home = read("home.json");
const lineup = read("models/lineup.json");
const technology = read("pages/technology.json");
const ids = lineup.models.map((model) => model.id);

const existing = new Set();
(function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = `${dir}/${entry.name}`;
    if (file === "public/_img") continue; // made by build-images.mjs
    if (entry.isDirectory()) walk(file);
    else existing.add(file.slice("public".length));
  }
})("public");

/** Exact match, so "Hero.webp" for "hero.webp" is caught here and not first on a Linux server. */
function needFile(url, where) {
  if (used.has(url)) return;
  used.add(url);
  if (!existing.has(url)) {
    errors.push(`${where}: public${url} is missing`);
    return;
  }
  const size = fs.statSync(`public${url}`).size;
  if (/\.(mp4|webm)$/.test(url) && size > MAX_FILM_MB * 1024 ** 2)
    warnings.push(`public${url} is ${(size / 1024 ** 2).toFixed(1)} MB. Keep films under ${MAX_FILM_MB} MB.`);
  if (/\.(webp|jpe?g|png|avif)$/.test(url) && size > MAX_IMAGE_KB * 1024)
    warnings.push(`public${url} is ${Math.round(size / 1024)} KB. Keep pictures under ${MAX_IMAGE_KB} KB.`);
}
const full = (name, folder) => (name.startsWith("/") ? name : `/models/${folder}/${name}`);
const picture = (name, folder, where) => {
  const url = full(name, folder);
  needFile(/\.\w+$/.test(url) ? url : `${url}.webp`, where);
};

function checkLink(href, where) {
  const word = href.match(/^\{links\.(\w+)\}/)?.[1];
  if (word && !config.links[word])
    warnings.push(`${where}: links.${word} is not set in config.json, so links to it are hidden`);
  if (!href.startsWith("/")) return;
  const route = href.split(/[?#]/)[0] || "/";
  if (href === "/#app" && !home.sections.includes("app") && config.pages.app)
    errors.push(`${where}: "${href}" points to the app section, which is not on the homepage`);
  if (route in ROUTES) return;
  const [, kind, slug] = route.split("/");
  if (kind === "models" && ids.includes(slug)) return;
  if (kind === "technology" && technology.pages.some((page) => page.slug === slug)) return;
  errors.push(`${where}: "${href}" is not a page on this site`);
}

/** Looks through a content file for pictures, films, models and links. */
function scan(value, where, folder = "") {
  if (Array.isArray(value)) return value.forEach((item) => scan(item, where, folder));
  if (!value || typeof value !== "object") return;
  const own = typeof value.model === "string" ? value.model : folder;
  if (typeof value.model === "string" && !ids.includes(value.model))
    errors.push(`${where}: model "${value.model}" is not in site/models/lineup.json`);
  if (typeof value.image === "string") picture(value.image, own, where);
  if (typeof value.video === "string") needFile(full(value.video, own), where);
  if (typeof value.file === "string") {
    picture(value.file, own, where);
    needFile(full(`${value.file}.mp4`, own), where);
  }
  if (typeof value.href === "string") checkLink(value.href, where);
  for (const child of Object.values(value)) scan(child, where, own);
}

// Settings
needFile(config.logo.src, "config.json");
if (config.logo.srcOnDark) needFile(config.logo.srcOnDark, "config.json");
for (const key of ["id", "brand", "siteName", "country", "locale", "siteUrl", "phone", "whatsapp", "email"])
  if (!config[key]) errors.push(`config.json: "${key}" is empty`);
if (config.pages.news && !config.links.news) errors.push('config.json: news is on, but "links.news" is empty');
if (config.pages.app) {
  if (config.links.appStore) needFile("/app/appstore.png", "config.json");
  if (config.links.googlePlay) needFile("/app/google-play.png", "config.json");
  scan(config.app, "config.json");
}
scan([config.menu, config.footer], "config.json");

// Homepage: only the sections that are shown
for (const key of home.sections) {
  if (!SECTIONS.includes(key)) errors.push(`home.json: unknown section "${key}". Use: ${SECTIONS.join(", ")}`);
  if (key === "app" || (key === "news" && !config.pages.news)) continue;
  scan(home[key], "home.json");
}

// Models
scan(lineup.models, "models/lineup.json");
const index = fs.readFileSync("site/models/index.ts", "utf8");
for (const id of ids) {
  picture(`/models/finder/${id}`, "", "models/lineup.json");
  picture(`/models/menu/${id}`, "", "models/lineup.json");
  if (!fs.existsSync(`site/models/${id}.json`)) {
    errors.push(`site/models/${id}.json is missing`);
    continue;
  }
  if (!index.includes(`./${id}.json`)) errors.push(`site/models/index.ts does not import ${id}.json`);
  const { studio, ...page } = read(`models/${id}.json`);
  if (page.id !== id) errors.push(`models/${id}.json: "id" is "${page.id}"`);
  for (const color of studio.colors) picture(`studio/${color.image}`, id, `models/${id}.json`);
  const where = `models/${id}.json`;
  scan(page, where, id);
  for (const block of page.chapters.flatMap((chapter) => chapter.blocks)) scan(block, where, id);
}

// Pages that are switched on
for (const file of fs.readdirSync("site/pages")) {
  const key = file.replace(".json", "");
  if (config.pages[key] === false) continue;
  scan(read(`pages/${file}`), `pages/${file}`);
}

const spare = [...existing].filter((url) => !used.has(url) && !url.startsWith("/app/"));
if (spare.length > 0) {
  const mb = spare.reduce((sum, url) => sum + fs.statSync(`public${url}`).size, 0) / 1024 ** 2;
  warnings.push(`${spare.length} files in public (${mb.toFixed(1)} MB) are not used. List them with: npm run check:site -- --unused`);
  if (process.argv.includes("--unused")) spare.sort().forEach((url) => console.log(`  public${url}`));
}

warnings.forEach((text) => console.log(`Warning  ${text}`));
errors.forEach((text) => console.error(`Error    ${text}`));
console.log(errors.length ? `\n${errors.length} problem(s) to fix.` : `\nSite content is complete: ${ids.length} models, ${used.size} media files checked.`);
process.exit(errors.length ? 1 : 0);
