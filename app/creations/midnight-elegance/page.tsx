import type { Metadata } from "next";
import Experience from "./experience";
import "./invitation.css";

const title = "Midnight Elegance | Occazn Studio";
const description = "A fictional black-tie engagement told through black silk, gold foil and a candlelit evening programme.";
const canonical = "https://occazn.com/creations/midnight-elegance";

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
    images: [{ url: "https://occazn.com/studio/collection/midnight-elegance/cover.webp", alt: "Midnight Elegance invitation artwork" }],
  },
};

export default function InvitationPage() {
  return <Experience />;
}
