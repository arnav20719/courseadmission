import { getBsccEligibleList } from "@/lib/colleges-data";

export async function GET() {
  try {
    const colleges = await getBsccEligibleList();
    return Response.json(colleges);
  } catch (error) {
    console.error("API Error:", error);
    return Response.json({ error: "Failed to fetch" }, { status: 500 });
  }
}
