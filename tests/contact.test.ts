import { test, afterEach } from "node:test";
import assert from "node:assert/strict";
import { POST } from "../app/api/contact/route.ts";
const originalFetch = globalThis.fetch;
const envKeys = [
  "RESEND_API_KEY", "ZOHO_CRM_ENQUIRIES_ENABLED", "ZOHO_ACCOUNTS_DOMAIN",
  "ZOHO_CLIENT_ID", "ZOHO_CLIENT_SECRET", "ZOHO_REFRESH_TOKEN",
];
const originalEnv = new Map(envKeys.map(key => [key, process.env[key]]));
afterEach(() => {
  globalThis.fetch = originalFetch;
  for (const [key, value] of originalEnv) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});
const payload = {
  name: "Test Client",
  business: "",
  email: "client@example.com",
  phone: "+679 9000000",
  service: "Not sure yet",
  contact: "Email",
  details: "Test enquiry only",
  website: "",
};
const simulatorPayload = {
  ...payload,
  enquiryType: "simulator",
  business: "Example Couriers",
  phone: "",
  service: "Simulator access for my team",
  details: "We would like to try the dispatch workflow.",
};
function req(body: unknown = payload, origin = "https://www.tokani.com.fj") {
  return new Request("https://www.tokani.com.fj/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json", origin },
    body: JSON.stringify(body),
  });
}
test("invalid shapes, enums, oversized text and malformed emails never send", async () => {
  let calls = 0;
  globalThis.fetch = async () => {
    calls++;
    return new Response("{}");
  };
  for (const body of [
    null,
    [],
    { ...payload, name: {} },
    { ...payload, email: "a@@b.com" },
    { ...payload, service: "unknown" },
    { ...payload, details: "x".repeat(4001) },
    { ...payload, name: "line\nbreak" },
    { ...payload, submissionId: "invalid" },
  ])
    assert.equal((await POST(req(body))).status, 400);
  assert.equal(calls, 0);
});
test("rejects an oversized chunked body and malformed JSON", async () => {
  const big = new Request("https://www.tokani.com.fj/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: " ".repeat(25000),
  });
  assert.equal((await POST(big)).status, 400);
  const broken = new Request("https://www.tokani.com.fj/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: "{",
  });
  assert.equal((await POST(broken)).status, 400);
});
test("rejects another origin", async () => {
  assert.equal((await POST(req(payload, "https://other.example"))).status, 403);
});
test("email enquiries can omit a phone and still deliver both emails", async () => {
  process.env.RESEND_API_KEY = "test-key";
  const sent: Record<string, unknown>[] = [];
  globalThis.fetch = async (_input, init) => {
    sent.push(JSON.parse(String(init?.body)));
    return new Response("{}");
  };
  const response = await POST(req({ ...payload, phone: undefined }));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true, confirmationSent: true });
  assert.equal(sent.length, 2);
  assert.match(String(sent[0].text), /Phone \/ WhatsApp: Not provided/);
});
test("phone and WhatsApp preferences require a phone before delivery", async () => {
  let calls = 0;
  globalThis.fetch = async () => { calls++; return new Response("{}"); };
  for (const contact of ["Phone call", "WhatsApp"])
    for (const phone of ["", "   "])
      assert.equal((await POST(req({ ...payload, contact, phone }))).status, 400);
  assert.equal(calls, 0);
});
test("honeypot never contacts email provider", async () => {
  globalThis.fetch = async () => {
    throw new Error("must not send");
  };
  assert.equal((await POST(req({ ...payload, website: "spam" }))).status, 200);
});
test("missing configuration offers explicit email fallback", async () => {
  delete process.env.RESEND_API_KEY;
  const r = await POST(req());
  assert.equal(r.status, 503);
  assert.equal((await r.json()).fallback, true);
});
test("notification failure does not attempt customer confirmation", async () => {
  process.env.RESEND_API_KEY = "test-key";
  let calls = 0;
  globalThis.fetch = async () => {
    calls++;
    return new Response("{}", { status: 500 });
  };
  assert.equal((await POST(req())).status, 502);
  assert.equal(calls, 1);
});
test("network failure before notification returns an error", async () => {
  process.env.RESEND_API_KEY = "test-key";
  globalThis.fetch = async () => {
    throw new Error("network");
  };
  assert.equal((await POST(req())).status, 502);
});
test("confirmation rejection preserves successful enquiry", async () => {
  process.env.RESEND_API_KEY = "test-key";
  let calls = 0;
  globalThis.fetch = async () =>
    new Response("{}", { status: ++calls === 1 ? 200 : 500 });
  const r = await POST(req());
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, confirmationSent: false });
});
test("confirmation network failure preserves successful enquiry", async () => {
  process.env.RESEND_API_KEY = "test-key";
  let calls = 0;
  globalThis.fetch = async () => {
    if (++calls === 2) throw new Error("network");
    return new Response("{}");
  };
  const r = await POST(req());
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, confirmationSent: false });
});
test("successful delivery escapes HTML and uses correct recipients and reply addresses", async () => {
  process.env.RESEND_API_KEY = "test-key";
  const sent: Record<string, unknown>[] = [];
  globalThis.fetch = async (_input, init) => {
    sent.push(JSON.parse(String(init?.body)));
    return new Response("{}");
  };
  const r = await POST(
    req({
      ...payload,
      name: "<b>Client</b>",
      details: "<script>alert(1)</script>",
    }),
  );
  assert.deepEqual(await r.json(), { ok: true, confirmationSent: true });
  assert.deepEqual(sent[0].to, ["askme@tokani.com.fj"]);
  assert.equal(sent[0].reply_to, "client@example.com");
  assert.deepEqual(sent[1].to, ["client@example.com"]);
  assert.equal(sent[1].reply_to, "askme@tokani.com.fj");
  assert.ok(String(sent[0].html).includes("&lt;script&gt;"));
  assert.ok(!String(sent[0].html).includes("<script>"));
  assert.match(String(sent[1].html), /Vinaka, &lt;b&gt;Client&lt;\/b&gt;\./);
});

test("Simulator enquiries require a company and use their own request options", async () => {
  process.env.RESEND_API_KEY = "test-key";
  globalThis.fetch = async () => assert.fail("Invalid enquiries must never send email");
  for (const body of [
    { ...simulatorPayload, business: "  " },
    { ...simulatorPayload, service: "TravelOps" },
    { ...simulatorPayload, enquiryType: undefined },
    { ...simulatorPayload, enquiryType: "unknown" },
  ])
    assert.equal((await POST(req(body))).status, 400);
});

test("Simulator enquiries record applicant details and send a specific acknowledgement", async () => {
  process.env.RESEND_API_KEY = "test-key";
  const sent: Record<string, unknown>[] = [];
  globalThis.fetch = async (_input, init) => {
    sent.push(JSON.parse(String(init?.body)));
    return new Response("{}");
  };
  const response = await POST(req(simulatorPayload));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true, confirmationSent: true });
  assert.deepEqual(sent[0].to, ["askme@tokani.com.fj"]);
  assert.equal(sent[0].reply_to, simulatorPayload.email);
  assert.match(String(sent[0].subject), /^New Logistics Simulator enquiry — Example Couriers/);
  for (const value of [simulatorPayload.name, simulatorPayload.business, simulatorPayload.email, simulatorPayload.service, simulatorPayload.details])
    assert.ok(String(sent[0].text).includes(value));
  assert.deepEqual(sent[1].to, [simulatorPayload.email]);
  assert.match(String(sent[1].subject), /Logistics Simulator enquiry/);
  assert.match(String(sent[1].text), /Logistics & Fulfilment — Simulator access for my team/);
  assert.match(String(sent[1].html), /src="https:\/\/www\.tokani\.com\.fj\/brand\/tokani-email-logo\.png"[^>]*alt="Tokani Technologies"/);
  assert.match(String(sent[1].html), /href="mailto:askme@tokani\.com\.fj"/);
  assert.match(String(sent[1].html), /href="tel:\+6799021622"/);
  for (const format of ["html", "text"]) {
    assert.match(String(sent[1][format]), /Tokani Enquiries Team/);
    assert.match(String(sent[1][format]), /Tokani Technologies Pte Ltd/);
    assert.match(String(sent[1][format]), /Your friend in technology\./);
    assert.match(String(sent[1][format]), /https:\/\/www\.tokani\.com\.fj/);
  }
});

const submissionId = "8ad2c345-c16b-4c55-a870-a8d4e3310de1";

function configureCrm() {
  process.env.RESEND_API_KEY = "test-key";
  process.env.ZOHO_CRM_ENQUIRIES_ENABLED = "true";
  process.env.ZOHO_ACCOUNTS_DOMAIN = "accounts.zoho.com";
  process.env.ZOHO_CLIENT_ID = crypto.randomUUID();
  process.env.ZOHO_CLIENT_SECRET = "test-secret";
  process.env.ZOHO_REFRESH_TOKEN = "test-refresh";
}

function accessToken() {
  return Response.json({
    access_token: "test-access", api_domain: "https://www.zohoapis.com", expires_in: 3600,
  });
}

const crmSuccess = () => Response.json({ data: [{ code: "SUCCESS", details: { id: "123" } }] });

test("CRM assigns form types and one reference per submission without updating an existing lead", async () => {
  configureCrm();
  const leads = new Map<string, Record<string, string>>();
  const emailKeys: string[] = [];
  let tokenRequests = 0;
  globalThis.fetch = async (url, init) => {
    if (url === "https://accounts.zoho.com/oauth/v2/token") {
      tokenRequests++;
      assert.equal(new URLSearchParams(String(init?.body)).get("refresh_token"), "test-refresh");
      return accessToken();
    }
    if (url === "https://www.zohoapis.com/crm/v8/Leads") {
      assert.equal(new Headers(init?.headers).get("authorization"), "Zoho-oauthtoken test-access");
      const body = JSON.parse(String(init?.body));
      assert.deepEqual(body.trigger, []);
      const [lead] = body.data;
      const reference = lead.Website_Enquiry_Reference;
      assert.match(reference, /^[0-9a-f]{64}$/);
      if (leads.has(reference)) {
        return Response.json({ data: [{ code: "DUPLICATE_DATA", details: {
          api_name: "Website_Enquiry_Reference", id: "123",
        } }] }, { status: 400 });
      }
      leads.set(reference, lead);
      return crmSuccess();
    }
    emailKeys.push(new Headers(init?.headers).get("idempotency-key") || "");
    return new Response("{}");
  };
  for (const enquiry of [
    { ...payload, submissionId },
    { ...payload, submissionId },
    { ...simulatorPayload, submissionId: crypto.randomUUID() },
  ]) {
    assert.deepEqual(await (await POST(req(enquiry))).json(), { ok: true, confirmationSent: true });
  }
  assert.equal(tokenRequests, 1);
  assert.equal(leads.size, 2);
  const [general, simulator] = leads.values();
  assert.equal(general.Email, simulator.Email);
  assert.equal(general.First_Name, "Test");
  assert.equal(general.Last_Name, "Client");
  assert.equal(general.Company, "Individual enquiry");
  assert.equal(general.Website_Enquiry_Type, "General");
  assert.equal(general.Lead_Status, "Not Contacted");
  assert.equal(simulator.Company, "Example Couriers");
  assert.equal(simulator.Website_Enquiry_Type, "Logistics & Fulfilment");
  assert.match(simulator.Description, /Request type: Simulator access for my team/);
  assert.deepEqual(emailKeys.slice(0, 2), emailKeys.slice(2, 4));
  assert.notDeepEqual(emailKeys.slice(0, 2), emailKeys.slice(4));
});

test("CRM outage flags the internal email and still acknowledges the enquiry", async () => {
  configureCrm();
  const emails: Record<string, unknown>[] = [];
  globalThis.fetch = async (url, init) => {
    if (String(url).includes("zoho.com")) throw new Error("Zoho unavailable");
    emails.push(JSON.parse(String(init?.body)));
    return new Response("{}");
  };
  const response = await POST(req({ ...payload, submissionId }));
  assert.deepEqual(await response.json(), { ok: true, confirmationSent: true });
  assert.match(String(emails[0].subject), /CRM follow-up needed/);
  assert.match(String(emails[0].text), /Enquiry reference: [0-9a-f]{64}/);
  assert.doesNotMatch(String(emails[1].subject), /CRM/);
});

test("CRM acceptance preserves the enquiry if the inbox notification fails", async () => {
  configureCrm();
  let sent = 0;
  globalThis.fetch = async (url) => {
    if (String(url).includes("zoho.com")) return accessToken();
    if (String(url).includes("zohoapis.com")) return crmSuccess();
    return new Response("{}", { status: ++sent === 1 ? 500 : 200 });
  };
  const response = await POST(req({ ...payload, submissionId }));
  assert.deepEqual(await response.json(), { ok: true, confirmationSent: true });
  assert.equal(sent, 2);
});

test("an email duplicate cannot be treated as capture when both providers fail", async () => {
  configureCrm();
  let sent = 0;
  globalThis.fetch = async (url) => {
    if (String(url).includes("zoho.com")) return accessToken();
    if (String(url).includes("zohoapis.com")) {
      return Response.json({ data: [{ code: "DUPLICATE_DATA", details: { api_name: "Email" } }] },
        { status: 400 });
    }
    sent++;
    return new Response("{}", { status: 500 });
  };
  const response = await POST(req({ ...payload, submissionId }));
  assert.equal(response.status, 502);
  assert.equal(sent, 1);
});
