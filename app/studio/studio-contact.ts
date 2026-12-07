const publicWhatsApp = process.env.NEXT_PUBLIC_OCCAZN_STUDIO_WHATSAPP?.trim() || "918086191325";

// Only a verified business number configured for the public studio should be used here.
const whatsapp = /^\+?[1-9][0-9 ()-]{6,24}$/.test(publicWhatsApp)
  ? publicWhatsApp.replace(/\D/g, "")
  : "";

export const studioContact = {
  email: "fazil4fazi@gmail.com",
  whatsapp: /^[1-9]\d{7,14}$/.test(whatsapp) ? whatsapp : "",
};
