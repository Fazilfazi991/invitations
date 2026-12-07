import type { Metadata } from "next";
import { LittleMiracle } from "./experience";
import "./invitation.css";

const url = "https://occazn.com/creations/little-miracle";
const title = "Little Miracle | Occazn";
const description = "Wake the stars and reveal a little name in this fictional naming celebration.";
const artwork = "https://occazn.com/studio/collection/little-miracle/cover.webp";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", title, description, url, images: [{ url: artwork, width: 960, height: 1440, alt: "An illustrated teddy bear on a crescent moon surrounded by lilac clouds" }] },
  twitter: { card: "summary_large_image", title, description, images: [artwork] },
};

export default function InvitationPage() {
  return <LittleMiracle />;
}
