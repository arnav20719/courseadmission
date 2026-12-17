import { queryColleges, findCollegeBySlug, getBsccEligibleList } from "./colleges-data";
import { faqData } from "@/app/data/faqData";

const STREAM_KEYWORDS = [
  { stream: "Engineering", words: ["engineering", "b.tech", "btech", "b.e", "polytechnic", "iit", "nit", "iiit", "cse", "computer science"] },
  { stream: "Medical", words: ["medical", "mbbs", "bds", "aiims", "nursing", "bams", "bhms", "dental", "doctor", "neet"] },
  { stream: "Pharmacy", words: ["pharmacy", "b.pharm", "bpharm", "d.pharm", "pharm.d"] },
  { stream: "Management", words: ["mba", "bba", "pgdm", "management", "business school", "iim", "cat "] },
  { stream: "Computer Applications", words: ["bca", "mca", "computer application", "software"] },
  { stream: "Commerce", words: ["b.com", "bcom", "m.com", "commerce", "ca ", "chartered account"] },
  { stream: "Law", words: ["law", "llb", "ll.b", "ba llb", "clat", "advocate"] },
  { stream: "Agriculture", words: ["agriculture", "bsc ag", "b.sc ag", "krishi", "horticulture", "veterinary"] },
  { stream: "Education", words: ["b.ed", "bed ", "d.el.ed", "teacher training", "education"] },
  { stream: "Arts, Science & Commerce", words: ["ba ", "b.a", "bsc", "b.sc", "arts", "humanities"] },
];

const CITY_TO_STATE = {
  patna: "Bihar",
  gaya: "Bihar",
  muzaffarpur: "Bihar",
  bhagalpur: "Bihar",
  darbhanga: "Bihar",
  begusarai: "Bihar",
  purnia: "Bihar",
  nalanda: "Bihar",
  samastipur: "Bihar",
  lucknow: "Uttar Pradesh",
  noida: "Uttar Pradesh",
  kanpur: "Uttar Pradesh",
  varanasi: "Uttar Pradesh",
  agra: "Uttar Pradesh",
  prayagraj: "Uttar Pradesh",
  ghaziabad: "Uttar Pradesh",
  delhi: "Delhi",
  "new delhi": "Delhi",
  mumbai: "Maharashtra",
  pune: "Maharashtra",
  nagpur: "Maharashtra",
  bengaluru: "Karnataka",
  bangalore: "Karnataka",
  mysuru: "Karnataka",
  chennai: "Tamil Nadu",
  coimbatore: "Tamil Nadu",
  vellore: "Tamil Nadu",
  hyderabad: "Telangana",
  kolkata: "West Bengal",
  jaipur: "Rajasthan",
  kota: "Rajasthan",
  udaipur: "Rajasthan",
  bhopal: "Madhya Pradesh",
  indore: "Madhya Pradesh",
  chandigarh: "Chandigarh",
  mohali: "Punjab",
  ludhiana: "Punjab",
  amritsar: "Punjab",
  ranchi: "Jharkhand",
  dhanbad: "Jharkhand",
  bhubaneswar: "Odisha",
  ahmedabad: "Gujarat",
  surat: "Gujarat",
  dehradun: "Uttarakhand",
  roorkee: "Uttarakhand",
  kochi: "Kerala",
  guwahati: "Assam",
};

const NAAC_SCORES = {
  "A++": 20,
  "A+": 17,
  A: 14,
  "B++": 11,
  "B+": 9,
  B: 7,
  C: 4,
};

function parseBudgetMaxInr(budgetLabel) {
  const s = String(budgetLabel || "").toLowerCase();
  if (!s) return null;
  if (s.includes("50,000") || s.includes("50k")) return 50000;
  if (s.includes("1,00,000") || s.includes("1 lakh") || s.includes("1l")) return 100000;
  if (s.includes("2,50,000") || s.includes("2.5")) return 250000;
  if (s.includes("5,00,000") || s.includes("5 lakh") || s.includes("5l")) return 500000;
  return null;
}

function buildMarksAdvice({ marks, exam, stream, bsccOnly, collegeType, totalMatched }) {
  const parts = [];
  const numericMarks = Number(String(marks || "").replace(/[^\d.]/g, ""));

  if (stream) {
    parts.push(`Focusing on ${stream} institutions`);
  } else {
    parts.push("Scanning matching institutions across streams");
  }

  if (numericMarks > 0 && numericMarks <= 100) {
    if (numericMarks >= 85) {
      parts.push(
        `With ${numericMarks}% marks, you are competitive for central/state merit seats, top NAAC-accredited campuses, and national entrance cutoffs.`
      );
    } else if (numericMarks >= 60) {
      parts.push(
        `With ${numericMarks}% marks, shortlist a mix of state government universities, aided colleges, and NAAC-accredited private institutes.`
      );
    } else {
      parts.push(
        `With ${numericMarks}% marks, look closely at state-level colleges, diploma/polytechnic pathways, and institutes with open merit seats (General BSCC needs 50%, OBC 45%, SC/ST 40%).`
      );
    }
  }

  if (exam && exam !== "12th Board Merit") {
    parts.push(`Prioritizing colleges aligned with ${exam}.`);
  }

  if (bsccOnly) {
    parts.push(
      "Filtered strictly to Bihar Student Credit Card (MNSSBY) eligible colleges where students can seek up to ₹4 Lakh education loan support."
    );
  }

  if (collegeType && collegeType !== "Any") {
    parts.push(`Filtered by ${collegeType} ownership.`);
  }

  parts.push(
    totalMatched > 0
      ? `Found ${totalMatched.toLocaleString()} matching institutions in the verified directory—showing the strongest fits below.`
      : "No exact combination matched all filters—broadened slightly so you still see relevant options."
  );

  return parts.join(" ");
}

function buildNextSteps({ stream, bsccOnly, state }) {
  const steps = [
    "Open 3 top colleges below to verify AISHE/BSCC codes, affiliating university, and courses.",
    "Use the Compare page to evaluate fee structure, type, and location side by side.",
  ];
  if (bsccOnly) {
    steps.push(
      "Keep your Bihar domicile, Class 10/12 marksheets, and college admission letter ready before applying on the MNSSBY portal."
    );
  } else {
    steps.push(
      `Check entrance timelines${stream ? ` for ${stream}` : ""} or speak with a counsellor if you need BSCC loan guidance${state ? ` in ${state}` : ""}.`
    );
  }
  return steps;
}

export async function recommendColleges(profile = {}) {
  const {
    stream = "",
    state = "",
    city = "",
    collegeType = "",
    bsccOnly = false,
    naacOnly = false,
    marks = "",
    exam = "",
    budget = "",
    query = "",
    limit = 8,
  } = profile;

  const cleanType = collegeType === "Any" ? "" : collegeType;
  const cleanState = state === "All India" ? "" : state;
  const maxBudget = parseBudgetMaxInr(budget);

  // Try exact filter pass first
  let result = await queryColleges({
    page: 1,
    limit: 600,
    search: city || query,
    state: cleanState,
    stream,
    type: cleanType,
    bsccOnly: Boolean(bsccOnly),
    naacOnly: Boolean(naacOnly),
  });

  // Relax search query if too narrow while keeping core state/stream/BSCC filters
  if (result.colleges.length === 0 && (city || query)) {
    result = await queryColleges({
      page: 1,
      limit: 600,
      state: cleanState,
      stream,
      type: cleanType,
      bsccOnly: Boolean(bsccOnly),
      naacOnly: Boolean(naacOnly),
    });
  }

  // Relax stream or type slightly if still 0
  let broadened = false;
  if (result.colleges.length === 0 && (cleanType || naacOnly)) {
    broadened = true;
    result = await queryColleges({
      page: 1,
      limit: 600,
      state: cleanState,
      stream,
      bsccOnly: Boolean(bsccOnly),
    });
  }

  const totalMatched = broadened ? 0 : result.pagination.total;
  const cityLower = String(city || "").trim().toLowerCase();
  const queryLower = String(query || "").trim().toLowerCase();

  const scored = result.colleges
    .map((c) => {
      let score = 0;
      const reasons = [];

      if (cleanState && c.state === cleanState) {
        score += 30;
      }
      if (cityLower && String(c.city || "").toLowerCase().includes(cityLower)) {
        score += 25;
        reasons.push(`Located in ${c.city}`);
      }
      if (stream && String(c.stream || "").toLowerCase().includes(stream.toLowerCase())) {
        score += 22;
      }
      if (c.bsccEligible) {
        score += bsccOnly ? 26 : 10;
        reasons.push("Bihar Student Credit Card eligible");
      }
      if (c.naacGrade) {
        const naacPts = NAAC_SCORES[c.naacGrade] || 6;
        score += naacPts;
        reasons.push(`NAAC Grade ${c.naacGrade}${c.naacCgpa ? ` (${c.naacCgpa} CGPA)` : ""}`);
      }
      if (c.type === "Government") {
        score += cleanType === "Government" ? 18 : 6;
        reasons.push("Government institution");
      }
      if (c.hasRichDetails) {
        score += 12;
      }
      if (maxBudget && typeof c.fees_ug_inr === "number") {
        if (c.fees_ug_inr <= maxBudget) {
          score += 18;
          reasons.push(`Fits budget (₹${c.fees_ug_inr.toLocaleString()}/yr)`);
        } else {
          score -= 10;
        }
      }
      if (queryLower && c.name.toLowerCase().includes(queryLower)) {
        score += 15;
      }

      return { item: c, score, reasons };
    })
    .sort((a, b) => b.score - a.score);

  const safeLimit = Math.min(12, Math.max(1, Number(limit) || 8));
  const topSlice = scored.slice(0, safeLimit);

  const detailedColleges = await Promise.all(
    topSlice.map(async ({ item, score, reasons }) => {
      const full = await findCollegeBySlug(item.slug);
      const isBsccOnly = String(item.aisheCode || "").startsWith("BSCC-");
      const detailUrl = isBsccOnly
        ? `/bihar-college/${item.slug}`
        : `/colleges/${item.slug}`;

      return {
        id: item.id,
        slug: item.slug,
        aisheCode: item.aisheCode,
        bsccCode: full?.bsccCode || item.bsccCode || null,
        name: item.name,
        city: item.city,
        state: item.state,
        stream: item.stream,
        type: item.type,
        collegeType: full?.collegeType || item.collegeType,
        management: full?.management || item.management,
        establishedYear: full?.establishedYear || item.establishedYear,
        affiliatingUniversity:
          full?.affiliatingUniversity || item.affiliatingUniversity,
        naacGrade: full?.naacGrade || item.naacGrade,
        naacCgpa: full?.naacCgpa || item.naacCgpa,
        bsccEligible: Boolean(item.bsccEligible),
        fees_ug_inr: full?.fees_ug_inr || item.fees_ug_inr || null,
        website: full?.website || item.website || null,
        email: full?.email || item.email || null,
        pincode: full?.pincode || item.pincode || null,
        about: full?.about || null,
        courses: Array.isArray(full?.courses) ? full.courses.slice(0, 6) : [],
        matchScore: score,
        matchReasons: reasons.slice(0, 3),
        detailUrl,
      };
    })
  );

  return {
    colleges: detailedColleges,
    totalMatched: totalMatched || result.pagination.total,
    summary: buildMarksAdvice({
      marks,
      exam,
      stream,
      bsccOnly,
      collegeType: cleanType,
      totalMatched: totalMatched || result.pagination.total,
    }),
    nextSteps: buildNextSteps({ stream, bsccOnly, state: cleanState }),
  };
}

function findBestFaq(question) {
  const lower = String(question || "").toLowerCase();
  let best = null;
  let bestScore = 0;

  const allFaqs = [
    ...(faqData.biharCreditCard || []),
    ...(faqData.colleges || []),
    ...(faqData.courses || []),
    ...(faqData.exams || []),
    ...(faqData.general || []),
  ];

  for (const faq of allFaqs) {
    let score = 0;
    for (const kw of faq.keywords || []) {
      if (lower.includes(kw)) score += 10;
    }
    if (score > bestScore) {
      bestScore = score;
      best = faq;
    }
  }
  return bestScore > 0 ? best.answer : null;
}

export async function parseChatIntent(message, existingProfile = {}, availableStates = []) {
  const raw = String(message || "");
  const lower = ` ${raw.toLowerCase()} `;

  let stream = existingProfile.stream || "";
  for (const entry of STREAM_KEYWORDS) {
    if (entry.words.some((w) => lower.includes(w))) {
      stream = entry.stream;
      break;
    }
  }

  let state = existingProfile.state || "";
  let city = existingProfile.city || "";

  for (const [cityKey, st] of Object.entries(CITY_TO_STATE)) {
    if (lower.includes(cityKey)) {
      city = cityKey.charAt(0).toUpperCase() + cityKey.slice(1);
      state = st;
      break;
    }
  }

  if (!state && Array.isArray(availableStates)) {
    for (const st of availableStates) {
      if (lower.includes(st.toLowerCase())) {
        state = st;
        break;
      }
    }
  }

  let collegeType = existingProfile.collegeType || "";
  if (/\b(govt|government|public)\b/i.test(lower)) collegeType = "Government";
  else if (/\bprivate\b/i.test(lower)) collegeType = "Private";

  const bsccOnly =
    Boolean(existingProfile.bsccOnly) ||
    /\b(bscc|credit card|bihar credit|mnssby|education loan|loan)\b/i.test(lower);

  const naacOnly =
    Boolean(existingProfile.naacOnly) || /\b(naac|accredited|top|best)\b/i.test(lower);

  const pctMatch = raw.match(/(\d{2,3})\s*(%|percent|percentile|marks)/i);
  const marks = pctMatch ? pctMatch[1] : existingProfile.marks || "";

  return {
    stream,
    state,
    city,
    collegeType,
    bsccOnly,
    naacOnly,
    marks,
  };
}

export async function answerAdvisorChat(message, currentProfile = {}) {
  const baseData = await queryColleges({ page: 1, limit: 1 });
  const detected = await parseChatIntent(
    message,
    currentProfile,
    baseData.facets?.states || []
  );

  const lower = String(message || "").toLowerCase();
  const faqAnswer = findBestFaq(message);

  const asksForColleges =
    Boolean(detected.stream || detected.state || detected.city || detected.bsccOnly || detected.collegeType) ||
    /\b(college|colleges|suggest|recommend|institute|university|find|list|show)\b/i.test(lower);

  if (asksForColleges) {
    const rec = await recommendColleges({
      ...detected,
      limit: 5,
    });

    const headlineParts = [];
    if (detected.stream) headlineParts.push(detected.stream);
    if (detected.collegeType) headlineParts.push(detected.collegeType);
    if (detected.city) headlineParts.push(`in ${detected.city}`);
    else if (detected.state) headlineParts.push(`in ${detected.state}`);
    if (detected.bsccOnly) headlineParts.push("(BSCC Eligible)");

    const intro = headlineParts.length
      ? `Here are top verified ${headlineParts.join(" ")} colleges from our directory (${rec.totalMatched.toLocaleString()} matches found):`
      : `Here are recommended colleges from our ${baseData.pagination.total.toLocaleString()}-institution directory:`;

    const combinedReply = faqAnswer ? `${intro}\n\n${faqAnswer}` : intro;

    return {
      reply: combinedReply,
      colleges: rec.colleges,
      totalMatched: rec.totalMatched,
      detectedProfile: detected,
      nextSteps: rec.nextSteps,
      faqMatched: Boolean(faqAnswer),
    };
  }

  if (faqAnswer) {
    return {
      reply: faqAnswer,
      colleges: [],
      totalMatched: 0,
      detectedProfile: detected,
      nextSteps: [],
      faqMatched: true,
    };
  }

  return {
    reply:
      "Tell me your preferred course (B.Tech, MBBS, MBA, BCA, Law, Pharmacy), state or city (e.g. Bihar, Patna, Delhi, Maharashtra), your 12th marks %, and whether you need Bihar Student Credit Card eligibility—I will suggest matching verified colleges right away.",
    colleges: [],
    totalMatched: 0,
    detectedProfile: detected,
    nextSteps: [],
    faqMatched: false,
  };
}

export async function getAdvisorWelcomeStats() {
  const [allData, bsccList] = await Promise.all([
    queryColleges({ page: 1, limit: 1 }),
    getBsccEligibleList(),
  ]);

  return {
    totalColleges: allData.pagination.total,
    totalBscc: bsccList.length,
    totalStates: allData.facets.states.length,
    states: allData.facets.states,
    streams: allData.facets.streams,
  };
}
