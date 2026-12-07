import type { Metadata } from "next";
import { PinkDream } from "./experience";
import "./invitation.css";

const url = "https://occazn.com/creations/the-pink-dream";
const title = "The Pink Dream | Occazn";
const description = "Open a pink couture dollhouse, unwrap a birthday surprise and join Sofia’s fictional ninth birthday.";
const artwork = "https://occazn.com/studio/collection/the-pink-dream/cover.webp";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", title, description, url, images: [{ url: artwork, width: 960, height: 1440, alt: "A miniature pink couture atelier with rose lacquered rooms and a silk ribbon" }] },
  twitter: { card: "summary_large_image", title, description, images: [artwork] },
};

export default function InvitationPage() {
  return <PinkDream />;
}
