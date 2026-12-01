import { NextResponse } from "next/server";
import { Resend } from "resend";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, email, phone, service, preferredDate, preferredTime, website } = body;

    if (website) return NextResponse.json({ ok: true });

    if (
      !fullName?.trim() ||
      !email?.trim() ||
      !emailRegex.test(email) ||
      !phone?.trim() ||
      !service?.trim() ||
      !preferredDate?.trim() ||
      !preferredTime?.trim()
    ) {
      return NextResponse.json(
        { error: "Please complete all required fields with valid details." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.RESEND_FROM_EMAIL;
    const inboxEmail = process.env.ADELLE_INBOX_EMAIL;

    if (!apiKey || !fromEmail || !inboxEmail) {
      return NextResponse.json(
        { error: "Email service is not yet configured on the server." },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [inboxEmail],
      replyTo: email.trim(),
      subject: `New Appointment Request: ${service} â€” ${fullName}`,
      text: [
        "New Appointment Request from Adelle Website",
        "-------------------------------------------",
        `Full Name: ${fullName}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Service: ${service}`,
        `Preferred Date: ${preferredDate}`,
        `Preferred Time: ${preferredTime}`,
      ].join("\n"),
    });

    if (error) {
      return NextResponse.json(
        { error: "Unable to deliver email. Please try again later." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}