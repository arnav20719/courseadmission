import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET() {
  const cookieStore = cookies();
  const session = cookieStore.get("user_session"); // Change this if you use Supabase Auth
  
  if (!session) return NextResponse.json({ user: null });
  
  try {
    // Parse your session cookie here
    const user = JSON.parse(session.value);
    return NextResponse.json({ user });
  } catch {
    return NextResponse.json({ user: null });
  }
}