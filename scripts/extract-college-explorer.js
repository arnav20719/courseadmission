const fs = require("fs");
const path = require("path");

function extractExplorerHtml(htmlPath, outPath) {
  const html = fs.readFileSync(htmlPath, "utf8");
  const scriptRe = /<script([^>]*)>([\s\S]*?)<\/script>/g;
  let meta = null;
  const states = {};
  let totalRows = 0;

  let match;
  while ((match = scriptRe.exec(html)) !== null) {
    const idMatch = match[1].match(/id="([^"]+)"/);
    if (!idMatch) continue;
    const id = idMatch[1];

    if (id === "meta") {
      meta = JSON.parse(match[2]);
    } else if (id.startsWith("s-")) {
      const stateSlug = id.slice(2);
      const rows = JSON.parse(match[2]);
      states[stateSlug] = rows;
      totalRows += rows.length;
    }
  }

  if (!meta || Object.keys(states).length === 0) {
    throw new Error("Could not find #meta or #s-* state scripts in HTML file.");
  }

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify({ meta, states }), "utf8");

  return {
    stateCount: Object.keys(states).length,
    totalRows,
    bytes: fs.statSync(outPath).size,
  };
}

if (require.main === module) {
  const inputPath =
    process.argv[2] ||
    path.join(__dirname, "../data/india-college-explorer.html");
  const outputPath =
    process.argv[3] ||
    path.join(__dirname, "../data/india-college-explorer.json");
  const result = extractExplorerHtml(inputPath, outputPath);
  console.log(
    `Extracted ${result.totalRows} institutions across ${result.stateCount} states/UTs (${(
      result.bytes /
      (1024 * 1024)
    ).toFixed(2)} MB) -> ${outputPath}`
  );
}

module.exports = { extractExplorerHtml };
