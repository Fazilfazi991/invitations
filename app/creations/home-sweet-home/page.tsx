import type { Metadata } from "next";
import Experience from "./experience";
import "./invitation.css";

const title = "Home Sweet Home | Occazn Studio";
const description = "Open a sage green front door and come inside a fictional housewarming invitation.";
const canonical = "https://occazn.com/creations/home-sweet-home";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  robots: { index: false, follow: true },
  openGraph: {
    type: "website",
    title,
    description,
    url: canonical,
    images: [{ url: "https://occazn.com/studio/collection/home-sweet-home/cover.webp", alt: "Home Sweet Home invitation artwork" }],
  },
};

export default function InvitationPage() {
  return <Experience />;
}
