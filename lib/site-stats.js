import fs from "fs";
import path from "path";
import { queryColleges, getBsccEligibleList } from "./colleges-data.js";

const EXPLORER_JSON_PATH = path.join(
  process.cwd(),
  "data",
  "india-college-explorer.json"
);
const BSCC_JSON_PATH = path.join(
  process.cwd(),
  "data",
  "bihar-credit-card-colleges.json"
);

const STATS_CACHE_KEY = "__courseAdmissionSiteStatsV1";

function formatIsoMonthYear(date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) return "Current dataset";
  return date.toLocaleDateString("en-IN", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

function readDatasetFileMeta() {
  const explorerExists = fs.existsSync(EXPLORER_JSON_PATH);
  const bsccExists = fs.existsSync(BSCC_JSON_PATH);

  const explorerMtime = explorerExists ? fs.statSync(EXPLORER_JSON_PATH).mtime : null;
  const bsccMtime = bsccExists ? fs.statSync(BSCC_JSON_PATH).mtime : null;

  let explorerCount = 0;
  let explorerStates = 0;
  let explorerBsccFlagged = 0;
  let explorerNaac = 0;
  let explorerNirf = 0;
  let explorerNba = 0;

  if (explorerExists) {
    const raw = JSON.parse(fs.readFileSync(EXPLORER_JSON_PATH, "utf8"));
    explorerStates = Array.isArray(raw.meta?.states) ? raw.meta.states.length : 0;
    explorerBsccFlagged = Object.keys(raw.meta?.bs || {}).length;
    for (const rows of Object.values(raw.states || {})) {
      explorerCount += rows.length;
      for (const r of rows) {
        if (r[9]) explorerNaac += 1;
        const bsMeta = raw.meta?.bs?.[r[0]];
        const acc = String(bsMeta?.[1] || "").toUpperCase();
        if (acc.includes("NIRF")) explorerNirf += 1;
        if (acc.includes("NBA")) explorerNba += 1;
      }
    }
  }

  let bsccJsonCount = 0;
  let bsccJsonStates = 0;
  let bsccJsonGov = 0;
  let bsccJsonNaac = 0;
  let bsccJsonNirf = 0;
  let bsccJsonNba = 0;

  if (bsccExists) {
    const rows = JSON.parse(fs.readFileSync(BSCC_JSON_PATH, "utf8"));
    if (Array.isArray(rows)) {
      bsccJsonCount = rows.length;
      const stSet = new Set();
      for (const r of rows) {
        if (r.state) stSet.add(r.state);
        if (String(r.instituteType || "").toLowerCase().includes("gov")) bsccJsonGov += 1;
        const acc = String(r.accreditationType || "").toUpperCase();
        if (acc.includes("NAAC")) bsccJsonNaac += 1;
        if (acc.includes("NIRF")) bsccJsonNirf += 1;
        if (acc.includes("NBA")) bsccJsonNba += 1;
      }
      bsccJsonStates = stSet.size;
    }
  }

  const latestMtime =
    explorerMtime && bsccMtime
      ? explorerMtime > bsccMtime
        ? explorerMtime
        : bsccMtime
      : explorerMtime || bsccMtime;

  return {
    explorerMtimeMs: explorerMtime?.getTime() || 0,
    bsccMtimeMs: bsccMtime?.getTime() || 0,
    asOfDate: latestMtime ? latestMtime.toISOString().slice(0, 10) : null,
    asOfLabel: formatIsoMonthYear(latestMtime),
    raw: {
      explorerCount,
      explorerStates,
      explorerBsccFlagged,
      explorerNaac,
      explorerNirf,
      explorerNba,
      bsccJsonCount,
      bsccJsonStates,
      bsccJsonGov,
      bsccJsonNaac,
      bsccJsonNirf,
      bsccJsonNba,
    },
  };
}

/**
 * Single source of truth for all site-wide statistics.
 * Computed dynamically from the merged dataset (and Prisma if DATABASE_URL is configured).
 */
export async function getSiteStats() {
  const fileMeta = readDatasetFileMeta();
  const cached = globalThis[STATS_CACHE_KEY];
  if (
    cached &&
    cached.explorerMtimeMs === fileMeta.explorerMtimeMs &&
    cached.bsccMtimeMs === fileMeta.bsccMtimeMs &&
    !process.env.DATABASE_URL
  ) {
    return cached.data;
  }

  const [allRes, bsccList, naacRes, govRes] = await Promise.all([
    queryColleges({ page: 1, limit: 1 }),
    getBsccEligibleList(),
    queryColleges({ page: 1, limit: 1, naacOnly: true }),
    queryColleges({ page: 1, limit: 1, type: "Government" }),
  ]);

  const states = allRes.facets.states || [];
  const stateCountResults = await Promise.all(
    states.map(async (st) => {
      const r = await queryColleges({ state: st, page: 1, limit: 1 });
      return { state: st, count: r.pagination.total };
    })
  );

  const statesByCount = stateCountResults
    .filter((entry) => entry.count > 0)
    .sort((a, b) => b.count - a.count);

  const bsccStatesSet = new Set(
    bsccList.map((row) => row.State).filter(Boolean)
  );

  let nirfCount = 0;
  let nbaCount = 0;
  for (const row of bsccList) {
    const acc = String(row["Accreditation Type"] || "").toUpperCase();
    if (acc.includes("NIRF")) nirfCount += 1;
    if (acc.includes("NBA")) nbaCount += 1;
  }

  const data = {
    totalColleges: allRes.pagination.total,
    totalBscc: bsccList.length,
    totalStates: states.length,
    totalBsccStates: bsccStatesSet.size,
    totalNaac: naacRes.pagination.total,
    totalGovernment: govRes.pagination.total,
    totalNirfInBscc: nirfCount,
    totalNbaInBscc: nbaCount,
    states,
    statesByCount,
    streams: allRes.facets.streams || [],
    types: allRes.facets.types || [],
    asOfDate: fileMeta.asOfDate,
    asOfLabel: fileMeta.asOfLabel,
    sourceNote: `AISHE & BSCC portal exports (${fileMeta.asOfLabel})`,
    raw: fileMeta.raw,
  };

  if (!process.env.DATABASE_URL) {
    globalThis[STATS_CACHE_KEY] = {
      explorerMtimeMs: fileMeta.explorerMtimeMs,
      bsccMtimeMs: fileMeta.bsccMtimeMs,
      data,
    };
  }

  return data;
}
