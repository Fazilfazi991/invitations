import type { Metadata } from "next";
import { HeavensBlessing } from "./experience";
import "./invitation.css";

const url = "https://occazn.com/creations/heavens-little-blessing";
const title = "Heaven’s Little Blessing | Occazn";
const description = "Step into an illuminated arch and discover Clara’s fictional baptism invitation.";
const artwork = "https://occazn.com/studio/collection/heavens-little-blessing/cover.webp";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", title, description, url, images: [{ url: artwork, width: 960, height: 1440, alt: "White doves flying through an open ivory arch at dawn" }] },
  twitter: { card: "summary_large_image", title, description, images: [artwork] },
};

export default function InvitationPage() {
  return <HeavensBlessing />;
}
