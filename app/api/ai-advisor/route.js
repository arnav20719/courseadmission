import { NextResponse } from "next/server";
import {
  recommendColleges,
  answerAdvisorChat,
  getAdvisorWelcomeStats,
} from "@/lib/ai-advisor";

export async function GET() {
  try {
    const stats = await getAdvisorWelcomeStats();
    return NextResponse.json({
      ok: true,
      mode: "offline-ai-tool",
      greeting: `Hi! I'm your CourseAdmission AI Advisor. I can search ${stats.totalColleges.toLocaleString()}+ Indian colleges and ${stats.totalBscc.toLocaleString()} Bihar Student Credit Card institutions in seconds—no signup or API key needed.`,
      promptHint:
        "Pick your stream & state below or ask me (e.g. 'Best B.Tech colleges in Bihar under BSCC' or 'Govt medical colleges in Delhi').",
      stats,
    });
  } catch (err) {
    console.error("AI Advisor GET error:", err);
    return NextResponse.json({ error: "Failed to initialize advisor" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const mode = body?.mode === "profile" ? "profile" : "chat";

    if (mode === "profile") {
      const result = await recommendColleges(body.profile || body);
      return NextResponse.json({
        ok: true,
        mode: "profile",
        ...result,
      });
    }

    const message = String(body?.message || "").trim();
    if (!message) {
      return NextResponse.json(
        { error: "Please enter a question or student details." },
        { status: 400 }
      );
    }

    const result = await answerAdvisorChat(message, body?.profile || {});
    return NextResponse.json({
      ok: true,
      mode: "chat",
      ...result,
    });
  } catch (err) {
    console.error("AI Advisor POST error:", err);
    return NextResponse.json(
      { error: "Unable to generate college recommendations right now." },
      { status: 500 }
    );
  }
}
