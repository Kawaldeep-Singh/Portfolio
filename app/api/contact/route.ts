import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface ContactBody {
  name?: string;
  email?: string;
  message?: string;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactBody;
    const name = body.name?.trim() || "";
    const email = body.email?.trim() || "";
    const message = body.message?.trim() || "";

    // Validation
    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your name (minimum 2 characters)." },
        { status: 400 }
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }
    if (message.length < 10) {
      return NextResponse.json(
        { ok: false, error: "Message must be at least 10 characters." },
        { status: 400 }
      );
    }

    const gmailUser = process.env.EMAIL_USER;
    const gmailPass = process.env.EMAIL_PASS;
    const adminEmail = process.env.ADMIN_ALERT_EMAIL || "kawaldeep8395@gmail.com";

    // Dev mode fallback — no credentials configured
    if (!gmailUser || !gmailPass) {
      console.log("[Contact Form — Dev Mode]", { name, email, message });
      return NextResponse.json({
        ok: true,
        message: "Thank you for reaching out! Message received.",
      });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    });

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");
    const receivedAt = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "short",
    });

    // --- Email to admin (Kawaldeep) ---
    await transporter.sendMail({
      from: `"Portfolio Contact" <${gmailUser}>`,
      to: adminEmail,
      replyTo: email,
      subject: `🔔 New Inquiry from ${name} — Portfolio`,
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0C1020; color: #F6F8FB; padding: 32px; border-radius: 12px;">
          <div style="border-bottom: 2px solid #DF0E0E; padding-bottom: 16px; margin-bottom: 24px;">
            <h2 style="margin: 0; color: #DF0E0E; font-size: 20px; letter-spacing: 0.5px;">
              📩 New Portfolio Contact
            </h2>
            <p style="margin: 6px 0 0; color: #94A3B8; font-size: 13px;">Received: ${receivedAt} IST</p>
          </div>

          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr>
              <td style="padding: 10px 12px; background: #1E293B; border-radius: 8px 8px 0 0; font-weight: 600; color: #94A3B8; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; width: 100px;">Name</td>
              <td style="padding: 10px 12px; background: #1E293B; border-radius: 8px 8px 0 0; color: #F6F8FB; font-size: 15px;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding: 10px 12px; background: #0F172A; font-weight: 600; color: #94A3B8; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Email</td>
              <td style="padding: 10px 12px; background: #0F172A; color: #DF0E0E; font-size: 15px;">
                <a href="mailto:${safeEmail}" style="color: #DF0E0E; text-decoration: none;">${safeEmail}</a>
              </td>
            </tr>
          </table>

          <div style="background: #1E293B; border-left: 3px solid #DF0E0E; border-radius: 0 8px 8px 0; padding: 16px 20px; margin-bottom: 24px;">
            <p style="margin: 0 0 8px; color: #94A3B8; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; font-weight: 600;">Message</p>
            <p style="margin: 0; color: #F6F8FB; font-size: 15px; line-height: 1.7;">${safeMessage}</p>
          </div>

          <a href="mailto:${safeEmail}?subject=Re: Your inquiry — Kawaldeep Singh"
             style="display: inline-block; background: #DF0E0E; color: #fff; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 14px;">
            Reply to ${safeName}
          </a>

          <p style="margin: 24px 0 0; color: #334155; font-size: 12px; border-top: 1px solid #1E293B; padding-top: 16px;">
            This email was sent from your portfolio contact form at kawaldeepsingh.dev
          </p>
        </div>
      `,
    });

    // --- Auto-reply to sender ---
    await transporter.sendMail({
      from: `"Kawaldeep Singh" <${gmailUser}>`,
      to: email,
      subject: `Thanks for reaching out, ${name}! 🙌`,
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0C1020; color: #F6F8FB; padding: 32px; border-radius: 12px;">
          <div style="border-bottom: 2px solid #DF0E0E; padding-bottom: 16px; margin-bottom: 24px;">
            <h2 style="margin: 0; color: #F6F8FB; font-size: 22px;">Hey ${safeName} 👋</h2>
            <p style="margin: 8px 0 0; color: #94A3B8; font-size: 14px;">Thanks for getting in touch!</p>
          </div>

          <p style="color: #CBD5E1; line-height: 1.8; font-size: 15px;">
            I've received your message and will get back to you within <strong style="color: #F6F8FB;">24–48 hours</strong>.
            If it's urgent, feel free to WhatsApp or call me directly.
          </p>

          <div style="background: #1E293B; border-radius: 10px; padding: 20px 24px; margin: 24px 0;">
            <p style="margin: 0 0 4px; color: #94A3B8; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Your Message</p>
            <p style="margin: 0; color: #CBD5E1; font-size: 14px; line-height: 1.7; border-left: 3px solid #DF0E0E; padding-left: 14px;">${safeMessage}</p>
          </div>

          <div style="margin: 28px 0; display: flex; gap: 12px;">
            <a href="https://www.linkedin.com/in/kawaldeepsingh8395"
               style="display: inline-block; background: #0A66C2; color: #fff; padding: 10px 20px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 13px; margin-right: 10px;">
              LinkedIn
            </a>
            <a href="https://github.com/Kawaldeep-Singh"
               style="display: inline-block; background: #24292F; color: #fff; padding: 10px 20px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 13px;">
              GitHub
            </a>
          </div>

          <p style="margin: 0; color: #64748B; font-size: 13px; line-height: 1.6;">
            Best regards,<br/>
            <strong style="color: #F6F8FB;">Kawaldeep Singh</strong><br/>
            <span style="color: #DF0E0E;">Full Stack Developer &amp; Team Lead</span><br/>
            Gurgaon, India
          </p>

          <p style="margin: 24px 0 0; color: #334155; font-size: 11px; border-top: 1px solid #1E293B; padding-top: 16px;">
            This is an automated response from kawaldeepsingh.dev
          </p>
        </div>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[Contact API Error]", err);
    return NextResponse.json(
      { ok: false, error: "Failed to send message. Please try again." },
      { status: 500 }
    );
  }
}
