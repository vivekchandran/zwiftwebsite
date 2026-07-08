import nodemailer from "nodemailer";
import type { EnquiryInput } from "./enquiry-schema";
import { siteConfig } from "./site-config";

function getTransport() {
  if (!process.env.SMTP_HOST) return null;
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: process.env.SMTP_USER
      ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD }
      : undefined,
  });
}

function renderHtml(enquiry: EnquiryInput) {
  const rows = [
    ["Name", enquiry.name],
    ["Company", enquiry.company],
    ["Designation", enquiry.designation],
    ["Email", enquiry.email],
    ["Phone", enquiry.phone],
    ["WhatsApp", enquiry.whatsapp],
    ["Country", enquiry.country],
    ["City", enquiry.city],
    ["Industry", enquiry.industry],
    ["Project Type", enquiry.projectType],
    ["Number of Locations", enquiry.locations],
    ["Estimated Budget", enquiry.budget],
    ["Timeline", enquiry.timeline],
    ["Preferred Contact Method", enquiry.contactMethod],
    ["Message", enquiry.message],
  ]
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 12px;font-weight:600;color:#0B1220;border-bottom:1px solid #eee;">${label}</td><td style="padding:8px 12px;color:#334155;border-bottom:1px solid #eee;">${value || "—"}</td></tr>`
    )
    .join("");

  return `<div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;">
    <h2 style="color:#0B1220;">New Consultation Request — ${siteConfig.shortName}</h2>
    <table style="width:100%;border-collapse:collapse;">${rows}</table>
  </div>`;
}

export async function sendEnquiryEmail(enquiry: EnquiryInput) {
  const transport = getTransport();
  const recipient = process.env.ENQUIRY_NOTIFICATION_EMAIL || siteConfig.email;
  if (!transport) {
    console.info("[mailer] SMTP not configured — skipping email dispatch for", enquiry.email);
    return { sent: false };
  }

  await transport.sendMail({
    from: process.env.SMTP_FROM || `"${siteConfig.name}" <no-reply@zwiftsolutions.com>`,
    to: recipient,
    replyTo: enquiry.email,
    subject: `New Consultation Request — ${enquiry.name}${enquiry.company ? ` (${enquiry.company})` : ""}`,
    html: renderHtml(enquiry),
  });

  return { sent: true };
}
