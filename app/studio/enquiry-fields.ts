export const occasions = ["Wedding", "Engagement", "Birthday", "Baptism", "Naming ceremony", "Baby shower", "Housewarming", "Custom celebration"];
export const styles = ["Royal and ornate", "Soft floral", "Cinematic", "Minimal and understated", "Traditional", "Modern romantic", "Help me choose"];

export const enquiryLimits = {
  name: 90,
  occasion: 40,
  eventDate: 10,
  style: 40,
  email: 254,
  whatsapp: 36,
  details: 500,
} as const;

export type EnquiryFields = Record<keyof typeof enquiryLimits, string>;

export function makeEnquiry({ name, occasion, eventDate, style, email, whatsapp, details }: EnquiryFields) {
  const date = eventDate ? new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(eventDate)) : "";
  return {
    subject: "Custom invitation enquiry — " + occasion,
    message: [
      "Hello Occazn,",
      "",
      "I’d like to enquire about a custom invitation.",
      "",
      "Name: " + name,
      "Occasion: " + occasion,
      ...(date ? ["Event date: " + date] : []),
      ...(style ? ["Preferred style: " + style] : []),
      ...(email ? ["Email: " + email] : []),
      ...(whatsapp ? ["WhatsApp number: " + whatsapp] : []),
      ...(details ? ["", "Additional requirements:", details] : []),
      "",
      "Thank you!",
    ].join("\n"),
  };
}

export function readEnquiry(form: HTMLFormElement): EnquiryFields {
  const fields = new FormData(form);
  const value = (name: keyof EnquiryFields) => String(fields.get(name) ?? "").trim();
  return {
    name: value("name"),
    occasion: value("occasion"),
    eventDate: value("eventDate"),
    style: value("style"),
    email: value("email"),
    whatsapp: value("whatsapp"),
    details: value("details"),
  };
}

export function isValidEnquiryPhone(phone: string) {
  return /^\+?[0-9(). -]+$/.test(phone) && /^\d{7,15}$/.test(phone.replace(/\D/g, ""));
}
