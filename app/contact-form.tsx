"use client";

import { TokaniIcon } from "./components/tokani-icon";
import { ChatCircleTextIcon } from "@phosphor-icons/react/dist/ssr/ChatCircleText";
import { ListChecksIcon } from "@phosphor-icons/react/dist/ssr/ListChecks";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { FormEvent, useRef, useState } from "react";
import Link from "next/link";
import { recordEnquiry } from "./components/measurement";
import { simulatorEnquiryPath, simulatorRequestTypes } from "./lib/simulator-enquiry";
import { businessProducts, getMaiProduct } from "./lib/product-catalogue";
import { businessTypes, enquiryCategories, getEnquiryOptions, softwareEnquiryNote } from "./lib/enquiry-options";

const recipient = "askme@tokani.com.fj";

export default function ContactForm({ simulator = false }: { simulator?: boolean }) {
  const submitting = useRef(false);
  const writtenField = useRef<HTMLTextAreaElement>(null);
  const [preferredContact, setPreferredContact] = useState("Email");
  const [category, setCategory] = useState("");
  const [serviceChoice, setServiceChoice] = useState("");
  const options = getEnquiryOptions(category);
  const chosenProduct = category === "Software Services"
    ? businessProducts.find(product => product.enquiryLabel === serviceChoice)
    : undefined;
  const chosen = chosenProduct && getMaiProduct(chosenProduct.id);
  const [status, setStatus] = useState<
    "idle" | "sending" | "sent" | "sent_no_confirmation" | "fallback" | "outdated" | "error"
  >("idle");
  const [problem, setProblem] = useState("");
  // What the visitor wrote, held in this page only so that they can copy it.
  const [written, setWritten] = useState("");
  const [copied, setCopied] = useState(false);

  async function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    submitting.current = true;
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const name = String(form.get("name") || "").trim();
    const business = String(form.get("business") || "").trim();
    const email = String(form.get("email") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const selectedCategory = String(form.get("category") || "").trim();
    const service = String(form.get("service") || "").trim();
    const businessType = String(form.get("businessType") || "").trim();
    const contact = String(form.get("contact") || "").trim();
    const details = String(form.get("details") || "").trim();
    const subject = simulator
      ? `Logistics Simulator enquiry — ${business} — ${service}`
      : `New Tokani enquiry — ${business || name} — ${selectedCategory} — ${service}`;
    const body = [
      "Bula Tokani,",
      "",
      simulator ? "I have an enquiry about Logistics & Fulfilment." : "I would like to discuss a project.",
      "",
      `Name: ${name}`,
      `Business: ${business || "Not provided"}`,
      ...(businessType ? [`Type of business: ${businessType}`] : []),
      `Email: ${email}`,
      `Phone / WhatsApp: ${phone || "Not provided"}`,
      ...(!simulator ? [`Category: ${selectedCategory}`] : []),
      `Service: ${service}`,
      `Preferred contact: ${contact}`,
      "",
      simulator ? "Enquiry details:" : "Project details:",
      details,
    ].join("\n");

    setStatus("sending");
    setProblem("");
    setWritten("");
    setCopied(false);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enquiryType: simulator ? "simulator" : undefined,
          name,
          business,
          email,
          phone,
          businessType: businessType || undefined,
          category: simulator ? undefined : selectedCategory,
          service,
          contact,
          details,
          consent: form.get("consent") === "yes",
          website: form.get("website"),
        }),
      });
      if (response.ok) {
        const result = await response.json().catch(() => ({}));
        setStatus(
          result?.confirmationSent === false ? "sent_no_confirmation" : "sent",
        );
        try {
          recordEnquiry(result?.confirmationSent !== false);
        } catch {
          /* Measurement must never affect delivery. */
        }
        formElement.reset();
        setCategory("");
        setServiceChoice("");
        setPreferredContact("Email");
        return;
      }
      const result = await response.json().catch(() => ({}));
      if (response.status === 503 && result?.fallback === true) {
        setStatus("fallback");
        window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        return;
      }
      if (response.status === 400 && result?.code === "form_outdated") {
        setWritten(body);
        setStatus("outdated");
        return;
      }
      // Say what to correct when the server can tell us. Other failures keep the general message.
      if ([400, 429].includes(response.status) && typeof result?.error === "string") setProblem(result.error);
      setStatus("error");
    } catch {
      setStatus("error");
    } finally {
      submitting.current = false;
    }
  }

  return (
    <form
      className="contact-form"
      method="post"
      onSubmit={submitEnquiry}
      aria-busy={status === "sending"}
    >
      <label className="form-honeypot" aria-hidden="true">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <p className="form-guidance">All fields are required unless marked optional.</p>
      {!simulator && (
        <div className="enquiry-choice">
          <label>
            <span className="form-label"><TokaniIcon icon={ChatCircleTextIcon} tone="blue" size={18} />What can we help with?</span>
            <select name="category" required value={category} onChange={(event) => {
              setCategory(event.target.value);
              setServiceChoice("");
            }}>
              <option value="" disabled>Select an enquiry category</option>
              {enquiryCategories.map(item => <option key={item.label}>{item.label}</option>)}
            </select>
          </label>
          {options.length > 0 && (
            <label>
              <span className="form-label"><TokaniIcon icon={ListChecksIcon} tone="blue" size={18} />Which option interests you?</span>
              <select name="service" required value={serviceChoice} onChange={event => setServiceChoice(event.target.value)} aria-describedby={category === "Software Services" ? "product-enquiry-guidance" : undefined}>
                <option value="" disabled>Select an option</option>
                {options.map(option => <option key={option}>{option}</option>)}
              </select>
              {category === "Software Services" && (
                <span id="product-enquiry-guidance" className="form-field-note" aria-live="polite">
                  {chosen && <><strong>{chosen.name}: {chosen.label}.</strong> {chosen.meaning} </>}
                  {softwareEnquiryNote}
                </span>
              )}
            </label>
          )}
        </div>
      )}
      <div className="form-row">
        <label>
          <span className="form-label">Your name</span>
          <input name="name" maxLength={120} autoComplete="name" required />
        </label>
        <label>
          <span className="form-label">{simulator ? "Company or organisation name" : "Business name (optional)"}</span>
          <input name="business" maxLength={160} autoComplete="organization" required={simulator} />
        </label>
      </div>
      <div className="form-row">
        <label>
          <span className="form-label">Email address</span>
          <input
            name="email"
            maxLength={254}
            type="email"
            autoComplete="email"
            required
          />
        </label>
        <label>
          <span className="form-label">Phone or WhatsApp{preferredContact === "Email" ? " (optional)" : ""}</span>
          <input
            name="phone"
            maxLength={80}
            type="tel"
            autoComplete="tel"
            required={preferredContact !== "Email"}
            aria-describedby="phone-guidance"
          />
          <span className="form-field-note" id="phone-guidance">
            Needed only if you prefer a phone call or WhatsApp reply.
          </span>
        </label>
      </div>
      <div className="form-row">
        {simulator && (
          <label>
            <span className="form-label">What are you enquiring about?</span>
            <select name="service" required defaultValue="">
              <option value="" disabled>Select an enquiry type</option>
              {simulatorRequestTypes.map(type => <option key={type}>{type}</option>)}
            </select>
          </label>
        )}
        {!simulator && (
          <label>
            <span className="form-label">Type of business (optional)</span>
            <select name="businessType" defaultValue="">
              <option value="">Prefer not to say</option>
              {businessTypes.map(type => <option key={type}>{type}</option>)}
            </select>
          </label>
        )}
        <label>
          <span className="form-label">Preferred contact</span>
          <select name="contact" required value={preferredContact} onChange={(event) => setPreferredContact(event.target.value)}>
            <option>Email</option>
            <option>Phone call</option>
            <option>WhatsApp</option>
          </select>
        </label>
      </div>
      <label>
        {simulator ? "Tell us how you handle deliveries or what you’d like to try" : "Tell us what you need"}
        <textarea
          name="details"
          maxLength={4000}
          rows={5}
          placeholder={simulator ? "For example, where you deliver or what you want to test with your team." : "What would you like to make easier?"}
          required
        />
      </label>
      <label className="form-consent">
        <input name="consent" type="checkbox" value="yes" required />
        <span>I agree that Tokani may use these details to respond to my enquiry.</span>
      </label>
      <div className="form-submit">
        <button
          className="button button-light"
          type="submit"
          disabled={status === "sending"}
        >
          {status === "sending" ? "Sending…" : simulator ? "Send Simulator enquiry" : "Send my enquiry"}{" "}
          <TokaniIcon icon={ArrowRightIcon} size={18} />
        </button>
        <p>We normally respond within one business day.</p>
      </div>
      <p className="form-privacy">
        We do not add you to a marketing list.{" "}
        <Link href="/privacy">How we handle your information</Link>.
      </p>
      <div aria-live="polite">
        {status === "sent" && (
          <p className="form-status success" role="status">
            <strong>Vinaka—your enquiry has been sent.</strong> We&apos;ve also
            emailed you a confirmation. We&apos;ll respond within one business
            day.
          </p>
        )}
        {status === "sent_no_confirmation" && (
          <p className="form-status success" role="status">
            <strong>Vinaka—your enquiry has been sent.</strong> We couldn&apos;t
            send the confirmation email, but your enquiry reached us and
            we&apos;ll respond within one business day.
          </p>
        )}
        {status === "fallback" && (
          <p className="form-status" role="status">
            Your email app has been opened with the enquiry ready. Please press
            send.
          </p>
        )}
        {status === "outdated" && (
          <div className="form-status error" role="alert">
            <strong>We have updated this form since you opened it.</strong>
            <p>Your enquiry has not been sent. What you wrote is still here, so please keep this page open.</p>
            <ol>
              <li>Copy your details.</li>
              <li>Open the updated form and paste them into the message box.</li>
              <li>Choose the option you need, confirm that we may reply, and send.</li>
            </ol>
            <p className="form-status-actions">
              <button type="button" onClick={async () => {
                try {
                  await navigator.clipboard.writeText(written);
                  setCopied(true);
                } catch {
                  setCopied(false);
                  writtenField.current?.select();
                }
              }}>{copied ? "Details copied" : "Copy my details"}</button>
              <a href={simulator ? simulatorEnquiryPath : "/contact"} target="_blank" rel="noopener">Open the updated form<span className="sr-only"> (opens in a new tab)</span></a>
            </p>
            <label>
              Your details, if you prefer to copy them yourself
              <textarea ref={writtenField} readOnly rows={4} value={written} />
            </label>
          </div>
        )}
        {status === "error" && (
          <p className="form-status error" role="alert">
            We couldn&apos;t send that enquiry. {problem || "Please check your connection and try again in a moment."}{" "}
            What you wrote is still in the form. You can also email{" "}
            <a href={`mailto:${recipient}`}>{recipient}</a> or call us on{" "}
            <a href="tel:+6799021622">+679 902 1622</a>.
          </p>
        )}
      </div>
    </form>
  );
}
