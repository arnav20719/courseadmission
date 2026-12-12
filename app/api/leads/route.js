import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req) {
  try {
    const data = await req.json();
    if (!data.name || !data.phone) return NextResponse.json({ error: "Name and phone required" }, { status: 400 });
    
    const lead = await prisma.lead.create({
      data: {
        name: data.name,
        phone: data.phone,
        stream: data.stream || null,
        message: data.message || null,
      }
    });
    return NextResponse.json({ success: true, lead });
  } catch (error) {
    return NextResponse.json({ error: "Failed to save lead" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const leads = await prisma.lead.findMany({ orderBy: { createdAt: 'desc' } });
    return NextResponse.json(leads);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch leads" }, { status: 500 });
  }
}