import type { Metadata } from "next";
import Experience from "./experience";
import "./invitation.css";

const title = "Destination Forever | Occazn Studio";
const description = "Open an illustrated passport and follow the route to a fictional Amalfi Coast wedding.";
const canonical = "https://occazn.com/creations/destination-forever";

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
    images: [{ url: "https://occazn.com/studio/collection/destination-forever/cover.webp", alt: "Destination Forever invitation artwork" }],
  },
};

export default function InvitationPage() {
  return <Experience />;
}
