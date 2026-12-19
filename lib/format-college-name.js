// Pure, memoized formatter for raw college names from AISHE & BSCC datasets.
// Keeps raw data and URLs untouched; call everywhere a college name renders.

const ACRONYMS = new Set([
  "IIT",
  "NIT",
  "IIIT",
  "IIM",
  "AIIMS",
  "BITS",
  "NITTE",
  "SSBT",
  "KCES",
  "GNDU",
  "MBA",
  "BBA",
  "BCA",
  "MCA",
  "ITI",
  "ITC",
  "DAV",
  "MGM",
  "JSS",
  "GITAM",
  "VIT",
  "SRM",
  "AICTE",
  "NAAC",
  "NBA",
  "NIRF",
  "BSCC",
  "AISHE",
  "MBBS",
  "BDS",
  "BAMS",
  "BHMS",
  "NIFT",
  "NID",
  "NLU",
  "IISC",
  "IISER",
  "IIEST",
  "IGNOU",
  "BHU",
  "JNU",
  "AMU",
  "DTU",
  "NSUT",
  "NSIT",
  "PG",
  "UG",
  "PGDM",
  "LLB",
  "LLM",
  "B.ED",
  "M.ED",
  "D.EL.ED",
  "B.SC",
  "M.SC",
  "B.COM",
  "M.COM",
  "B.TECH",
  "M.TECH",
  "B.PHARM",
  "M.PHARM",
  "D.PHARM",
  "B.ARCH",
  "B.DES",
  "B.A",
  "M.A",
  "B.E",
  "M.E",
  "CO.",
  "SC",
  "ST",
  "OBC",
  "EWS",
  "NCR",
  "UT",
  "UP",
  "MP",
  "AP",
  "HP",
  "UK",
  "JK",
  "HR",
  "MH",
  "TN",
  "WB",
  "CG",
  "OD",
  "USA",
]);

const ROMAN_NUMERALS = new Set([
  "I",
  "II",
  "III",
  "IV",
  "V",
  "VI",
  "VII",
  "VIII",
  "IX",
  "X",
]);

const SMALL_WORDS = new Set([
  "of",
  "and",
  "the",
  "for",
  "in",
  "at",
  "to",
  "on",
  "by",
  "de",
  "cum",
]);

const TITLE_ABBREVIATIONS = {
  "B.ED.": "B.Ed.",
  "M.ED.": "M.Ed.",
  "D.EL.ED.": "D.El.Ed.",
  "B.SC.": "B.Sc.",
  "M.SC.": "M.Sc.",
  "B.COM.": "B.Com.",
  "M.COM.": "M.Com.",
  "B.TECH.": "B.Tech.",
  "M.TECH.": "M.Tech.",
  "PH.D.": "Ph.D.",
  "PT.": "Pt.",
  "PT": "Pt",
  "SMT.": "Smt.",
  "DR.": "Dr.",
  "ST.": "St.",
  "PROF.": "Prof.",
  "SRI.": "Sri.",
  "SHRI.": "Shri.",
  "MD.": "Md.",
  "KH.": "Kh.",
  "CH.": "Ch.",
  "MRS.": "Mrs.",
  "MR.": "Mr.",
  "MS.": "Ms.",
  "LTD.": "Ltd.",
  "PVT.": "Pvt.",
  "GOVT.": "Govt.",
  "DIST.": "Dist.",
  "DISTT.": "Distt.",
  "TECH.": "Tech.",
  "UNIV.": "Univ.",
  "ENGG.": "Engg.",
  "MGMT.": "Mgmt.",
};

const LEADING_CODE_RE = /^\s*([A-Za-z]?-?\d+)\s*[-–—]\s*(.+)$/;
const DOTTED_INITIAL_RE = /^(?:[A-Za-z]\.){2,}[A-Za-z]?$/;
const SINGLE_INITIAL_RE = /^[A-Za-z]\.$/;
const CACHE_LIMIT = 5000;
const formatCache = new Map();

function stripWrappingQuotes(str) {
  let s = str.trim();
  while (s.length >= 2) {
    const first = s[0];
    const last = s[s.length - 1];
    if (
      (first === '"' && last === '"') ||
      (first === "'" && last === "'") ||
      (first === "“" && last === "”") ||
      (first === "‘" && last === "’")
    ) {
      s = s.slice(1, -1).trim();
    } else {
      break;
    }
  }
  // Remove stray leading unmatched apostrophe/quote left in raw CSV exports
  s = s.replace(/^['"`]+(?=[A-Za-z0-9])/, "").trim();
  return s;
}

function isMostlyUppercase(str) {
  const letters = str.match(/[A-Za-z]/g);
  if (!letters || letters.length === 0) return false;
  let upper = 0;
  for (const ch of letters) {
    if (ch >= "A" && ch <= "Z") upper += 1;
  }
  return upper / letters.length >= 0.72;
}

function titleCaseWord(rawWord, isStart) {
  if (!rawWord) return rawWord;

  // Handle pure punctuation or digits
  if (!/[A-Za-z]/.test(rawWord)) return rawWord;

  const upper = rawWord.toUpperCase();

  // Exact abbreviation normalization (PT., SMT., DR., ST., etc.)
  if (TITLE_ABBREVIATIONS[upper]) {
    return TITLE_ABBREVIATIONS[upper];
  }

  // Dotted multi-letter initials like J.D.M.V.P., S.S., T.T., G.R., K.L.E.
  if (DOTTED_INITIAL_RE.test(rawWord)) {
    // Check known degree/title abbreviations first (e.g., B.ED, B.SC, B.TECH)
    const strippedUpper = upper.replace(/\.$/, "");
    if (ACRONYMS.has(strippedUpper)) {
      return upper
        .split(".")
        .map((part) => (part ? part.charAt(0).toUpperCase() + part.slice(1).toLowerCase() : ""))
        .join(".");
    }
    return upper;
  }

  // Single-letter initial like S. or A.
  if (SINGLE_INITIAL_RE.test(rawWord)) {
    return upper;
  }

  // Known acronym or roman numeral
  const baseUpper = upper.replace(/\.$/, "");
  if (ACRONYMS.has(upper) || ACRONYMS.has(baseUpper)) {
    return upper;
  }
  if (ROMAN_NUMERALS.has(upper)) {
    return upper;
  }

  // Consonant-only short tokens (2-6 letters, no vowels aeiouy) in ALL-CAPS names are acronyms (e.g., PSGVPM, SSPM, KCES)
  if (/^[B-DF-HJ-NP-TV-XZ]{2,6}$/.test(baseUpper) && !TITLE_ABBREVIATIONS[upper]) {
    return upper;
  }

  // Handle possessive/apostrophe words like SAMAJ'S, WOMEN'S, ST.'S, O'BRIEN
  const apostropheMatch = rawWord.match(/^(.+?)(['’])([A-Za-z]+)$/);
  if (apostropheMatch) {
    const [, head, apo, tail] = apostropheMatch;
    const formattedHead = titleCaseWord(head, isStart);
    const tailLower = tail.toLowerCase();
    // Standard English possessive 's, 't, 're, 'll, 've stay lowercase
    if (tailLower === "s" || tailLower === "t" || tailLower === "ll" || tailLower === "ve" || tailLower === "d") {
      return `${formattedHead}${apo}${tailLower}`;
    }
    return `${formattedHead}${apo}${titleCaseWord(tail, false)}`;
  }

  // Mid-name small words stay lowercase; capitalize at start
  const lower = rawWord.toLowerCase();
  if (!isStart && SMALL_WORDS.has(lower)) {
    return lower;
  }

  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

function formatSegment(segment, isStart) {
  // Split around parens, hyphens, slashes, ampersands, commas while keeping delimiters
  const parts = segment.split(/(\s+|[-–—/&(),;:])/);
  let nextIsStart = isStart;

  return parts
    .map((part) => {
      if (!part) return part;
      if (/^\s+$/.test(part)) return part;
      if (/^[-–—/&(),;:]$/.test(part)) {
        if (part === "(" || part === "-" || part === "–" || part === "—" || part === "/" || part === ":" || part === ",") {
          nextIsStart = true;
        }
        return part;
      }
      const formatted = titleCaseWord(part, nextIsStart);
      nextIsStart = false;
      return formatted;
    })
    .join("");
}

function normalizeSpacingAndPunctuation(str) {
  let s = str.replace(/\s+/g, " ").trim();
  // Remove space before commas, ensure single space after commas (unless end of string or closing paren)
  s = s.replace(/\s+,/g, ",");
  s = s.replace(/,([^\s)])/g, ", $1");
  // Clean doubled spaces if any appeared
  s = s.replace(/\s{2,}/g, " ");
  // Normalize glued dotted initials like G.T.PATIL -> G.T. PATIL, D.N.PATEL -> D.N. PATEL
  s = s.replace(/\b((?:[A-Za-z]\.){2,})([A-Za-z]{2,})\b/g, "$1 $2");
  // Trim trailing standalone comma
  s = s.replace(/,\s*$/, "").trim();
  return s;
}

/**
 * Format a raw college name string into `{ code, name }`.
 * Pure and memoized. Safe to call on both server and client.
 */
export function formatCollegeName(raw) {
  if (raw == null) return { code: null, name: "" };
  const input = String(raw);
  if (formatCache.has(input)) {
    return formatCache.get(input);
  }

  let cleaned = stripWrappingQuotes(input.replace(/\s+/g, " "));
  let code = null;

  const codeMatch = cleaned.match(LEADING_CODE_RE);
  if (codeMatch) {
    code = codeMatch[1].trim();
    cleaned = codeMatch[2].trim();
  }

  cleaned = stripWrappingQuotes(cleaned);
  cleaned = normalizeSpacingAndPunctuation(cleaned);

  const name = isMostlyUppercase(cleaned)
    ? formatSegment(cleaned, true)
    : cleaned.replace(/(['’])S\b/g, "$1s");

  const result = { code, name };

  if (formatCache.size >= CACHE_LIMIT) {
    const firstKey = formatCache.keys().next().value;
    if (firstKey !== undefined) formatCache.delete(firstKey);
  }
  formatCache.set(input, result);
  return result;
}

/**
 * Helper to avoid showing duplicate codes when a separate collegeCode / aisheCode exists.
 * Returns the single display code to show as `CODE: ...`, or null.
 */
export function resolveDisplayCode(formattedCode, ...recordCodes) {
  if (formattedCode) return String(formattedCode).trim();
  for (const c of recordCodes) {
    if (c && String(c).trim() && String(c).trim() !== "—") {
      return String(c).trim().replace(/^BSCC-/i, "");
    }
  }
  return null;
}
