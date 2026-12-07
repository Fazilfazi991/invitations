import type { Metadata } from "next";
import Experience from "./experience";
import "./invitation.css";

const title = "Once Upon a Time | Occazn Studio";
const description = "Turn the pages of an illustrated forest storybook and discover a fictional wedding under the stars.";
const canonical = "https://occazn.com/creations/once-upon-a-time";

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
    images: [{ url: "https://occazn.com/studio/collection/once-upon-a-time/cover.webp", alt: "Once Upon a Time invitation artwork" }],
  },
};

export default function InvitationPage() {
  return <Experience />;
}
