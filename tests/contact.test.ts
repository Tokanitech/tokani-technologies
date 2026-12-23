import { test, afterEach } from "node:test";
import assert from "node:assert/strict";
import { POST } from "../app/api/contact/route.ts";
import { enquiryCategories } from "../app/lib/enquiry-options.ts";
const originalFetch = globalThis.fetch;
const originalKey = process.env.RESEND_API_KEY;
afterEach(() => {
  globalThis.fetch = originalFetch;
  if (originalKey === undefined) delete process.env.RESEND_API_KEY;
  else process.env.RESEND_API_KEY = originalKey;
});
const payload = {
  name: "Test Client",
  business: "",
  email: "client@example.com",
  phone: "+679 9000000",
  category: "Other Requirements",
  service: "Something else",
  contact: "Email",
  details: "Test enquiry only",
  consent: true,
  website: "",
};
const simulatorPayload = {
  ...payload,
  enquiryType: "simulator",
  category: undefined,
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
  ])
    assert.equal((await POST(req(body))).status, 400);
  assert.equal(calls, 0);
});
test("rejects an oversized chunked body and malformed JSON", async () => {
  const big = new Request("https://www.tokani.com.fj/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json", origin: "https://www.tokani.com.fj" },
    body: " ".repeat(25000),
  });
  assert.equal((await POST(big)).status, 400);
  const broken = new Request("https://www.tokani.com.fj/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json", origin: "https://www.tokani.com.fj" },
    body: "{",
  });
  assert.equal((await POST(broken)).status, 400);
});
test("rejects another origin", async () => {
  assert.equal((await POST(req(payload, "https://other.example"))).status, 403);
});
test("rejects a request with no origin, as scripts send", async () => {
  const noOrigin = new Request("https://www.tokani.com.fj/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
  });
  assert.equal((await POST(noOrigin)).status, 403);
});
test("web links in name or business never send", async () => {
  process.env.RESEND_API_KEY = "test-key";
  let calls = 0;
  globalThis.fetch = async () => {
    calls++;
    return new Response("{}");
  };
  for (const body of [
    { ...payload, name: "Win prizes https://spam.example" },
    { ...payload, name: "Visit www.spam.example" },
    { ...payload, business: "Claim at //spam.example".replace("//", "://") },
  ])
    assert.equal((await POST(req(body))).status, 400);
  assert.equal(calls, 0);
});
test("repeated enquiries from one address are limited before sending", async () => {
  process.env.RESEND_API_KEY = "test-key";
  let calls = 0;
  globalThis.fetch = async () => {
    calls++;
    return new Response("{}");
  };
  const from = (ip: string) => {
    const r = req();
    r.headers.set("x-forwarded-for", `${ip}, 10.0.0.1`);
    return r;
  };
  for (let i = 0; i < 5; i++)
    assert.equal((await POST(from("203.0.113.7"))).status, 200);
  const limited = await POST(from("203.0.113.7"));
  assert.equal(limited.status, 429);
  assert.ok(limited.headers.get("retry-after"));
  assert.equal(calls, 10);
  assert.equal((await POST(from("203.0.113.8"))).status, 200);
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
    assert.match(String(sent[1][format]), /Tokani Technologies Pte Limited/);
    assert.match(String(sent[1][format]), /Your friend in technology\./);
    assert.match(String(sent[1][format]), /https:\/\/www\.tokani\.com\.fj/);
  }
});


test("all supported category and option pairs preserve both selections in the emails", async () => {
  process.env.RESEND_API_KEY = "test-key";
  const choices = [
    ["Website Development", "Yavu — Website foundation"],
    ["Website Development", "Tubu — Website and CRM"],
    ["Website Development", "Qaqa — Custom system"],
    ["Website Development", "Not sure — help me choose"],
    ["Software Services", "MaiRez — Reservations & CRM"],
    ["Software Services", "MaiFinance — Quotes, invoices & receipts"],
    ["Software Services", "MaiRun — Passenger transport"],
    ["Software Services", "MaiDelivery — Delivery & fulfilment"],
    ["Software Services", "MaiFleet — Fleet management"],
    ["Software Services", "Multiple services"],
    ["Software Services", "Custom software"],
    ["Software Services", "Not sure — help me choose"],
    ["Integrations and Automation", "Connect systems we already use"],
    ["Integrations and Automation", "Automate a repeated task"],
    ["Integrations and Automation", "Guided enquiry systems"],
    ["Integrations and Automation", "Not sure — help me choose"],
    ["Business Technology Consultation", "Review how our business works today"],
    ["Business Technology Consultation", "Plan a technology project"],
    ["Business Technology Consultation", "Not sure — help me choose"],
    ["Other Requirements", "Existing project or support enquiry"],
    ["Other Requirements", "Something else"],
  ];
  assert.deepEqual(choices, enquiryCategories.flatMap(({ label, options }) => options.map(option => [label, option])));
  const sent: Record<string, unknown>[] = [];
  globalThis.fetch = async (_input, init) => {
    sent.push(JSON.parse(String(init?.body)));
    return new Response("{}");
  };
  for (const [category, service] of choices) {
    const before = sent.length;
    assert.equal((await POST(req({ ...payload, category, service }))).status, 200, service);
    assert.equal(sent.length, before + 2);
    for (const value of [category, service]) {
      assert.ok(String(sent[before].subject).includes(value));
      assert.ok(String(sent[before].text).includes(value));
      assert.ok(String(sent[before + 1].text).includes(value));
    }
    assert.match(String(sent[before].html), /<strong>Category:<\/strong>/);
  }
});

test("missing, unknown, cross-category and cross-form choices are rejected before email delivery", async () => {
  process.env.RESEND_API_KEY = "test-key";
  globalThis.fetch = async () => assert.fail("Invalid enquiries must never send email");
  for (const body of [
    { ...payload, category: undefined },
    { ...payload, category: "unknown" },
    { ...payload, category: "Web Development", service: "Yavu — Website foundation" },
    { ...payload, category: "Business Technology Consultation", service: "Custom software" },
    { ...payload, category: "x".repeat(81) },
    { ...payload, category: "Website Development", service: "MaiRun — Passenger transport" },
    { ...payload, category: "Software Services", service: "Yavu — Website foundation" },
    { ...payload, category: "Software Services", service: "" },
    { ...payload, category: "Software Services", service: "TravelOps" },
    { ...simulatorPayload, category: "Other Requirements" },
    { ...payload, service: "Guided walkthrough" },
    { ...simulatorPayload, service: "MaiDelivery — Delivery & fulfilment" },
  ]) assert.equal((await POST(req(body))).status, 400);
});

test("enquiries without a clear agreement are refused before email delivery, on both forms", async () => {
  process.env.RESEND_API_KEY = "test-key";
  globalThis.fetch = async () => assert.fail("Enquiries without consent must never send email");
  for (const base of [payload, simulatorPayload])
    for (const consent of [undefined, false, null, "yes", "true", 1]) {
      const response = await POST(req({ ...base, consent }));
      assert.equal(response.status, 400);
      assert.match((await response.json()).error, /confirm that we may use your details/);
    }
});

test("a form opened before an update is refused with a code the page can explain", async () => {
  process.env.RESEND_API_KEY = "test-key";
  globalThis.fetch = async () => assert.fail("An outdated form must never send email");
  for (const body of [
    { ...payload, consent: undefined },
    { ...payload, category: "Web Development", service: "Yavu — Website foundation" },
    { ...payload, category: "Software Services", service: "TravelOps" },
    { ...simulatorPayload, service: "Old request type" },
  ]) {
    const response = await POST(req(body));
    assert.equal(response.status, 400);
    assert.equal((await response.json()).code, "form_outdated");
  }
  // A visitor who has not agreed, or left a field empty, is on the current form.
  for (const body of [{ ...payload, consent: false }, { ...payload, service: "" }, { ...payload, name: "" }])
    assert.equal((await (await POST(req(body))).json()).code, undefined);
});

test("type of business is optional, checked on the server and included for the team", async () => {
  process.env.RESEND_API_KEY = "test-key";
  const sent: Record<string, unknown>[] = [];
  globalThis.fetch = async (_input, init) => {
    sent.push(JSON.parse(String(init?.body)));
    return new Response("{}");
  };
  assert.equal((await POST(req({ ...payload, businessType: "Tourism and travel" }))).status, 200);
  for (const format of ["text", "html"]) assert.match(String(sent[0][format]), /Type of business:(?:<\/strong>)? Tourism and travel/);
  assert.equal((await POST(req())).status, 200);
  assert.doesNotMatch(String(sent[2].text), /Type of business/);
  const before = sent.length;
  for (const body of [
    { ...payload, businessType: "<script>" },
    { ...payload, businessType: "x".repeat(81) },
    { ...payload, businessType: ["Retail"] },
    { ...simulatorPayload, businessType: "Retail" },
  ]) assert.equal((await POST(req(body))).status, 400);
  assert.equal(sent.length, before);
});

test("only software enquiries are acknowledged as an expression of interest, not an order", async () => {
  process.env.RESEND_API_KEY = "test-key";
  const sent: Record<string, unknown>[] = [];
  globalThis.fetch = async (_input, init) => {
    sent.push(JSON.parse(String(init?.body)));
    return new Response("{}");
  };
  assert.equal((await POST(req({ ...payload, category: "Software Services", service: "Multiple services" }))).status, 200);
  for (const format of ["text", "html"]) assert.match(String(sent[1][format]), /expression of interest, not an order/);
  assert.equal((await POST(req({ ...payload, category: "Website Development", service: "Tubu — Website and CRM" }))).status, 200);
  assert.doesNotMatch(String(sent[3].text), /expression of interest/);
});
