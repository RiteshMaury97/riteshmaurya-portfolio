import { NextResponse } from "next/server";
export async function POST(request: Request) {
  const form = await request.formData();
  const name = String(form.get("name") ?? "").trim();
  const email = String(form.get("email") ?? "").trim();
  const subject = String(form.get("subject") ?? "").trim();
  const message = String(form.get("message") ?? "").trim();
  const valid =
    name.length > 0 &&
    name.length <= 100 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
    email.length <= 254 &&
    subject.length > 0 &&
    subject.length <= 160 &&
    message.length > 0 &&
    message.length <= 5000;
  return NextResponse.redirect(
    new URL(valid ? "/contact?sent=1" : "/contact?sent=error", request.url),
    303,
  );
}
