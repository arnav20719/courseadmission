/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function toTitleCase(value) {
  const s = String(value || "").trim();
  if (!s) return "";
  if (s !== s.toUpperCase()) return s;
  return s
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

const STATE_ALIASES = {
  "andaman and nicobar": "Andaman and Nicobar Islands",
  "andaman and nicobar islands": "Andaman and Nicobar Islands",
  "andhra pradesh": "Andhra Pradesh",
  "arunachal pradesh": "Arunachal Pradesh",
  "assam": "Assam",
  "bihar": "Bihar",
  "chandigarh": "Chandigarh",
  "chhattisgarh": "Chhattisgarh",
  "chattisgarh": "Chhattisgarh",
  "dadra and nagar haveli": "Dadra and Nagar Haveli and Daman and Diu",
  "daman and diu": "Dadra and Nagar Haveli and Daman and Diu",
  "delhi": "Delhi",
  "new delhi": "Delhi",
  "goa": "Goa",
  "gujarat": "Gujarat",
  "gujrat": "Gujarat",
  "haryana": "Haryana",
  "himachal pradesh": "Himachal Pradesh",
  "jammu and kashmir": "Jammu and Kashmir",
  "jharkhand": "Jharkhand",
  "karnataka": "Karnataka",
  "karnatka": "Karnataka",
  "kerala": "Kerala",
  "ladakh": "Ladakh",
  "lakshadweep": "Lakshadweep",
  "madhya pradesh": "Madhya Pradesh",
  "madhyapradesh": "Madhya Pradesh",
  "maharashtra": "Maharashtra",
  "maharastra": "Maharashtra",
  "manipur": "Manipur",
  "meghalaya": "Meghalaya",
  "mizoram": "Mizoram",
  "nagaland": "Nagaland",
  "odisha": "Odisha",
  "orissa": "Odisha",
  "puducherry": "Puducherry",
  "pondicherry": "Puducherry",
  "punjab": "Punjab",
  "rajasthan": "Rajasthan",
  "sikkim": "Sikkim",
  "tamil nadu": "Tamil Nadu",
  "tamilnadu": "Tamil Nadu",
  "telangana": "Telangana",
  "tripura": "Tripura",
  "uttar pradesh": "Uttar Pradesh",
  "uttarakhand": "Uttarakhand",
  "uttaranchal": "Uttarakhand",
  "west bengal": "West Bengal",
  "westbengal": "West Bengal",
};

function normalizeState(raw) {
  const cleaned = String(raw || "")
    .replace(/[\u00a0\s]+/g, " ")
    .trim();
  if (!cleaned) return "Bihar";
  const key = cleaned.toLowerCase();
  if (STATE_ALIASES[key]) return STATE_ALIASES[key];
  const spacedKey = cleaned
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .toLowerCase();
  if (STATE_ALIASES[spacedKey]) return STATE_ALIASES[spacedKey];
  return cleaned
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .replace(/\bAnd\b/g, "and")
    .replace(/\bOf\b/g, "of");
}

function normalizeInstituteType(raw) {
  const cleaned = cleanOptional(raw);
  if (!cleaned) return "Private";
  const lower = cleaned.toLowerCase();
  if (lower === "government" || lower === "govt") return "Government";
  if (lower === "private") return "Private";
  if (lower === "deemed" || lower === "deemed university") {
    return "Deemed University";
  }
  return toTitleCase(cleaned);
}

function cleanOptional(value) {
  const s = String(value || "")
    .replace(/["\u00a0]/g, "")
    .trim();
  if (!s || s.toLowerCase() === "not available" || s === "-") return null;
  return s;
}

function cleanCollegeCode(raw) {
  return String(raw || "")
    .replace(/[\u00a0\t]+/g, " ")
    .replace(/view\s+course/i, "")
    .trim();
}

function buildBsccJson(csvPath, outPath) {
  return new Promise((resolve, reject) => {
    const rows = [];
    const seenCodes = new Set();

    fs.createReadStream(csvPath)
      .pipe(csv())
      .on("data", (row) => {
        const collegeCode = cleanCollegeCode(row["College Code"]);
        const name = String(row["Name of the College/Institution"] || "").trim();
        if (!collegeCode || !name) return;

        const key = `${collegeCode}:${name.toLowerCase()}`;
        if (seenCodes.has(key)) return;
        seenCodes.add(key);

        const university = cleanOptional(row["University"]);
        const state = normalizeState(row["State"]);
        const district = toTitleCase(row["District Name"] || "");
        const pincode = cleanOptional(row["Pincode"]);
        const email = cleanOptional(row["Institute Email"]);
        const instituteType = normalizeInstituteType(row["Institute Type"]);
        const accreditationType = cleanOptional(row["Accreditation Type"]);
        const accreditationValidUpto = cleanOptional(row["Accreditation Valid Upto"]);
        const status = cleanOptional(row["Status"]) || "Active";

        const baseSlug = slugify(name) || "college";
        const slug = `${baseSlug}-bscc-${slugify(collegeCode)}`;

        rows.push({
          collegeCode,
          name,
          university,
          state,
          district,
          pincode,
          email,
          instituteType,
          accreditationType,
          accreditationValidUpto,
          status,
          slug,
        });
      })
      .on("end", () => {
        fs.mkdirSync(path.dirname(outPath), { recursive: true });
        fs.writeFileSync(outPath, JSON.stringify(rows, null, 2), "utf8");
        resolve(rows);
      })
      .on("error", reject);
  });
}

if (require.main === module) {
  const csvPath =
    process.argv[2] ||
    path.join(__dirname, "../data/bihar-credit-card-official.csv");
  const outPath =
    process.argv[3] ||
    path.join(__dirname, "../data/bihar-credit-card-colleges.json");
  buildBsccJson(csvPath, outPath)
    .then((rows) => {
      console.log(`Parsed ${rows.length} official BSCC colleges -> ${outPath}`);
    })
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}

module.exports = { buildBsccJson };
