const referenceField = "Website_Enquiry_Reference";
const requestTimeout = 4000;
const accountsDomains = new Set([
  "accounts.zoho.com",
  "accounts.zoho.eu",
  "accounts.zoho.in",
  "accounts.zoho.com.au",
  "accounts.zoho.jp",
  "accounts.zoho.ca",
  "accounts.zoho.sa",
  "accounts.zoho.com.cn",
]);

type Token = { accessToken: string; apiOrigin: string; expiresAt: number };
let cachedToken: { credentials: string; response: Promise<Token> } | undefined;

async function refreshToken(accountsDomain: string, credentials: string): Promise<Token> {
  const response = await fetch(`https://${accountsDomain}/oauth/v2/token`, {
    method: "POST",
    body: credentials,
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    redirect: "error",
    signal: AbortSignal.timeout(requestTimeout),
  });
  if (!response.ok) throw new Error("Zoho token request failed");
  const { access_token, api_domain, expires_in } = await response.json();
  const apiOrigin = new URL(api_domain).origin;
  const suffix = accountsDomain.replace("accounts.zoho", "");
  if (
    typeof access_token !== "string" || !access_token ||
    ![
      `https://www.zohoapis${suffix}`,
      `https://sandbox.zohoapis${suffix}`,
    ].includes(apiOrigin) ||
    typeof expires_in !== "number" || !Number.isFinite(expires_in)
  ) throw new Error("Invalid Zoho token response");
  return { accessToken: access_token, apiOrigin, expiresAt: Date.now() + expires_in * 1000 };
}

async function getToken(accountsDomain: string, credentials: string) {
  const key = `${accountsDomain} ${credentials}`;
  const existing = cachedToken;
  if (existing?.credentials === key) {
    const token = await existing.response;
    if (token.expiresAt > Date.now() + 60_000) return token;
    if (cachedToken !== existing) return getToken(accountsDomain, credentials);
  }
  const pending = { credentials: key, response: refreshToken(accountsDomain, credentials) };
  cachedToken = pending;
  try {
    return await pending.response;
  } catch (error) {
    if (cachedToken === pending) cachedToken = undefined;
    throw error;
  }
}

export async function recordZohoEnquiry(
  reference: string,
  enquiry: {
    name: string;
    business: string;
    email: string;
    phone: string;
    service: string;
    contact: string;
    details: string;
    simulator: boolean;
  },
): Promise<"disabled" | "recorded" | "failed"> {
  if (process.env.ZOHO_CRM_ENQUIRIES_ENABLED !== "true") return "disabled";

  const { ZOHO_ACCOUNTS_DOMAIN, ZOHO_CLIENT_ID, ZOHO_CLIENT_SECRET, ZOHO_REFRESH_TOKEN } = process.env;
  if (
    !ZOHO_ACCOUNTS_DOMAIN || !accountsDomains.has(ZOHO_ACCOUNTS_DOMAIN) ||
    !ZOHO_CLIENT_ID || !ZOHO_CLIENT_SECRET || !ZOHO_REFRESH_TOKEN
  ) {
    console.error("Tokani CRM enquiry capture is missing configuration");
    return "failed";
  }

  const { name, business, email, phone, service, contact, details, simulator } = enquiry;
  const lastSpace = name.lastIndexOf(" ");
  const firstName = lastSpace >= 0 ? name.slice(0, lastSpace).trim() : "";
  const lastName = name.slice(lastSpace + 1);
  const enquiryType = simulator ? "Logistics & Fulfilment" : "General";
  const credentials = new URLSearchParams({
    grant_type: "refresh_token",
    client_id: ZOHO_CLIENT_ID,
    client_secret: ZOHO_CLIENT_SECRET,
    refresh_token: ZOHO_REFRESH_TOKEN,
  }).toString();

  try {
    const token = await getToken(ZOHO_ACCOUNTS_DOMAIN, credentials);
    const response = await fetch(`${token.apiOrigin}/crm/v8/Leads`, {
      method: "POST",
      headers: {
        Authorization: `Zoho-oauthtoken ${token.accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        data: [{
          [referenceField]: reference,
          Website_Enquiry_Type: enquiryType,
          First_Name: firstName.slice(0, 40) || undefined,
          Last_Name: lastName.slice(0, 80),
          Company: business || "Individual enquiry",
          Email: email.length <= 100 ? email : undefined,
          Phone: phone && phone.length <= 30 ? phone : undefined,
          Lead_Status: "Not Contacted",
          Description: [
            `Source: Tokani website`,
            `Name: ${name}`,
            `Email: ${email}`,
            `Phone / WhatsApp: ${phone || "Not provided"}`,
            `${simulator ? "Request type" : "Service"}: ${service}`,
            `Preferred contact: ${contact}`,
            "",
            details,
          ].join("\n"),
        }],
        trigger: [],
        skip_feature_execution: [{ name: "cadences" }],
      }),
      redirect: "error",
      signal: AbortSignal.timeout(requestTimeout),
    });
    if (response.status === 401 && (await cachedToken?.response) === token) cachedToken = undefined;
    const result = (await response.json()).data?.[0];
    if (response.ok && result?.code === "SUCCESS" && result?.details?.id) return "recorded";
    if (result?.code === "DUPLICATE_DATA" && result.details?.api_name === referenceField) {
      return "recorded";
    }
    console.error("Tokani CRM enquiry capture failed", response.status);
  } catch {
    console.error("Tokani CRM service unavailable");
  }
  return "failed";
}
