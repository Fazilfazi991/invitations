import type { Metadata } from "next";
import { BirthdayExperience } from "./experience";

const title = "Kiara Is Turning Five · The Birthday Magic";
const description = "Unwrap a birthday invitation for Kiara with floating balloons, five candles and a dash of birthday magic.";
const canonical = "https://occazn.com/demo/birthday-magic";

export const metadata: Metadata = {
  title: `${title} | Occazn`,
  description,
  alternates: { canonical },
  openGraph: {
    title,
    description,
    url: canonical,
    images: [{ url: "https://occazn.com/invitations/birthday-magic/hero.webp", alt: "An illustrated pink and ivory birthday celebration for Kiara" }],
  },
};

export default function BirthdayMagicPage() {
  return <BirthdayExperience />;
}
