import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";

const LEADS_FILE_PATH = path.join(process.cwd(), "data", "leads.json");

function normalizePhone(raw) {
  const digits = String(raw || "").replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits.slice(0, 10);
}

function readLocalLeads() {
  try {
    if (!fs.existsSync(LEADS_FILE_PATH)) return [];
    const raw = fs.readFileSync(LEADS_FILE_PATH, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLocalLead(entry) {
  try {
    const existing = readLocalLeads();
    existing.unshift(entry);
    fs.mkdirSync(path.dirname(LEADS_FILE_PATH), { recursive: true });
    fs.writeFileSync(
      LEADS_FILE_PATH,
      JSON.stringify(existing.slice(0, 5000), null, 2),
      "utf8"
    );
    return true;
  } catch {
    return false;
  }
}

export async function POST(req) {
  try {
    const data = await req.json();
    const name = String(data?.name || "").trim();
    const phone = normalizePhone(data?.phone);
    const stream = data?.stream ? String(data.stream).trim() : null;
    const message = data?.message ? String(data.message).trim() : null;

    if (!name || name.length < 2) {
      return NextResponse.json(
        { error: "Please enter your full name." },
        { status: 400 }
      );
    }

    if (!/^\d{10}$/.test(phone)) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit mobile number." },
        { status: 400 }
      );
    }

    if (process.env.DATABASE_URL) {
      try {
        const { prisma } = await import("@/lib/prisma");
        const lead = await prisma.lead.create({
          data: { name, phone, stream, message },
        });
        return NextResponse.json({ success: true, lead });
      } catch (dbErr) {
        console.warn("Prisma lead save skipped, falling back to local:", dbErr?.message || dbErr);
      }
    }

    const localLead = {
      id: `lead_${Date.now()}`,
      name,
      phone,
      stream,
      message,
      createdAt: new Date().toISOString(),
    };
    saveLocalLead(localLead);

    return NextResponse.json({ success: true, lead: localLead, stored: "local" });
  } catch {
    return NextResponse.json({ error: "Failed to save lead" }, { status: 500 });
  }
}

export async function GET() {
  if (process.env.DATABASE_URL) {
    try {
      const { prisma } = await import("@/lib/prisma");
      const leads = await prisma.lead.findMany({ orderBy: { createdAt: "desc" } });
      return NextResponse.json(leads);
    } catch (dbErr) {
      console.warn("Prisma leads fetch skipped:", dbErr?.message || dbErr);
    }
  }

  return NextResponse.json(readLocalLeads());
}
