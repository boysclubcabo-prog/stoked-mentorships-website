import { NextResponse } from "next/server";
import { Resend } from "resend";

const NOTIFY_EMAIL = "stokedmentorships@gmail.com";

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

  console.log("New Stoked Mentorships sign-up:", data);

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set — skipping email notification.");
    return NextResponse.json({ ok: true });
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: "Stoked Mentorships <onboarding@resend.dev>",
      to: NOTIFY_EMAIL,
      replyTo: data.email,
      subject: `New sign-up: ${data.childName} (${data.programInterest})`,
      text: [
        `Program interest: ${data.programInterest}`,
        `Parent / guardian: ${data.parentName}`,
        `Son's name: ${data.childName}`,
        `Son's age: ${data.childAge}`,
        `Phone: ${data.phone}`,
        `Email: ${data.email}`,
        `Message: ${data.message || "(none)"}`,
      ].join("\n"),
    });
    if (error) {
      console.error("Resend API returned an error:", error);
    }
  } catch (err) {
    console.error("Failed to send sign-up notification email:", err);
  }

  return NextResponse.json({ ok: true });
}
