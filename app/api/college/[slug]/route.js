import { findCollegeBySlug } from "@/lib/colleges-data";

export async function GET(request, { params }) {
  try {
    const { slug } = await params;
    const college = await findCollegeBySlug(slug);

    if (!college) {
      return Response.json({ error: "College not found" }, { status: 404 });
    }

    return Response.json(college);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}
