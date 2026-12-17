import { queryColleges } from "@/lib/colleges-data";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "20", 10);
    const search = searchParams.get("search") || "";
    const state = searchParams.get("state") || "";
    const stream = searchParams.get("stream") || "";
    const type = searchParams.get("type") || "";
    const district = searchParams.get("district") || "";
    const bsccOnly = searchParams.get("bscc") === "true";
    const naacOnly = searchParams.get("naac") === "true";

    const result = await queryColleges({
      page,
      limit,
      search,
      state,
      stream,
      type,
      district,
      bsccOnly,
      naacOnly,
    });

    return Response.json(result);
  } catch (error) {
    console.error("API Error:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}
