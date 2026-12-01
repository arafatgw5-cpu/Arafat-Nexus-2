import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

interface ContactRequestBody {
  Name?: unknown;
  Email?: unknown;
  Phone?: unknown;
  Address?: unknown;
  Message?: unknown;
  Service?: unknown;
}

const SERVICE_LABELS: Record<string, string> = {
  fullstack: "Full-Stack Web Development",
  frontend: "Frontend Development (React / Next.js)",
  erp: "ERP & Dashboard Systems",
  api: "Authentication & REST API Integration",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DUPLICATE_WINDOW_MS = 15_000;
const recentSubmissions = new Map<string, number>();

function cleanString(value: unknown, maxLength = 2000): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isDuplicateSubmission(email: string, message: string): boolean {
  const now = Date.now();
  for (const [key, timestamp] of recentSubmissions.entries()) {
    if (now - timestamp > DUPLICATE_WINDOW_MS) {
      recentSubmissions.delete(key);
    }
  }

  const dedupeKey = `${email.toLowerCase()}::${message}`;
  const previous = recentSubmissions.get(dedupeKey);
  if (previous && now - previous < DUPLICATE_WINDOW_MS) {
    return true;
  }
  recentSubmissions.set(dedupeKey, now);
  return false;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactRequestBody;

    const name = cleanString(body.Name, 120);
    const email = cleanString(body.Email, 160);
    const phone = cleanString(body.Phone, 60);
    const address = cleanString(body.Address, 200);
    const message = cleanString(body.Message, 5000);
    const rawService = cleanString(body.Service, 100);
    const serviceLabel =
      SERVICE_LABELS[rawService] || rawService || "Not specified";

    if (!name) {
      return NextResponse.json(
        { error: "Please enter your name." },
        { status: 400 }
      );
    }

    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!message) {
      return NextResponse.json(
        { error: "Please enter your project description or message." },
        { status: 400 }
      );
    }

    if (isDuplicateSubmission(email, message)) {
      return NextResponse.json(
        { error: "This inquiry was just submitted. Please wait a moment." },
        { status: 429 }
      );
    }

    const gmailUser = process.env.GMAIL_USER?.trim();
    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.replace(
      /\s+/g,
      ""
    ).trim();
    const receiverEmail =
      process.env.CONTACT_RECEIVER_EMAIL?.trim() || gmailUser;

    if (!gmailUser || !gmailAppPassword || !receiverEmail) {
      console.error("Missing Gmail SMTP configuration in environment.");
      return NextResponse.json(
        { error: "Email service is not configured on the server." },
        { status: 500 }
      );
    }

    const submittedAt = new Intl.DateTimeFormat("en-US", {
      dateStyle: "full",
      timeStyle: "medium",
      timeZone: "Asia/Dhaka",
    }).format(new Date());

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    });

    const safeName = sanitizeHeaderValue(name);
    const safeEmail = sanitizeHeaderValue(email);
    const subject = `New Project Inquiry — ${safeName}`;

    const textBody = [
      "New Project Inquiry Received",
      "============================",
      `Name: ${name}`,
      `Email Address: ${email}`,
      `Phone Number: ${phone || "Not provided"}`,
      `Location / Address: ${address || "Not provided"}`,
      `Selected Service: ${serviceLabel}`,
      `Submission Date & Time: ${submittedAt} (Asia/Dhaka)`,
      "",
      "Project Description / Message:",
      message,
    ].join("\n");

    const htmlBody = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; background-color: #f8fafc; padding: 24px; color: #0f172a;">
        <div style="max-width: 620px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; overflow: hidden;">
          <div style="background: linear-gradient(135deg, #E83960 0%, #881534 100%); padding: 24px 28px; color: #ffffff;">
            <p style="margin: 0 0 6px 0; font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; opacity: 0.9;">
              Portfolio Contact Form
            </p>
            <h1 style="margin: 0; font-size: 22px; font-weight: 700;">
              New Project Inquiry Received
            </h1>
          </div>

          <div style="padding: 24px 28px;">
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #64748b; width: 170px; font-weight: 600;">Name</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #0f172a;">${escapeHtml(name)}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #64748b; font-weight: 600;">Email Address</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9;">
                  <a href="mailto:${escapeHtml(email)}" style="color: #E83960; text-decoration: none;">${escapeHtml(email)}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #64748b; font-weight: 600;">Phone Number</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #0f172a;">${escapeHtml(phone || "Not provided")}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #64748b; font-weight: 600;">Location / Address</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #0f172a;">${escapeHtml(address || "Not provided")}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #64748b; font-weight: 600;">Selected Service</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #0f172a;">${escapeHtml(serviceLabel)}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #64748b; font-weight: 600;">Submitted At</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #0f172a;">${escapeHtml(submittedAt)} (Asia/Dhaka)</td>
              </tr>
            </table>

            <div style="margin-top: 20px;">
              <p style="margin: 0 0 8px 0; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #64748b;">
                Project Description / Message
              </p>
              <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 14px 16px; font-size: 14px; line-height: 1.65; color: #0f172a;">
                ${escapeHtml(message).replace(/\r?\n/g, "<br />")}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `"Portfolio Contact" <${gmailUser}>`,
      to: receiverEmail,
      replyTo: `"${safeName}" <${safeEmail}>`,
      subject,
      text: textBody,
      html: htmlBody,
    });

    return NextResponse.json(
      {
        ok: true,
        message:
          "Your message has been sent successfully! I will get back to you soon.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Failed to send contact inquiry email:", error);
    return NextResponse.json(
      {
        error:
          "Failed to send your message right now. Please try again later.",
      },
      { status: 500 }
    );
  }
}
