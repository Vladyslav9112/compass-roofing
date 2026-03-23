import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface ContactPayload {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

function sanitize(str: string): string {
  return String(str).replace(/[<>]/g, "").trim().slice(0, 2000);
}

function validatePayload(body: unknown): body is ContactPayload {
  if (!body || typeof body !== "object") return false;
  const b = body as Record<string, unknown>;
  return (
    typeof b.fullName === "string" &&
    b.fullName.trim().length > 0 &&
    typeof b.phone === "string" &&
    b.phone.trim().length > 0 &&
    typeof b.email === "string" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email) &&
    typeof b.service === "string" &&
    b.service.trim().length > 0 &&
    typeof b.message === "string" &&
    b.message.trim().length > 0
  );
}

async function sendEmail(data: ContactPayload) {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const now = new Date().toLocaleString("en-CA", {
    timeZone: "America/Toronto",
    dateStyle: "full",
    timeStyle: "short",
  });

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f0f0f0;font-family:'Segoe UI',Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f0f0f0;padding:32px 16px;">
  <tr><td align="center">
    <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.12);">

      <!-- HEADER -->
      <tr>
        <td style="background:linear-gradient(135deg,#0B0B0C 0%,#1a1a1d 100%);padding:36px 40px;text-align:center;">
          <div style="display:inline-block;border:2px solid #D4AF37;border-radius:8px;padding:6px 18px;margin-bottom:16px;">
            <span style="color:#D4AF37;font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;">Compass Roofing</span>
          </div>
          <h1 style="color:#ffffff;margin:0;font-size:26px;font-weight:800;line-height:1.2;">New Lead Received</h1>
          <p style="color:#9CA3AF;margin:10px 0 0;font-size:13px;">📅 ${now}</p>
        </td>
      </tr>

      <!-- ALERT BANNER -->
      <tr>
        <td style="background:#D4AF37;padding:12px 40px;text-align:center;">
          <p style="margin:0;font-size:13px;font-weight:700;color:#0B0B0C;letter-spacing:0.5px;">
            ⚡ Action Required — Respond within 24 hours for best conversion
          </p>
        </td>
      </tr>

      <!-- BODY -->
      <tr>
        <td style="background:#ffffff;padding:40px;">

          <!-- Info cards -->
          <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
            <tr>
              <td width="48%" style="background:#f8f8f8;border-radius:8px;padding:16px 18px;vertical-align:top;">
                <p style="margin:0 0 4px;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#9CA3AF;">Client Name</p>
                <p style="margin:0;font-size:16px;font-weight:700;color:#111;">${sanitize(data.fullName)}</p>
              </td>
              <td width="4%"></td>
              <td width="48%" style="background:#f8f8f8;border-radius:8px;padding:16px 18px;vertical-align:top;">
                <p style="margin:0 0 4px;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#9CA3AF;">Requested Service</p>
                <p style="margin:0;font-size:16px;font-weight:700;color:#111;">${sanitize(data.service)}</p>
              </td>
            </tr>
          </table>

          <!-- Contact details -->
          <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
            <tr>
              <td style="padding:14px 0;border-bottom:1px solid #f0f0f0;">
                <table width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td width="32" style="vertical-align:middle;">
                      <div style="width:32px;height:32px;background:#D4AF3720;border-radius:6px;text-align:center;line-height:32px;font-size:16px;">📞</div>
                    </td>
                    <td style="padding-left:12px;vertical-align:middle;">
                      <p style="margin:0;font-size:11px;color:#9CA3AF;font-weight:600;text-transform:uppercase;letter-spacing:1px;">Phone</p>
                      <a href="tel:${sanitize(data.phone)}" style="color:#D4AF37;font-size:15px;font-weight:700;text-decoration:none;">${sanitize(data.phone)}</a>
                    </td>
                    <td align="right" style="vertical-align:middle;">
                      <a href="tel:${sanitize(data.phone)}" style="background:#D4AF37;color:#0B0B0C;font-size:12px;font-weight:700;padding:7px 16px;border-radius:20px;text-decoration:none;">Call Now</a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:14px 0;">
                <table width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td width="32" style="vertical-align:middle;">
                      <div style="width:32px;height:32px;background:#D4AF3720;border-radius:6px;text-align:center;line-height:32px;font-size:16px;">✉️</div>
                    </td>
                    <td style="padding-left:12px;vertical-align:middle;">
                      <p style="margin:0;font-size:11px;color:#9CA3AF;font-weight:600;text-transform:uppercase;letter-spacing:1px;">Email</p>
                      <a href="mailto:${sanitize(data.email)}" style="color:#D4AF37;font-size:15px;font-weight:700;text-decoration:none;">${sanitize(data.email)}</a>
                    </td>
                    <td align="right" style="vertical-align:middle;">
                      <a href="mailto:${sanitize(data.email)}" style="background:#f0f0f0;color:#111;font-size:12px;font-weight:700;padding:7px 16px;border-radius:20px;text-decoration:none;">Reply</a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>

          <!-- Message -->
          <div style="background:#f8f8f8;border-left:4px solid #D4AF37;border-radius:0 8px 8px 0;padding:20px 22px;">
            <p style="margin:0 0 10px;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#9CA3AF;">Client Message</p>
            <p style="margin:0;font-size:14px;line-height:1.7;color:#333;">${sanitize(data.message).replace(/\n/g, "<br/>")}</p>
          </div>

        </td>
      </tr>

      <!-- FOOTER -->
      <tr>
        <td style="background:#0B0B0C;padding:24px 40px;text-align:center;">
          <p style="margin:0 0 6px;color:#D4AF37;font-size:13px;font-weight:700;letter-spacing:1px;">COMPASS ROOFING</p>
          <p style="margin:0;color:#4B5563;font-size:12px;">Ontario, Canada &nbsp;·&nbsp; Professional Roofing Services</p>
        </td>
      </tr>

    </table>
  </td></tr>
</table>
</body>
</html>`;

  await transporter.sendMail({
    from: `"Compass Roofing" <${process.env.SMTP_USER}>`,
    to: process.env.CONTACT_RECEIVER_EMAIL,
    replyTo: data.email,
    subject: `New Roofing Request: ${data.service} — ${data.fullName}`,
    html,
  });
}

async function sendTelegram(data: ContactPayload) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return;

  const text =
    `🏠 *New Roofing Request*\n\n` +
    `👤 *Name:* ${sanitize(data.fullName)}\n` +
    `📞 *Phone:* ${sanitize(data.phone)}\n` +
    `📧 *Email:* ${sanitize(data.email)}\n` +
    `🔧 *Service:* ${sanitize(data.service)}\n\n` +
    `💬 *Message:*\n${sanitize(data.message)}`;

  const url = `https://api.telegram.org/bot${token}/sendMessage`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text, parse_mode: "Markdown" }),
  });

  if (!res.ok) {
    const body = await res.text();
    console.error("Telegram API error:", body);
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (!validatePayload(body)) {
      return NextResponse.json(
        { message: "Invalid form data" },
        { status: 400 },
      );
    }

    const data: ContactPayload = {
      fullName: sanitize(body.fullName),
      phone: sanitize(body.phone),
      email: sanitize(body.email),
      service: sanitize(body.service),
      message: sanitize(body.message),
    };

    const [emailResult, telegramResult] = await Promise.allSettled([
      sendEmail(data),
      sendTelegram(data),
    ]);

    if (emailResult.status === "rejected") {
      console.error("Email sending failed:", emailResult.reason);
      return NextResponse.json(
        { message: "Failed to send email. Please try calling us directly." },
        { status: 500 },
      );
    }

    if (telegramResult.status === "rejected") {
      console.warn("Telegram notification failed:", telegramResult.reason);
      // Don't fail the request if only Telegram fails
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { message: "Server error. Please try again." },
      { status: 500 },
    );
  }
}
