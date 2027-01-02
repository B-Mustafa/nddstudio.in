import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

import { briefs, enquiryFor } from "@/data/enquiries";
import { projects } from "@/data/projects";

function escapeHtml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}

function sourceLabel(source: unknown) {
  if (source === "home") return "Homepage";
  if (source === "work") return "Portfolio";
  if (source === "about") return "About the studio";
  if (source === "chat") return "Site chat";
  if (source === "pricing") return "Website cost guide";
  if (source === "services") return "Services overview";
  const project = projects.find(p => p.slug === source);
  if (project) return "Case study — " + project.name;
  const key = typeof source === "string" ? enquiryFor(source) : undefined;
  return key ? "Service — " + briefs[key].label : "Contact page";
}

export async function POST(req: NextRequest) {
  try {
    if (!req.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
      return NextResponse.json({ error: "Unsupported submission format." }, { status: 415 });
    }
    const body = await req.json().catch(() => null);
    const field = (key: string) => typeof body?.[key] === "string" ? body[key].trim() as string : "";
    const name = field("name"), email = field("email"), message = field("message");
    const phone = field("phone"), service = field("service"), budget = field("budget");
    if (!name || !message || !service || !/^[^\s@<>,;:"\\]+@[^\s@<>,;:"\\]+\.[^\s@<>,;:"\\]+$/.test(email) ||
        [name, email, phone, service, budget].some(v => /[\r\n\0]/.test(v))) {
      return NextResponse.json({ error: "Please check your name, email, service and project details." }, { status: 400 });
    }
    if (name.length > 100 || email.length > 254 || message.length > 1000 ||
        phone.length > 40 || service.length > 90 || budget.length > 80) {
      return NextResponse.json({ error: "Please shorten your entry. Project details can contain up to 1,000 characters." }, { status: 400 });
    }
    const source = sourceLabel(body.source);
    if (!process.env.GMAIL_USER || !process.env.GMAIL_PASS) {
      return NextResponse.json({ error: "The form is temporarily unavailable." }, { status: 503 });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 20000,
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS,
      },
    });

    const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"/>
  <style>
    body { font-family: 'DM Sans', Arial, sans-serif; background: #0D0D0D; margin: 0; padding: 0; }
    .wrap { max-width: 600px; margin: 0 auto; background: #111; border: 1px solid rgba(255,255,255,0.08); }
    .header { background: #E8630A; padding: 28px 32px; }
    .header-title { font-size: 18px; font-weight: 800; color: white; margin: 0; letter-spacing: -0.02em; }
    .header-sub { font-size: 12px; color: rgba(255,255,255,0.7); margin-top: 4px; }
    .body { padding: 28px 32px; }
    .field { margin-bottom: 20px; }
    .field-label { font-size: 10px; text-transform: uppercase; letter-spacing: 0.12em; color: rgba(255,255,255,0.3); margin-bottom: 5px; }
    .field-value { font-size: 14px; color: #ffffff; font-weight: 400; line-height: 1.55; }
    .divider { height: 1px; background: rgba(255,255,255,0.07); margin: 20px 0; }
    .message-box { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 8px; padding: 16px; font-size: 14px; color: rgba(255,255,255,0.8); line-height: 1.65; white-space: pre-wrap; }
    .footer { padding: 18px 32px; border-top: 1px solid rgba(255,255,255,0.07); }
    .footer p { font-size: 11px; color: rgba(255,255,255,0.2); margin: 0; }
    .badge { display: inline-block; background: rgba(232,99,10,0.15); border: 1px solid rgba(232,99,10,0.3); color: #E8630A; font-size: 10px; font-weight: 600; padding: 3px 10px; border-radius: 999px; letter-spacing: 0.08em; }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="header">
      <div class="header-title">New project enquiry — NDD.Studio</div>
      <div class="header-sub">NDD Studio · ${escapeHtml(source)}</div>
    </div>
    <div class="body">
      <div class="field">
        <div class="field-label">Name</div>
        <div class="field-value">${escapeHtml(name)}</div>
      </div>
      <div class="field">
        <div class="field-label">Email</div>
        <div class="field-value"><a href="mailto:${escapeHtml(email)}" style="color:#E8630A;">${escapeHtml(email)}</a></div>
      </div>
      ${phone ? `
      <div class="field">
        <div class="field-label">Phone / WhatsApp</div>
        <div class="field-value">${escapeHtml(phone)}</div>
      </div>` : ""}
      <div class="divider"></div>
      <div class="field">
        <div class="field-label">Service needed</div>
        <div class="field-value"><span class="badge">${escapeHtml(service)}</span></div>
      </div>
      ${budget ? `
      <div class="field">
        <div class="field-label">Budget range</div>
        <div class="field-value">${escapeHtml(budget)}</div>
      </div>` : ""}
      <div class="divider"></div>
      <div class="field">
        <div class="field-label">Project details</div>
        <div class="message-box">${escapeHtml(message)}</div>
      </div>
    </div>
    <div class="footer">
      <p>NDD.Studio · nddstudio.in · Godhra, Gujarat, India</p>
    </div>
  </div>
</body>
</html>
    `.trim();

    await transporter.sendMail({
      from: `"NDD.Studio Contact Form" <${process.env.GMAIL_USER}>`,
      to: "bhikhapurmustafa@gmail.com",
      replyTo: email,
      subject: `New enquiry from ${name} — ${service || "NDD.Studio"}`,
      html,
      text: `
New project enquiry — NDD.Studio
=================================
Source: ${source}
Name: ${name}
Email: ${email}
${phone ? `Phone: ${phone}` : ""}
Service: ${service || "Not specified"}
Budget: ${budget || "Not specified"}

Message:
${message}
      `.trim(),
    });

    return NextResponse.json({ success: true });

  } catch {
    console.error("Contact form delivery failed");
    return NextResponse.json(
      { error: "Delivery failed. Your project details are still here." },
      { status: 500 }
    );
  }
}
