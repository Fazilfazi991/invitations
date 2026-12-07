"use client";

import { ArrowUpRight, ChevronDown, Copy, Mail, MessageCircle } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { studioContact } from "./studio-contact";
import "./enquiry.css";

const occasions = ["Wedding", "Engagement", "Birthday", "Baptism", "Naming ceremony", "Baby shower", "Housewarming", "Custom celebration"];
const styles = ["Royal and ornate", "Soft floral", "Cinematic", "Minimal and understated", "Traditional", "Modern romantic", "Help me choose"];

const questions = [
  {
    question: "Can you design an invitation around my occasion?",
    answer: "Yes. Tell us about your celebration, the colours and styles you love, and any elements that matter to you. We design your invitation around those details.",
  },
  {
    question: "How long does it take?",
    answer: "Timing depends on your event date and the scope of the design. Share your date when you enquire so we can discuss a timeline before work begins.",
  },
  {
    question: "Can I request changes before it goes live?",
    answer: "Yes. You’ll review the invitation before it is published. We’ll discuss the scope for revisions with you before work begins.",
  },
  {
    question: "How do I share my invitation?",
    answer: "You’ll receive a link to share through WhatsApp, email, or any messaging app. Guests can open the published invitation in their browser.",
  },
  {
    question: "Can my invitation include music?",
    answer: "Yes. Tell us what kind of music you have in mind. Depending on the guest’s browser, they may need to tap to start the music.",
  },
  {
    question: "Can guests RSVP from the invitation?",
    answer: "Yes. Let us know if you’d like an RSVP form and what information you need from guests.",
  },
  {
    question: "How long is my invitation available?",
    answer: "Please tell us when you’d like to start sharing your invitation and how long you need it available. We’ll discuss the dates with you before work begins.",
  },
];

function makeEnquiry(form: HTMLFormElement) {
  const fields = new FormData(form);
  const value = (key: string) => String(fields.get(key) ?? "").trim();
  const name = value("name");
  const occasion = value("occasion");
  const eventDate = value("eventDate");
  const date = eventDate ? new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(eventDate)) : "";
  const style = value("style");
  const phone = value("whatsapp");
  const details = value("details");

  return {
    subject: "Custom invitation enquiry" + (occasion ? " — " + occasion : ""),
    message: [
      "Hello Occazn,",
      "",
      "I’d like to enquire about a custom invitation.",
      "",
      "Name: " + name,
      "Occasion: " + occasion,
      ...(date ? ["Event date: " + date] : []),
      ...(style ? ["Preferred style: " + style] : []),
      ...(phone ? ["WhatsApp number: " + phone] : []),
      ...(details ? ["", "Additional requirements:", details] : []),
      "",
      "Thank you!",
    ].join("\n"),
  };
}

export function Enquiry() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState("");
  const [copyText, setCopyText] = useState("");

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { subject, message } = makeEnquiry(event.currentTarget);
    const channel = (event.nativeEvent as SubmitEvent).submitter?.getAttribute("value");

    setCopyText("");
    if (channel === "whatsapp" && studioContact.whatsapp) {
      setStatus("Your enquiry opens as a WhatsApp draft. You can review it before sending.");
      window.location.assign("https://wa.me/" + studioContact.whatsapp + "?text=" + encodeURIComponent(message));
      return;
    }

    setStatus("Your enquiry opens as an email draft. If your email app doesn’t open, use Copy enquiry.");
    window.location.assign("mailto:" + studioContact.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(message));
  }

  async function copyEnquiry() {
    if (!form.current?.reportValidity()) return;
    const { message } = makeEnquiry(form.current);
    try {
      await navigator.clipboard.writeText(message);
      setCopyText("");
      setStatus("Enquiry copied. Paste it into an email to " + studioContact.email + ".");
    } catch {
      setCopyText(message);
      setStatus("Select and copy the draft below, then email it to " + studioContact.email + ".");
    }
  }

  return (
    <section className="studio-enquiry" id="enquire" aria-labelledby="studio-enquiry-title">
      <div className="studio-enquiry-inner">
        <div className="studio-enquiry-intro">
          <h2 id="studio-enquiry-title">Tell us what <em>you’re celebrating.</em></h2>
          <p>Share a few details about your occasion and the kind of invitation you’re imagining. We’ll talk through the design with you.</p>
          <a className="studio-enquiry-email" href={"mailto:" + studioContact.email}><Mail size={16} aria-hidden="true" />{studioContact.email}</a>
        </div>
        <form className="studio-enquiry-form" ref={form} onSubmit={openDraft} action={"mailto:" + studioContact.email} method="post" encType="text/plain">
          <div className="studio-enquiry-fields">
            <label>Your name <input name="name" autoComplete="name" required pattern={".*\\S.*"} maxLength={90} placeholder="Full name" /></label>
            <label>Occasion
              <span className="studio-enquiry-select">
                <select name="occasion" defaultValue="" required>
                  <option value="" disabled>Choose an occasion</option>
                  {occasions.map((occasion) => <option key={occasion}>{occasion}</option>)}
                </select>
                <ChevronDown size={16} aria-hidden="true" />
              </span>
            </label>
            <label>Event date <span className="studio-input-hint">if known</span><input name="eventDate" type="date" min="1900-01-01" max="9999-12-31" /></label>
            <label>Preferred design style
              <span className="studio-enquiry-select">
                <select name="style" defaultValue="">
                  <option value="">Choose a style</option>
                  {styles.map((style) => <option key={style}>{style}</option>)}
                </select>
                <ChevronDown size={16} aria-hidden="true" />
              </span>
            </label>
            <label className="studio-enquiry-wide">WhatsApp number <span className="studio-input-hint">optional</span>
              <input name="whatsapp" type="tel" autoComplete="tel" maxLength={36} placeholder="Include your country code" />
            </label>
            <label className="studio-enquiry-wide">Anything else we should know? <span className="studio-input-hint">optional</span>
              <textarea name="details" rows={3} maxLength={500} placeholder="Venue, colours, music, RSVP, or details you’d love to include" />
            </label>
          </div>
          <div className="studio-enquiry-actions">
            <button className="studio-enquiry-primary" type="submit" name="channel" value="email">Open email draft <ArrowUpRight size={16} aria-hidden="true" /></button>
            {studioContact.whatsapp && (
              <button className="studio-enquiry-secondary" type="submit" name="channel" value="whatsapp"><MessageCircle size={16} aria-hidden="true" /> Enquire on WhatsApp</button>
            )}
            <button className="studio-enquiry-secondary" type="button" onClick={copyEnquiry}><Copy size={15} aria-hidden="true" /> Copy enquiry</button>
          </div>
          <p className="studio-enquiry-note">You can review your draft before you send it.</p>
          <p className="studio-enquiry-status" role="status">{status}</p>
          {copyText && (
            <label className="studio-enquiry-copy-preview">
              Copy this enquiry
              <textarea rows={7} readOnly value={copyText} onFocus={(event) => event.currentTarget.select()} />
            </label>
          )}
        </form>
      </div>
    </section>
  );
}

export function FAQs() {
  return (
    <section className="studio-faqs" id="faqs" aria-labelledby="studio-faq-title">
      <div className="studio-faq-inner">
        <div className="studio-faq-intro">
          <h2 id="studio-faq-title">A few things <em>to know.</em></h2>
          <p>Questions about designing, reviewing and sharing your invitation.</p>
        </div>
        <div className="studio-faq-list">
          {questions.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}<span className="studio-faq-indicator" aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
