import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/features/contact/schemas/contactSchema";
import { generateEnquiryRef } from "@/lib/utils";
import { SITE_CONFIG } from "@/lib/constants";

// Basic in-memory rate limiting per client IP (per server instance)
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const ipHits = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = ipHits.get(ip);

  if (!record || now > record.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (record.count >= MAX_REQUESTS_PER_WINDOW) {
    return true;
  }

  record.count += 1;
  return false;
}

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  try {
    const forwarded = request.headers.get("x-forwarded-for");
    const ip = forwarded?.split(",")[0]?.trim() || "local";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          message: "Too many submissions in a short window. Please wait a few minutes or email directly.",
        },
        { status: 429 }
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        {
          ok: false,
          message: "Invalid request payload. Please submit valid JSON.",
        },
        { status: 400 }
      );
    }
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please review the highlighted fields and try again.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Silent honeypot drop — returns success-shaped response to confuse bots
    if (data.website && data.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        referenceId: generateEnquiryRef(),
        deliveryMode: "demo_log",
        message: "Thank you. Your brief has been received.",
      });
    }

    const referenceId = generateEnquiryRef();
    const resendApiKey = process.env.RESEND_API_KEY;
    const contactToEmail = process.env.CONTACT_TO_EMAIL || SITE_CONFIG.email;
    const contactFromEmail =
      process.env.CONTACT_FROM_EMAIL || `${SITE_CONFIG.brandName} Enquiries <onboarding@resend.dev>`;

    if (resendApiKey) {
      const resend = new Resend(resendApiKey);

      await resend.emails.send({
        from: contactFromEmail,
        to: [contactToEmail],
        replyTo: data.email,
        subject: `[${referenceId}] New project brief — ${data.projectType} (${data.name})`,
        html: `
          <div style="font-family: ui-sans-serif, system-ui, sans-serif; color: #111110; max-width: 600px; line-height: 1.6;">
            <p style="font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: #C93B1F;">${escapeHtml(SITE_CONFIG.brandName)} Project Brief · ${referenceId}</p>
            <h2 style="margin: 8px 0 20px;">${escapeHtml(data.projectType)}</h2>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
              <tr><td style="padding: 8px 0; border-bottom: 1px solid #d5d0c5; color: #6a6760; width: 140px;">Name</td><td style="padding: 8px 0; border-bottom: 1px solid #d5d0c5;">${escapeHtml(data.name)}</td></tr>
              <tr><td style="padding: 8px 0; border-bottom: 1px solid #d5d0c5; color: #6a6760;">Email</td><td style="padding: 8px 0; border-bottom: 1px solid #d5d0c5;">${escapeHtml(data.email)}</td></tr>
              <tr><td style="padding: 8px 0; border-bottom: 1px solid #d5d0c5; color: #6a6760;">Budget</td><td style="padding: 8px 0; border-bottom: 1px solid #d5d0c5;">${escapeHtml(data.budget)}</td></tr>
              <tr><td style="padding: 8px 0; border-bottom: 1px solid #d5d0c5; color: #6a6760;">Timeline</td><td style="padding: 8px 0; border-bottom: 1px solid #d5d0c5;">${escapeHtml(data.timeline)}</td></tr>
            </table>
            <p style="font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #6a6760; margin-bottom: 6px;">Summary</p>
            <p style="white-space: pre-wrap; margin-top: 0;">${escapeHtml(data.description)}</p>
          </div>
        `,
      });

      return NextResponse.json({
        ok: true,
        referenceId,
        deliveryMode: "email",
        message: `Your project brief has been sent directly to ${SITE_CONFIG.founderName}. Expect a personal reply within one business day.`,
      });
    }

    // Honest fallback when Resend credentials are not configured
    console.info("[contact:demo_log]", {
      referenceId,
      name: data.name,
      email: data.email,
      projectType: data.projectType,
      budget: data.budget,
      timeline: data.timeline,
      descriptionLength: data.description.length,
    });

    return NextResponse.json({
      ok: true,
      referenceId,
      deliveryMode: "demo_log",
      message: `Your note is validated and ready. Because automated email delivery isn't enabled on this preview server yet, please tap below to send it directly to ${SITE_CONFIG.email} with everything pre-filled.`,
    });
  } catch (error) {
    console.error("[contact:error]", error);
    return NextResponse.json(
      {
        ok: false,
        message:
          "Could not process your brief right now. Please try again or reach out by email directly.",
      },
      { status: 500 }
    );
  }
}
