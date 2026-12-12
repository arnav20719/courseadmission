// app/api/bihar-eligible-colleges/route.js
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const colleges = await prisma.$queryRaw`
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
    return Response.json(colleges);
  } catch (error) {
    console.error('API Error:', error);
    return Response.json({ error: 'Failed to fetch' }, { status: 500 });
  }
}