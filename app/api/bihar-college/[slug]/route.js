import { findCollegeBySlug } from "@/lib/colleges-data";

export async function GET(request, { params }) {
  try {
    const { slug } = await params;

    if (process.env.DATABASE_URL) {
      try {
        const { prisma } = await import("@/lib/prisma");
        const dbRow = await prisma.biharCreditCardCollege.findUnique({
          where: { slug },
        });
        if (dbRow) {
          return Response.json(dbRow);
        }
      } catch (err) {
        console.warn("Prisma biharCollege lookup skipped:", err?.message || err);
      }
    }

    const college = await findCollegeBySlug(slug);
    if (!college) {
      return Response.json({ error: "College not found" }, { status: 404 });
    }

    const bsccAcc =
      college.bsccInfo?.accreditation &&
      college.bsccInfo.accreditation !== "Not Available"
        ? college.bsccInfo.accreditation
        : null;

    return Response.json({
      id: college.id,
      CollegeCode: college.bsccCode || college.aisheCode || null,
      CollegeName: college.name,
      University: college.affiliatingUniversity || "N/A",
      State: college.state,
      DistrictName: college.city || "N/A",
      Pincode: college.pincode || null,
      InstituteEmail: college.email || null,
      InstituteType:
        college.bsccInfo?.instituteType &&
        college.bsccInfo.instituteType !== "Not Available"
          ? college.bsccInfo.instituteType
          : college.type,
      AccreditationType: college.naacGrade
        ? `NAAC ${college.naacGrade}${
            college.naacCgpa ? ` (CGPA ${college.naacCgpa})` : ""
          }`
        : bsccAcc,
      AccreditationValidUpto:
        college.bsccInfo?.validUpto &&
        college.bsccInfo.validUpto !== "Not Available"
          ? college.bsccInfo.validUpto
          : null,
      Status: college.bsccStatus || "Active",
      slug: college.slug,
      college_type: college.type,
      website: college.website,
      aisheCode: college.aisheCode,
      establishedYear: college.establishedYear,
    });
  } catch (error) {
    console.error("API Error:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}
