import type { Metadata } from "next";
import { SacredPromise } from "./sacred-promise";

const url = "https://occazn.com/demo/christian-sacred-promise";

export const metadata: Metadata = {
  title: "Joel & Anna | The Sacred Promise",
  description: "Open the church doors to Joel and Anna’s candlelit Kerala Christian wedding invitation, a fictional Occazn demo.",
  alternates: { canonical: url },
  openGraph: {
    title: "Joel & Anna | The Sacred Promise",
    description: "A wedding invitation framed in rosewood, candlelight and white roses.",
    url,
    type: "website",
    images: [{ url: "https://occazn.com/invitations/christian-sacred-promise/hero.webp", alt: "A flower-lined church aisle and candlelit altar" }],
  },
};

export default function SacredPromisePage() {
  return <SacredPromise />;
}
