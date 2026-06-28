import fs from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const dataPath = path.join(root, "people-data.js");
const source = await fs.readFile(dataPath, "utf8");
const sourceMatch = source.match(/const PEOPLE_SOURCE = ([\s\S]*?);\n\nfunction makePeopleItems/);

if (!sourceMatch) {
  throw new Error("PEOPLE_SOURCE not found");
}

const PEOPLE_SOURCE = Function(`return ${sourceMatch[1]}`)();
const categories = ["scientist", "politician"];
const userAgent = "mtgame-local-people-quiz/1.0";

for (const category of categories) {
  for (const name of PEOPLE_SOURCE[category]) {
    await collectOne(category, name);
  }
}

async function collectOne(category, name) {
  const slug = slugifyPersonName(name);
  const outputPath = path.join(root, "assets", "people", category, `${slug}.jpg`);

  try {
    await fs.access(outputPath);
    return;
  } catch {}

  const imageTitle = await findWikidataImageTitle(name);
  if (!imageTitle) {
    console.log(`skip: ${name}`);
    return;
  }

  const imageUrl = await getCommonsImageUrl(imageTitle);
  if (!imageUrl) {
    console.log(`skip: ${name}`);
    return;
  }

  const response = await fetch(imageUrl, { headers: { "User-Agent": userAgent } });
  if (!response.ok) {
    console.log(`fail: ${name}`);
    return;
  }

  await fs.mkdir(path.dirname(outputPath), { recursive: true });
  await fs.writeFile(outputPath, Buffer.from(await response.arrayBuffer()));
  console.log(`saved: ${name}`);
}

async function findWikidataImageTitle(name) {
  const query = `
SELECT ?image WHERE {
  ?item rdfs:label "${name}"@ko.
  ?item wdt:P18 ?image.
}
LIMIT 1`;

  const url = `https://query.wikidata.org/sparql?format=json&query=${encodeURIComponent(query)}`;
  const response = await fetch(url, { headers: { "User-Agent": userAgent, Accept: "application/sparql-results+json" } });
  if (!response.ok) return "";

  const data = await response.json();
  const value = data.results?.bindings?.[0]?.image?.value;
  if (!value) return "";

  return decodeURIComponent(value.split("/").pop());
}

async function getCommonsImageUrl(title) {
  const url = new URL("https://commons.wikimedia.org/w/api.php");
  url.searchParams.set("action", "query");
  url.searchParams.set("format", "json");
  url.searchParams.set("titles", `File:${title}`);
  url.searchParams.set("prop", "imageinfo");
  url.searchParams.set("iiprop", "url");
  url.searchParams.set("iiurlwidth", "640");
  url.searchParams.set("origin", "*");

  const response = await fetch(url, { headers: { "User-Agent": userAgent } });
  if (!response.ok) return "";

  const data = await response.json();
  const page = Object.values(data.query?.pages || {})[0];
  return page?.imageinfo?.[0]?.thumburl || page?.imageinfo?.[0]?.url || "";
}

function slugifyPersonName(name) {
  return name
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
}
