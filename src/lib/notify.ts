import "server-only";
import nodemailer from "nodemailer";

/** Emails the team in plain text. Returns false while the email settings are not filled in. */
export async function notifyTeam(subject: string, text: string, replyTo: string): Promise<boolean> {
  const { EMAIL_HOST_USER: user, EMAIL_HOST_PASSWORD: pass } = process.env;
  if (!user || !pass) return false;
  const transport = nodemailer.createTransport({
    host: process.env.EMAIL_HOST || "smtp.gmail.com",
    port: Number(process.env.EMAIL_PORT) || 587,
    auth: { user, pass },
  });
  await transport.sendMail({
    from: { name: "Aethrix Nexus Nova", address: user },
    to: process.env.ADMIN_NOTIFICATION_EMAIL || user,
    replyTo: replyTo || undefined,
    subject,
    text,
  });
  return true;
}
