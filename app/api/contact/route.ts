import { simulatorRequestTypes } from "../../lib/simulator-enquiry.ts";
import { isBusinessType, isGeneralEnquiryChoice, softwareEnquiryNote } from "../../lib/enquiry-options.ts";

const recipient = "askme@tokani.com.fj";
const fallbackFrom = "Tokani Technologies <askme@tokani.com.fj>";
const replyTo = "askme@tokani.com.fj";
const websiteUrl = "https://www.tokani.com.fj";
const phone = { href: "+6799021622", label: "+679 902 1622" };
const enquiriesTeam = "Tokani Enquiries Team";
const companyName = "Tokani Technologies Pte Limited";

function clean(value: unknown, maximum = 2000) {
  return String(value ?? "")
    .trim()
    .slice(0, maximum);
}

function escapeHtml(value: string) {
  return value.replace(
    /[&<>'"]/g,
    (character) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[
        character
      ] || character,
  );
}

function confirmationHtml({
  name,
  business,
  service,
  contact,
  note,
}: {
  name: string;
  business: string;
  service: string;
  contact: string;
  note: string;
}) {
  const safeName = escapeHtml(name);
  const safeBusiness = escapeHtml(business || "Not provided");
  const safeService = escapeHtml(service);
  const safeContact = escapeHtml(contact);

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Tokani enquiry received</title>
  </head>
  <body style="margin:0;background:#F2F2F2;font-family:Arial,Helvetica,sans-serif;color:#2B2B2B;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;background:#F2F2F2;">
      <tr>
        <td align="center" style="padding-top:32px;padding-right:16px;padding-bottom:32px;padding-left:16px;">
          <!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#FFFFFF;border-collapse:collapse;">
            <tr>
              <td bgcolor="#FFFFFF" style="background-color:#FFFFFF;padding:22px 24px 18px;border-top:5px solid #4DB6E2;border-bottom:1px solid #E8DED3;">
                <a href="${websiteUrl}" style="display:inline-block;color:#111111;text-decoration:none;">
                  <img src="${websiteUrl}/brand/tokani-email-logo.png" width="210" height="96" alt="Tokani Technologies" style="display:block;width:210px;max-width:100%;height:auto;border:0;font-family:Arial,Helvetica,sans-serif;font-size:17px;font-weight:700;color:#111111;">
                </a>
              </td>
            </tr>
            <tr>
              <td style="padding-top:34px;padding-right:30px;padding-bottom:8px;padding-left:30px;">
                <h1 style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:28px;line-height:35px;font-weight:700;color:#111111;">Vinaka, ${safeName}.</h1>
              </td>
            </tr>
            <tr>
              <td style="padding-top:8px;padding-right:30px;padding-bottom:8px;padding-left:30px;">
                <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:25px;color:#2B2B2B;">We’ve received your enquiry and will review it before getting back to you. We normally respond within one business day.</p>
              </td>
            </tr>
            <tr>
              <td style="padding-top:22px;padding-right:30px;padding-bottom:8px;padding-left:30px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;border-collapse:collapse;border-top:1px solid #E4E4E4;">
                  <tr>
                    <td style="padding-top:18px;padding-right:0;padding-bottom:8px;padding-left:0;">
                      <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:18px;font-weight:700;color:#8B5E34;text-transform:uppercase;letter-spacing:.6px;">Enquiry summary</p>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding-top:0;padding-right:0;padding-bottom:4px;padding-left:0;">
                      <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:22px;color:#2B2B2B;"><strong>Business:</strong> ${safeBusiness}</p>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding-top:0;padding-right:0;padding-bottom:4px;padding-left:0;">
                      <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:22px;color:#2B2B2B;"><strong>What you need:</strong> ${safeService}</p>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding-top:0;padding-right:0;padding-bottom:0;padding-left:0;">
                      <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:22px;color:#2B2B2B;"><strong>Preferred contact:</strong> ${safeContact}</p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding-top:24px;padding-right:30px;padding-bottom:34px;padding-left:30px;">
                ${note ? `<p style="margin:0 0 12px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:22px;color:#2B2B2B;">${escapeHtml(note)}</p>` : ""}<p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:22px;color:#555555;">If you need to add anything before we reply, just respond to this email.</p>
              </td>
            </tr>
            <tr>
              <td bgcolor="#F7F3EE" style="background-color:#F7F3EE;padding:20px 24px;border-top:3px solid #8B5E34;">
                <p style="margin:0 0 6px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:21px;color:#111111;">Kind regards,<br><strong>${enquiriesTeam}</strong><br>${companyName}</p>
                <p style="margin:0 0 10px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:22px;color:#111111;">
                  <a href="mailto:${replyTo}" style="color:#155A81;text-decoration:underline;">${replyTo}</a><br>
                  <a href="tel:${phone.href}" style="color:#155A81;text-decoration:underline;">${phone.label}</a><br>
                  <a href="${websiteUrl}" style="color:#155A81;text-decoration:underline;">www.tokani.com.fj</a>
                </p>
                <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:21px;font-weight:700;color:#8B5E34;">Your friend in technology.</p>
                <p style="margin:4px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:20px;color:#5D5146;">Built in Fiji. Built for the way we do business.</p>
              </td>
            </tr>
          </table>
          <!--[if mso]></td></tr></table><![endif]-->
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function confirmationText({
  name,
  business,
  service,
  contact,
  note,
}: {
  name: string;
  business: string;
  service: string;
  contact: string;
  note: string;
}) {
  return [
    `Vinaka, ${name}.`,
    "",
    "We’ve received your Tokani enquiry and will review it before getting back to you. We normally respond within one business day.",
    "",
    "Enquiry summary",
    `Business: ${business || "Not provided"}`,
    `What you need: ${service}`,
    `Preferred contact: ${contact}`,
    "",
    ...(note ? [note, ""] : []),
    "If you need to add anything before we reply, just respond to this email.",
    "",
    "Kind regards,",
    enquiriesTeam,
    companyName,
    replyTo,
    phone.label,
    websiteUrl,
    "",
    "Your friend in technology.",
    "Built in Fiji. Built for the way we do business.",
  ].join("\n");
}

export const maxDuration = 30;
const contacts = new Set(["Email", "Phone call", "WhatsApp"]);
const simulatorServices = new Set<string>(simulatorRequestTypes);
const limits: Record<string, number> = {
  name: 120,
  business: 160,
  email: 254,
  phone: 80,
  businessType: 80,
  category: 80,
  service: 120,
  contact: 80,
  details: 4000,
  website: 200,
};

// Best-effort abuse limit, held in memory per server instance. It needs no
// paid service, so it is not a global guarantee: a platform firewall rule is
// the stronger control if one becomes available.
const rateWindowMs = 15 * 60 * 1000;
const rateMaximum = 5;
const rateTrackedClients = 5000;
const recentSubmissions = new Map<string, number[]>();

function clientAddress(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const first = forwarded?.split(",")[0]?.trim();
  return first || request.headers.get("x-real-ip")?.trim() || "";
}

function rateLimited(client: string, now = Date.now()) {
  if (!client) return false;
  const recent = (recentSubmissions.get(client) ?? []).filter(
    (time) => now - time < rateWindowMs,
  );
  if (recent.length >= rateMaximum) {
    recentSubmissions.set(client, recent);
    return true;
  }
  recent.push(now);
  recentSubmissions.delete(client);
  recentSubmissions.set(client, recent);
  while (recentSubmissions.size > rateTrackedClients) {
    const oldest = recentSubmissions.keys().next().value;
    if (oldest === undefined) break;
    recentSubmissions.delete(oldest);
  }
  return false;
}

// Names and business names are repeated in the confirmation sent to the
// submitted address, so links there could turn the form into a spam relay.
const linkPattern = /(:\/\/|www\.)/i;

async function sendEmail(apiKey: string, body: Record<string, unknown>) {
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok)
      console.error("Tokani email delivery failed", response.status);
    return response.ok;
  } catch {
    console.error("Tokani email service unavailable");
    return false;
  }
}

async function readPayload(
  request: Request,
): Promise<Record<string, unknown> | null> {
  if (!request.body) return null;
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 24000) {
        await reader.cancel();
        return null;
      }
      chunks.push(value);
    }
    const buffer = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) {
      buffer.set(chunk, offset);
      offset += chunk.byteLength;
    }
    const parsed: unknown = JSON.parse(new TextDecoder().decode(buffer));
    return parsed !== null &&
      typeof parsed === "object" &&
      !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : null;
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin)
    return Response.json({ error: "Invalid enquiry origin." }, { status: 403 });
  if (
    !request.headers
      .get("content-type")
      ?.toLowerCase()
      .startsWith("application/json")
  )
    return Response.json({ error: "JSON required." }, { status: 415 });
  const payload = await readPayload(request);
  if (!payload)
    return Response.json({ error: "Invalid enquiry." }, { status: 400 });
  if (typeof payload.website === "string" && payload.website.trim())
    return Response.json({ ok: true, confirmationSent: false });
  const simulator = payload.enquiryType === "simulator";
  if (payload.enquiryType !== undefined && !simulator)
    return Response.json({ error: "Invalid enquiry type." }, { status: 400 });
  for (const [key, maximum] of Object.entries(limits)) {
    if (
      payload[key] !== undefined &&
      (typeof payload[key] !== "string" ||
        (payload[key] as string).length > maximum)
    )
      return Response.json(
        { error: "Please check your enquiry details." },
        { status: 400 },
      );
  }
  const name = clean(payload.name, 120);
  const business = clean(payload.business, 160);
  const email = clean(payload.email, 254);
  const phone = clean(payload.phone, 80);
  const businessType = clean(payload.businessType, 80);
  const category = clean(payload.category, 80);
  const service = clean(payload.service, 120);
  const contact = clean(payload.contact, 80);
  const details = clean(payload.details, 4000);
  // An open tab can send the form as it was before an update: an option we no longer
  // list, or (below) no consent field at all. It is still refused. The code lets the page
  // explain how to continue without losing what the visitor wrote.
  if (
    simulator
      ? service && !simulatorServices.has(service)
      : category && service && !isGeneralEnquiryChoice(category, service)
  )
    return Response.json(
      {
        error: "This form has changed since you opened it. Please open the updated form and send your enquiry from there.",
        code: "form_outdated",
      },
      { status: 400 },
    );
  if (
    !name ||
    (simulator && !business) ||
    !email ||
    (contact !== "Email" && !phone) ||
    !details ||
    !(simulator
      ? payload.category === undefined && simulatorServices.has(service)
      : isGeneralEnquiryChoice(category, service)) ||
    (businessType && (simulator || !isBusinessType(businessType))) ||
    !contacts.has(contact) ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    /[\r\n]/.test(name + business + phone)
  ) {
    return Response.json(
      { error: "Please complete all required fields." },
      { status: 400 },
    );
  }
  if (payload.consent !== true)
    return Response.json(
      {
        error: "Please confirm that we may use your details to respond.",
        ...("consent" in payload ? {} : { code: "form_outdated" }),
      },
      { status: 400 },
    );
  if (linkPattern.test(name) || linkPattern.test(business))
    return Response.json(
      { error: "Please remove web links from your name and business." },
      { status: 400 },
    );
  if (rateLimited(clientAddress(request)))
    return Response.json(
      { error: "Too many enquiries. Please try again later or email us." },
      { status: 429, headers: { "Retry-After": String(rateWindowMs / 1000) } },
    );
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey)
    return Response.json(
      { error: "Email delivery is not configured.", fallback: true },
      { status: 503 },
    );
  const from = process.env.CONTACT_FROM_EMAIL || fallbackFrom;
  const heading = simulator ? "New Logistics Simulator enquiry" : "New Tokani website enquiry";
  const subject = simulator ? heading : "New Tokani enquiry";
  const detailsLabel = simulator ? "Enquiry details" : "Project details";
  const note = !simulator && category === "Software Services" ? softwareEnquiryNote : "";
  const confirmationService = simulator ? `Logistics & Fulfilment — ${service}` : `${category} — ${service}`;
  const safe = Object.fromEntries(
    Object.entries({
      name,
      business: business || "Not provided",
      businessType,
      email,
      phone: phone || "Not provided",
      category,
      service,
      contact,
      details,
    }).map(([key, value]) => [key, escapeHtml(value)]),
  );
  const notificationSent = await sendEmail(apiKey, {
    from,
    to: [recipient],
    reply_to: email,
    subject: `${subject} — ${business || name} — ${simulator ? service : `${category} — ${service}`}`,
    text: [
      heading,
      "",
      `Name: ${name}`,
      `Business: ${business || "Not provided"}`,
      ...(businessType ? [`Type of business: ${businessType}`] : []),
      `Email: ${email}`,
      `Phone / WhatsApp: ${phone || "Not provided"}`,
      ...(!simulator ? [`Category: ${category}`] : []),
      `Service: ${service}`,
      `Preferred contact: ${contact}`,
      "",
      `${detailsLabel}:`,
      details,
    ].join("\n"),
    html: `<div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;color:#222"><h1>${heading}</h1><p><strong>Name:</strong> ${safe.name}</p><p><strong>Business:</strong> ${safe.business}</p>${businessType ? `<p><strong>Type of business:</strong> ${safe.businessType}</p>` : ""}<p><strong>Email:</strong> ${safe.email}</p><p><strong>Phone:</strong> ${safe.phone}</p>${simulator ? "" : `<p><strong>Category:</strong> ${safe.category}</p>`}<p><strong>Service:</strong> ${safe.service}</p><p><strong>Preferred contact:</strong> ${safe.contact}</p><h2>${detailsLabel}</h2><p style="white-space:pre-wrap">${safe.details}</p></div>`,
  });
  if (!notificationSent)
    return Response.json({ error: "Email delivery failed." }, { status: 502 });
  const confirmationSent = await sendEmail(apiKey, {
    from,
    to: [email],
    reply_to: replyTo,
    subject: simulator ? "Vinaka — we’ve received your Logistics Simulator enquiry" : "Vinaka — we’ve received your Tokani enquiry",
    text: confirmationText({ name, business, service: confirmationService, contact, note }),
    html: confirmationHtml({ name, business, service: confirmationService, contact, note }),
  });
  return Response.json({ ok: true, confirmationSent });
}
