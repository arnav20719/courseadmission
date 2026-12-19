import fs from "fs";
import path from "path";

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
const STORE_CACHE_KEY = "__indiaExplorerStoreV2";

const STREAM_RULES = [
  [
    /\b(medical|mbbs|aiims|dental|nursing|paramedical|ayurved|homeopath|homoeopath|unani|siddha|physiotherapy|health sciences|hospital)\b/i,
    "Medical",
  ],
  [/\b(pharma|pharmacy|pharmaceutical)\b/i, "Pharmacy"],
  [
    /\b(engineering|polytechnic|iit|nit|iiit|institute of technology|technical campus|technological)\b/i,
    "Engineering",
  ],
  [
    /\b(management|business school|iim|mba|bba|pgdm|commerce and management)\b/i,
    "Management",
  ],
  [/\b(law|vidhi|legal studies|jurisprudence)\b/i, "Law"],
  [
    /\b(agricultur|horticult|veterinary|fishery|forestry|krishi)\b/i,
    "Agriculture",
  ],
  [
    /\b(education|teacher|teachers|shikshan|shiksha|prashikshan|b\.ed|d\.el\.ed|ttc|t\.t\.c)\b/i,
    "Education",
  ],
  [
    /\b(industrial training|i\.t\.i|i\.t\.c|iti|itc)\b/i,
    "Vocational / ITI",
  ],
  [
    /\b(computer|infotech|information technology|bca|mca|software)\b/i,
    "Computer Applications",
  ],
  [
    /\b(arts|science|commerce|sanskrit|mahavidyalaya|degree college|p\.g\. college|pg college|mahila)\b/i,
    "Arts, Science & Commerce",
  ],
];

const STATE_ALIASES = {
  "the dadra and nagar haveli and daman and diu":
    "Dadra and Nagar Haveli and Daman and Diu",
};

function normalizeStateName(raw) {
  const cleaned = String(raw || "").trim();
  const alias = STATE_ALIASES[cleaned.toLowerCase()];
  return alias || cleaned;
}

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function normalizeWebsite(raw) {
  const val = String(raw || "").trim();
  if (!val || val === "-" || val.toLowerCase() === "na") return null;
  if (/^https?:\/\//i.test(val)) return val;
  return `https://${val}`;
}

function normalizeOwnershipType(management) {
  const m = String(management || "").toLowerCase();
  if (!m || m === "not listed" || m === "university") return "Other";
  if (m.includes("un-aided") || m.includes("unaided")) return "Private";
  if (m.includes("aided")) return "Government Aided";
  if (m.includes("private")) return "Private";
  if (
    m.includes("government") ||
    m.includes("public") ||
    m.includes("central") ||
    m.includes("national importance") ||
    m.includes("local body") ||
    m.includes("legislature") ||
    m.includes("open university")
  ) {
    return "Government";
  }
  return "Other";
}

function inferStream(name, collegeType, enriched) {
  const text = `${name} ${
    Array.isArray(enriched?.Courses) ? enriched.Courses.join(" ") : ""
  }`;
  for (const [pattern, stream] of STREAM_RULES) {
    if (pattern.test(text)) return stream;
  }
  if (collegeType === "University") return "Multi-disciplinary";
  return "General";
}

function buildAbout(item) {
  const parts = [`${item.name} is`];
  const descriptor = [item.management !== "Not listed" ? item.management : null, item.collegeType]
    .filter(Boolean)
    .join(" ");
  parts.push(`a ${descriptor || "higher education institution"}`);
  if (item.city || item.state) {
    parts.push(`located in ${[item.city, item.state].filter(Boolean).join(", ")}`);
  }
  let sentence = `${parts.join(" ")}.`;
  if (item.establishedYear) {
    sentence += ` Established in ${item.establishedYear}.`;
  }
  if (item.affiliatingUniversity) {
    const univType = item.affiliatingUniversityType
      ? ` (${item.affiliatingUniversityType})`
      : "";
    sentence += ` Affiliated with ${item.affiliatingUniversity}${univType}.`;
  }
  if (item.naacGrade) {
    const cgpa = item.naacCgpa ? ` (CGPA ${item.naacCgpa})` : "";
    sentence += ` NAAC accredited with grade ${item.naacGrade}${cgpa}.`;
  }
  if (item.bsccEligible) {
    sentence += " Listed as eligible under the Bihar Student Credit Card (BSCC) scheme.";
  }
  return sentence;
}

function normalizeNameKey(name) {
  return String(name || "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function loadBsccOfficialRows() {
  if (!fs.existsSync(BSCC_JSON_PATH)) return [];
  try {
    const parsed = JSON.parse(fs.readFileSync(BSCC_JSON_PATH, "utf8"));
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.warn("Failed to read BSCC JSON:", err?.message || err);
    return [];
  }
}

function loadExplorerStore() {
  const bsccMtime = fs.existsSync(BSCC_JSON_PATH)
    ? fs.statSync(BSCC_JSON_PATH).mtimeMs
    : 0;
  if (
    globalThis[STORE_CACHE_KEY] &&
    globalThis[STORE_CACHE_KEY].bsccMtime === bsccMtime
  ) {
    return globalThis[STORE_CACHE_KEY];
  }

  const hasExplorer = fs.existsSync(EXPLORER_JSON_PATH);
  const officialBsccRows = loadBsccOfficialRows();

  if (!hasExplorer && officialBsccRows.length === 0) {
    const empty = {
      colleges: [],
      bySlug: new Map(),
      byCode: new Map(),
      enrichedByCode: new Map(),
      bsccColleges: [],
      facets: { states: [], streams: [], types: [], managements: [] },
    };
    globalThis[STORE_CACHE_KEY] = empty;
    return empty;
  }

  const raw = hasExplorer
    ? JSON.parse(fs.readFileSync(EXPLORER_JSON_PATH, "utf8"))
    : { meta: { states: [], di: [], ct: [], mg: [], un: [], bs: {}, pe: [], pen: [] }, states: {} };
  const { meta, states } = raw;

  const stateSet = new Set();
  const streamSet = new Set();
  const typeSet = new Set();
  const managementSet = new Set();

  const colleges = [];
  const bySlug = new Map();
  const byCode = new Map();
  const byStateAndName = new Map();
  const byStateDistAndName = new Map();
  const enrichedByCode = new Map();
  const matchedOfficialCodes = new Set();
  const bsccColleges = [];

  for (const stateEntry of meta.states || []) {
    const [rawStateName, stateSlug] = stateEntry;
    const stateName = normalizeStateName(rawStateName);
    const canonicalStateSlug = slugify(stateName);
    const rows = states[stateSlug] || [];
    stateSet.add(stateName);

    for (const r of rows) {
      const code = r[0];
      const name = String(r[1] || "").trim();
      if (!code || !name) continue;

      const city = meta.di[r[2]] || "";
      const website = normalizeWebsite(r[3]);
      const establishedYear = r[4] ? String(r[4]) : null;
      const setting = r[5] ? "Rural" : "Urban";
      const collegeType = meta.ct[r[6]] || "College";
      const management = meta.mg[r[7]] || "Not listed";
      const type = normalizeOwnershipType(management);
      const univRaw = r[8] >= 0 && meta.un[r[8]] ? meta.un[r[8]].split("||") : ["", ""];
      const affiliatingUniversity = univRaw[0] || null;
      const affiliatingUniversityType = univRaw[1] || null;
      const naacGrade = r[9] || null;
      const naacCgpa = r[10] || null;
      const periodIdx = typeof r[11] === "number" ? r[11] : -1;
      const naacPeriod = periodIdx >= 0 ? meta.pe?.[periodIdx] || null : null;
      const naacReportYear = periodIdx >= 0 ? meta.pen?.[periodIdx] || null : null;
      const enriched = r[12] || null;
      const bsccRaw = meta.bs?.[code] || null;
      const bsccInfo = bsccRaw
        ? {
            instituteType: bsccRaw[0] || "",
            accreditation: bsccRaw[1] || "",
            validUpto: bsccRaw[2] || "",
          }
        : null;

      const stream = inferStream(name, collegeType, enriched);
      const baseSlug = slugify(name) || "institution";
      const slug = `${baseSlug}-${code.toLowerCase()}`;

      streamSet.add(stream);
      typeSet.add(type);
      if (management && management !== "Not listed") {
        managementSet.add(management);
      }

      const item = {
        id: code,
        aisheCode: code,
        slug,
        name,
        state: stateName,
        stateSlug: canonicalStateSlug,
        city,
        stream,
        type,
        management,
        collegeType,
        establishedYear,
        setting,
        website,
        affiliatingUniversity,
        affiliatingUniversityType,
        naacGrade,
        naacCgpa,
        naacPeriod,
        naacReportYear,
        bsccEligible: Boolean(bsccInfo),
        bsccInfo,
        hasRichDetails: Boolean(enriched),
        fees_ug_inr: null,
      };

      colleges.push(item);
      bySlug.set(slug, item);
      byCode.set(code.toLowerCase(), item);
      const normName = normalizeNameKey(name);
      if (normName) {
        const stateKey = `${canonicalStateSlug}:${normName}`;
        if (!byStateAndName.has(stateKey)) {
          byStateAndName.set(stateKey, item);
        }
        const distKey = normalizeNameKey(city);
        if (distKey) {
          const distStateKey = `${canonicalStateSlug}:${distKey}:${normName}`;
          if (!byStateDistAndName.has(distStateKey)) {
            byStateDistAndName.set(distStateKey, item);
          }
        }
      }
      if (enriched) {
        enrichedByCode.set(code, enriched);
      }
    }
  }

  // Merge official Bihar Student Credit Card portal entries
  for (const row of officialBsccRows) {
    const stateName = normalizeStateName(row.state || "Bihar");
    const stateSlug = slugify(stateName);
    const normName = normalizeNameKey(row.name);
    const distKey = normalizeNameKey(row.district);
    const candidate =
      (distKey && byStateDistAndName.get(`${stateSlug}:${distKey}:${normName}`)) ||
      byStateAndName.get(`${stateSlug}:${normName}`);
    const existing =
      candidate && !matchedOfficialCodes.has(candidate.aisheCode) ? candidate : null;

    const bsccInfo = {
      instituteType: row.instituteType || "Private",
      accreditation: row.accreditationType || "",
      validUpto: row.accreditationValidUpto || "",
      collegeCode: row.collegeCode,
    };

    if (existing) {
      existing.bsccEligible = true;
      existing.bsccCode = row.collegeCode;
      existing.bsccStatus = row.status || "Active";
      existing.pincode = existing.pincode || row.pincode || null;
      existing.email = existing.email || row.email || null;
      existing.bsccInfo = bsccInfo;
      if (!existing.affiliatingUniversity && row.university) {
        existing.affiliatingUniversity = row.university;
      }
      bySlug.set(row.slug, existing);
      matchedOfficialCodes.add(existing.aisheCode);
      bsccColleges.push(existing);
    } else {
      const stream = inferStream(row.name, "College", null);
      const type = row.instituteType || "Private";
      stateSet.add(stateName);
      streamSet.add(stream);
      typeSet.add(type);

      const bsccItem = {
        id: `BSCC-${row.collegeCode}`,
        aisheCode: `BSCC-${row.collegeCode}`,
        bsccCode: row.collegeCode,
        bsccStatus: row.status || "Active",
        slug: row.slug,
        name: row.name,
        state: stateName,
        stateSlug,
        city: row.district || "",
        pincode: row.pincode || null,
        email: row.email || null,
        stream,
        type,
        management: type,
        collegeType: "BSCC Listed Institution",
        establishedYear: null,
        setting: null,
        website: null,
        affiliatingUniversity: row.university || null,
        affiliatingUniversityType: null,
        naacGrade: row.accreditationType === "NAAC" ? "NAAC" : null,
        naacCgpa: null,
        naacPeriod: null,
        naacReportYear: null,
        bsccEligible: true,
        bsccInfo,
        hasRichDetails: false,
        fees_ug_inr: null,
      };

      colleges.push(bsccItem);
      bySlug.set(row.slug, bsccItem);
      byCode.set(`bscc-${row.collegeCode.toLowerCase()}`, bsccItem);
      bsccColleges.push(bsccItem);
    }
  }

  for (const item of colleges) {
    if (item.bsccEligible && !matchedOfficialCodes.has(item.aisheCode) && !item.bsccCode) {
      bsccColleges.push(item);
    }
  }

  const sortKey = (v) => String(v || "").replace(/^[^a-z0-9]+/i, "");
  colleges.sort((a, b) => sortKey(a.name).localeCompare(sortKey(b.name)));
  bsccColleges.sort((a, b) => sortKey(a.name).localeCompare(sortKey(b.name)));

  const store = {
    bsccMtime,
    colleges,
    bySlug,
    byCode,
    enrichedByCode,
    bsccColleges,
    facets: {
      states: [...stateSet].sort(),
      streams: [...streamSet].sort(),
      types: [...typeSet].sort(),
      managements: [...managementSet].sort(),
    },
  };

  globalThis[STORE_CACHE_KEY] = store;
  return store;
}

async function loadPrismaCollegesIfConfigured() {
  if (!process.env.DATABASE_URL) return [];
  try {
    const { prisma } = await import("@/lib/prisma");
    return await prisma.college.findMany({
      orderBy: { name: "asc" },
      select: {
        id: true,
        name: true,
        slug: true,
        state: true,
        city: true,
        stream: true,
        type: true,
        fees_ug_inr: true,
      },
    });
  } catch (err) {
    console.warn("Prisma college query skipped:", err?.message || err);
    return [];
  }
}

export async function queryColleges({
  page = 1,
  limit = 20,
  search = "",
  state = "",
  stream = "",
  type = "",
  district = "",
  bsccOnly = false,
  naacOnly = false,
} = {}) {
  const store = loadExplorerStore();
  const dbColleges = await loadPrismaCollegesIfConfigured();

  let source = store.colleges;
  let facets = store.facets;

  if (dbColleges.length > 0) {
    const seen = new Set(dbColleges.map((c) => c.slug));
    source = [...dbColleges, ...store.colleges.filter((c) => !seen.has(c.slug))];
    source.sort((a, b) => a.name.localeCompare(b.name));
    facets = {
      ...store.facets,
      states: [
        ...new Set([...store.facets.states, ...dbColleges.map((c) => c.state).filter(Boolean)]),
      ].sort(),
      streams: [
        ...new Set([...store.facets.streams, ...dbColleges.map((c) => c.stream).filter(Boolean)]),
      ].sort(),
      types: [
        ...new Set([...store.facets.types, ...dbColleges.map((c) => c.type).filter(Boolean)]),
      ].sort(),
    };
  }

  const q = search.trim().toLowerCase();
  const streamLower = stream.trim().toLowerCase();
  const districtLower = district.trim().toLowerCase();

  const filtered = source.filter((c) => {
    if (state && c.state !== state) return false;
    if (type && c.type !== type) return false;
    if (streamLower && !String(c.stream || "").toLowerCase().includes(streamLower)) {
      return false;
    }
    if (districtLower && String(c.city || "").toLowerCase() !== districtLower) {
      return false;
    }
    if (bsccOnly && !c.bsccEligible) return false;
    if (naacOnly && !c.naacGrade) return false;
    if (q) {
      const matchName = c.name.toLowerCase().includes(q);
      const matchCity = String(c.city || "").toLowerCase().includes(q);
      const matchCode = String(c.aisheCode || "").toLowerCase().includes(q);
      if (!matchName && !matchCity && !matchCode) return false;
    }
    return true;
  });

  const safePage = Math.max(1, Number(page) || 1);
  const safeLimit = Math.min(2000, Math.max(1, Number(limit) || 20));
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / safeLimit));
  const skip = (safePage - 1) * safeLimit;
  const colleges = filtered.slice(skip, skip + safeLimit);

  return {
    colleges,
    pagination: {
      page: safePage,
      limit: safeLimit,
      total,
      totalPages,
    },
    facets,
  };
}

export async function findCollegeBySlug(slug) {
  if (!slug) return null;

  if (process.env.DATABASE_URL) {
    try {
      const { prisma } = await import("@/lib/prisma");
      const dbCollege = await prisma.college.findUnique({
        where: { slug },
        include: { courses: true },
      });
      if (dbCollege) return dbCollege;
    } catch (err) {
      console.warn("Prisma college lookup skipped:", err?.message || err);
    }
  }

  const store = loadExplorerStore();
  let match = store.bySlug.get(slug);
  if (!match) {
    const codeMatch = slug.match(/([cu]-\d+)$/i);
    if (codeMatch) {
      match = store.byCode.get(codeMatch[1].toLowerCase());
    } else {
      match = store.byCode.get(slug.toLowerCase());
    }
  }
  if (!match) return null;

  const enrichedSections = store.enrichedByCode.get(match.aisheCode) || null;
  const courses = Array.isArray(enrichedSections?.Courses)
    ? enrichedSections.Courses.map((line) => ({
        name: line,
        duration: null,
        fees: null,
      }))
    : [];

  return {
    ...match,
    about: buildAbout(match),
    courses,
    enrichedSections,
  };
}

export async function getBsccEligibleList() {
  if (process.env.DATABASE_URL) {
    try {
      const { prisma } = await import("@/lib/prisma");
      const rows = await prisma.$queryRaw`
        SELECT 
          "id",
          "College Name",
          "University",
          "State",
          "District Name",
          "Pincode",
          "Institute Type",
          "slug"
        FROM "BiharCreditCardCollege"
        ORDER BY "College Name" ASC
      `;
      if (Array.isArray(rows) && rows.length > 0) return rows;
    } catch (err) {
      console.warn("Prisma BSCC query skipped:", err?.message || err);
    }
  }

  const store = loadExplorerStore();
  return store.bsccColleges.map((c) => ({
    id: c.id,
    collegeCode: c.bsccCode || c.aisheCode,
    "College Name": c.name,
    University: c.affiliatingUniversity || "—",
    State: c.state,
    "District Name": c.city || "—",
    Pincode: c.pincode || "—",
    "Institute Email": c.email || null,
    "Institute Type":
      c.bsccInfo?.instituteType && c.bsccInfo.instituteType !== "Not Available"
        ? c.bsccInfo.instituteType
        : c.type,
    "Accreditation Type": c.bsccInfo?.accreditation || c.naacGrade || null,
    "Accreditation Valid Upto": c.bsccInfo?.validUpto || null,
    Status: c.bsccStatus || "Active",
    slug: c.slug,
  }));
}
