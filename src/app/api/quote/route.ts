import { NextResponse } from "next/server";
import { Resend } from "resend";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, email, service, phone, organisation, details, website } = body;

    if (website) return NextResponse.json({ ok: true });

    if (
      !fullName?.trim() ||
      !email?.trim() ||
      !emailRegex.test(email) ||
      !service?.trim() ||
      !details?.trim() ||
      details.trim().length < 10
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
      subject: `New Quote Enquiry: ${service} â€” ${fullName}`,
      text: [
        "New Quote Request from Adelle Website",
        "-------------------------------------",
        `Full Name: ${fullName}`,
        `Email: ${email}`,
        `Service: ${service}`,
        `Phone: ${phone || "Not provided"}`,
        `Organisation: ${organisation || "Not provided"}`,
        "",
        "Details:",
        details,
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