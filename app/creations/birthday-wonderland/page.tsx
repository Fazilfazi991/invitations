import type { Metadata } from "next";
import { BirthdayWonderland } from "./experience";
import "./invitation.css";

const url = "https://occazn.com/creations/birthday-wonderland";
const title = "Birthday Wonderland | Occazn";
const description = "Open a surprise box, pop balloons and make a birthday wish at Leo’s fictional birthday funfair.";
const artwork = "https://occazn.com/studio/collection/birthday-wonderland/cover.webp";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", title, description, url, images: [{ url: artwork, width: 960, height: 1440, alt: "A painted birthday funfair with festive animals, balloons and a cake" }] },
  twitter: { card: "summary_large_image", title, description, images: [artwork] },
};

export default function InvitationPage() {
  return <BirthdayWonderland />;
}
