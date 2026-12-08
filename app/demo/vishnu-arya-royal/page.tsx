import type { Metadata } from "next";
import { RoyalKeralaInvitation } from "./royal-invitation";
import "./royal.css";
import "./royal-scenes.css";

const url = "https://occazn.com/demo/vishnu-arya-royal";
const image = "https://occazn.com/invitations/vishnu-arya/royal/hero.webp";

export const metadata: Metadata = {
  title: "Vishnu & Arya | Royal Kerala Wedding",
  description: "Step through emerald doors into Vishnu and Arya’s Royal Kerala wedding invitation, a fictional Occazn demo.",
  alternates: { canonical: url },
  openGraph: {
    title: "Vishnu & Arya | Royal Kerala Wedding",
    description: "A wedding invitation inspired by the lamps, flowers and courtyards of Kerala.",
    type: "website",
    url,
    images: [{ url: image, alt: "A Kerala wedding mandapam with flowers and brass lamps" }],
  },
  twitter: { card: "summary_large_image", images: [image] },
};

export default function RoyalKeralaPage() {
  return <RoyalKeralaInvitation />;
}
