import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const data = await request.json();

  const required = ["programInterest", "parentName", "childName", "childAge", "phone", "email"];
  const missing = required.filter((field) => !data[field]);
  if (missing.length > 0) {
    return NextResponse.json(
      { error: `Missing required fields: ${missing.join(", ")}` },
      { status: 400 }
    );
  }

  // TODO: connect to email delivery (e.g. Resend) or a database once available.
  console.log("New Stoked Mentorships sign-up:", data);

  return NextResponse.json({ ok: true });
}
