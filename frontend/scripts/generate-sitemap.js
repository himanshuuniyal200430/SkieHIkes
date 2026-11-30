// Generates public/sitemap.xml automatically before every build (npm run build).
// - Fixed pages are listed in STATIC_ROUTES below.
// - Package pages (/packages/:slug) are fetched live from the backend API.
// To add a new fixed page (e.g. a blog), add one line to STATIC_ROUTES.

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const SITE_URL = (process.env.SITE_URL || "https://trekskies.com").replace(/\/+$/, "");
const API_URL = (
  process.env.VITE_API_URL || "https://skiehikes-backend.onrender.com/api"
).replace(/\/+$/, "");

const STATIC_ROUTES = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/packages", changefreq: "weekly", priority: "0.9" },
  { path: "/gallery", changefreq: "monthly", priority: "0.6" },
  { path: "/our-team", changefreq: "monthly", priority: "0.5" },
  { path: "/faq", changefreq: "monthly", priority: "0.5" },
  { path: "/contact", changefreq: "monthly", priority: "0.6" },
  { path: "/termsandconditions", changefreq: "yearly", priority: "0.3" },
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// The backend may be asleep (free hosting), so allow a long wait and retry.
async function fetchWithRetry(url, attempts = 3, timeoutMs = 60000) {
  let lastError;
  for (let i = 1; i <= attempts; i++) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(timer);
      if (!res.ok) throw new Error(`API responded with ${res.status}`);
      return await res.json();
    } catch (err) {
      lastError = err;
      console.warn(`Attempt ${i}/${attempts} failed: ${err.message}`);
      if (i < attempts) await sleep(5000);
    }
  }
  throw lastError;
}

async function getPackages() {
  try {
    const json = await fetchWithRetry(`${API_URL}/packages?limit=1000`);
    const list = Array.isArray(json) ? json : json.data || [];
    return list.filter((pkg) => pkg && pkg.slug);
  } catch (err) {
    console.warn(
      "⚠️  Could not fetch packages, sitemap will contain fixed pages only:",
      err.message
    );
    return [];
  }
}

const escapeXml = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

const toDate = (value) => {
  const d = value ? new Date(value) : new Date();
  return (isNaN(d) ? new Date() : d).toISOString().split("T")[0];
};

function buildXml(urls) {
  const entries = urls
    .map(
      (u) => `  <url>
    <loc>${escapeXml(SITE_URL + u.path)}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

async function main() {
  const today = toDate();
  const packages = await getPackages();

  const urls = [
    ...STATIC_ROUTES.map((r) => ({ ...r, lastmod: today })),
    ...packages.map((pkg) => ({
      path: `/packages/${encodeURIComponent(pkg.slug)}`,
      changefreq: "monthly",
      priority: "0.8",
      lastmod: toDate(pkg.updatedAt),
    })),
  ];

  const outPath = path.join(__dirname, "..", "public", "sitemap.xml");
  fs.writeFileSync(outPath, buildXml(urls), "utf-8");

  console.log(
    `✅ sitemap.xml written: ${STATIC_ROUTES.length} fixed pages + ${packages.length} packages`
  );
}

main();
