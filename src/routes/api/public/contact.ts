import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

const ContactSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  message: z.string().trim().min(1).max(5000),
});

const TO_EMAIL = "jacksonashish1122@gmail.com";
const GATEWAY_URL = "https://connector-gateway.lovable.dev/google_mail/gmail/v1";

function encodeBase64Url(str: string): string {
  return Buffer.from(str, "utf-8")
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildRawEmail(opts: {
  to: string;
  fromName: string;
  replyTo: string;
  subject: string;
  text: string;
  html: string;
}): string {
  const boundary = `b_${Date.now().toString(36)}_${Math.random().toString(36).slice(2)}`;
  const subjectEncoded = `=?UTF-8?B?${Buffer.from(opts.subject, "utf-8").toString("base64")}?=`;
  const lines = [
    `To: ${opts.to}`,
    `From: ${opts.fromName} <${TO_EMAIL}>`,
    `Reply-To: ${opts.replyTo}`,
    `Subject: ${subjectEncoded}`,
    "MIME-Version: 1.0",
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
    "",
    `--${boundary}`,
    'Content-Type: text/plain; charset="UTF-8"',
    "Content-Transfer-Encoding: 7bit",
    "",
    opts.text,
    "",
    `--${boundary}`,
    'Content-Type: text/html; charset="UTF-8"',
    "Content-Transfer-Encoding: 7bit",
    "",
    opts.html,
    "",
    `--${boundary}--`,
    "",
  ];
  return encodeBase64Url(lines.join("\r\n"));
}

async function sendGmail(name: string, email: string, message: string) {
  const LOVABLE_API_KEY = process.env.LOVABLE_API_KEY;
  const GOOGLE_MAIL_API_KEY = process.env.GOOGLE_MAIL_API_KEY;
  if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY not configured");
  if (!GOOGLE_MAIL_API_KEY) throw new Error("GOOGLE_MAIL_API_KEY not configured");

  const subject = `Portfolio · New message from ${name}`;
  const receivedAt = new Date().toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  });

  const text = [
    "New message from your portfolio contact form",
    "",
    `Name:    ${name}`,
    `Email:   ${email}`,
    `Sent:    ${receivedAt} IST`,
    "",
    "Message:",
    "--------",
    message,
    "",
    "---",
    "Reply directly to this email to respond.",
  ].join("\n");

  const messageHtml = escapeHtml(message)
    .split(/\n{2,}/)
    .map((p) => `<p style="margin:0 0 14px">${p.replace(/\n/g, "<br/>")}</p>`)
    .join("");

  const html = `
<!doctype html>
<html>
  <body style="margin:0;padding:0;background:#f3f4f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.06);">
            <tr>
              <td style="background:linear-gradient(135deg,#0ea5e9,#a855f7);padding:24px 28px;color:#ffffff;">
                <div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;opacity:0.85;">Portfolio Contact</div>
                <div style="font-size:22px;font-weight:700;margin-top:4px;">New message received</div>
              </td>
            </tr>
            <tr>
              <td style="padding:28px;color:#111827;font-size:15px;line-height:1.6;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:20px;">
                  <tr>
                    <td style="padding:6px 0;color:#6b7280;font-size:13px;width:80px;">From</td>
                    <td style="padding:6px 0;font-weight:600;color:#111827;">${escapeHtml(name)}</td>
                  </tr>
                  <tr>
                    <td style="padding:6px 0;color:#6b7280;font-size:13px;">Email</td>
                    <td style="padding:6px 0;"><a href="mailto:${escapeHtml(email)}" style="color:#0ea5e9;text-decoration:none;">${escapeHtml(email)}</a></td>
                  </tr>
                  <tr>
                    <td style="padding:6px 0;color:#6b7280;font-size:13px;">Sent</td>
                    <td style="padding:6px 0;color:#374151;">${escapeHtml(receivedAt)} IST</td>
                  </tr>
                </table>

                <div style="border-left:3px solid #a855f7;padding:14px 18px;background:#faf5ff;border-radius:0 10px 10px 0;color:#1f2937;">
                  ${messageHtml || '<p style="margin:0;color:#6b7280;font-style:italic;">(empty message)</p>'}
                </div>

                <div style="margin-top:24px;text-align:center;">
                  <a href="mailto:${escapeHtml(email)}?subject=Re:%20Your%20message" style="display:inline-block;background:linear-gradient(135deg,#0ea5e9,#a855f7);color:#ffffff;text-decoration:none;font-weight:600;font-size:14px;padding:12px 22px;border-radius:10px;">Reply to ${escapeHtml(name)}</a>
                </div>
              </td>
            </tr>
            <tr>
              <td style="padding:16px 28px;background:#f9fafb;color:#9ca3af;font-size:12px;text-align:center;border-top:1px solid #f3f4f6;">
                Sent automatically from your portfolio contact form.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`.trim();

  const raw = buildRawEmail({
    to: TO_EMAIL,
    fromName: "Portfolio Contact",
    replyTo: `${name} <${email}>`,
    subject,
    text,
    html,
  });

  const res = await fetch(`${GATEWAY_URL}/users/me/messages/send`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${LOVABLE_API_KEY}`,
      "X-Connection-Api-Key": GOOGLE_MAIL_API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ raw }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Gmail send failed [${res.status}]: ${body}`);
  }
  return res.json();
}

export const Route = createFileRoute("/api/public/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let payload: unknown;
        try {
          payload = await request.json();
        } catch {
          return Response.json({ error: "Invalid JSON" }, { status: 400 });
        }

        const parsed = ContactSchema.safeParse(payload);
        if (!parsed.success) {
          return Response.json(
            { error: "Invalid input", details: parsed.error.flatten() },
            { status: 400 },
          );
        }

        const { name, email, message } = parsed.data;

        const { error } = await supabaseAdmin
          .from("contact_messages")
          .insert({ name, email, message });

        if (error) {
          console.error("[contact] insert failed:", error);
          return Response.json({ error: "Failed to save message" }, { status: 500 });
        }

        try {
          await sendGmail(name, email, message);
        } catch (err) {
          console.error("[contact] gmail send failed:", err);
          // Message is saved; report a soft success so user isn't blocked.
          return Response.json(
            { ok: true, emailDelivered: false, warning: "Saved but email delivery failed" },
            { status: 202 },
          );
        }

        return Response.json({ ok: true, emailDelivered: true });
      },
    },
  },
});
