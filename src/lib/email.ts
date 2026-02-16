import { Resend } from "resend";
import type { QuoteFormValues } from "@/lib/validations";
import { escapeHtml } from "@/lib/utils";

function getResend() {
  return new Resend(process.env.RESEND_API_KEY || "");
}
const CONTACT_EMAIL = process.env.CONTACT_EMAIL || "info@a-1weedcontrol.com";

export async function sendNotificationEmail(data: QuoteFormValues) {
  const safeData = {
    name: escapeHtml(data.name),
    email: escapeHtml(data.email),
    phone: escapeHtml(data.phone),
    address: escapeHtml(data.address),
    city: escapeHtml(data.city),
    propertyType: escapeHtml(data.propertyType),
    serviceNeeded: escapeHtml(data.serviceNeeded),
    message: data.message ? escapeHtml(data.message) : "",
  };

  await getResend().emails.send({
    from: "A-1 Weed Control <noreply@a-1weedcontrol.com>",
    to: CONTACT_EMAIL,
    subject: `New Quote Request from ${safeData.name}`,
    html: `
      <h2>New Quote Request</h2>
      <table style="border-collapse:collapse;width:100%;max-width:600px;">
        <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Name</td><td style="padding:8px;border:1px solid #ddd;">${safeData.name}</td></tr>
        <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Email</td><td style="padding:8px;border:1px solid #ddd;">${safeData.email}</td></tr>
        <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Phone</td><td style="padding:8px;border:1px solid #ddd;">${safeData.phone}</td></tr>
        <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Address</td><td style="padding:8px;border:1px solid #ddd;">${safeData.address}</td></tr>
        <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">City</td><td style="padding:8px;border:1px solid #ddd;">${safeData.city}</td></tr>
        <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Property Type</td><td style="padding:8px;border:1px solid #ddd;">${safeData.propertyType}</td></tr>
        <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Service Needed</td><td style="padding:8px;border:1px solid #ddd;">${safeData.serviceNeeded}</td></tr>
        ${safeData.message ? `<tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Message</td><td style="padding:8px;border:1px solid #ddd;">${safeData.message}</td></tr>` : ""}
      </table>
    `,
  });
}

export async function sendConfirmationEmail(data: QuoteFormValues) {
  const safeData = {
    name: escapeHtml(data.name),
    serviceNeeded: escapeHtml(data.serviceNeeded),
    propertyType: escapeHtml(data.propertyType),
    address: escapeHtml(data.address),
    city: escapeHtml(data.city),
  };

  await getResend().emails.send({
    from: "A-1 Weed Control <noreply@a-1weedcontrol.com>",
    to: data.email,
    subject: "We received your quote request — A-1 Weed Control",
    html: `
      <h2>Thank you, ${safeData.name}!</h2>
      <p>We've received your quote request and will get back to you within 1 business day.</p>
      <p><strong>Your request details:</strong></p>
      <ul>
        <li>Service: ${safeData.serviceNeeded}</li>
        <li>Property Type: ${safeData.propertyType}</li>
        <li>Location: ${safeData.address}, ${safeData.city}</li>
      </ul>
      <p>Need immediate assistance? Give us a call at <strong>480-832-4111</strong>.</p>
      <p>Thank you for choosing A-1 Weed Control!</p>
    `,
  });
}
