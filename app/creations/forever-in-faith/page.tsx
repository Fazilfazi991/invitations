import type { Metadata } from "next";
import { WeddingInFaith } from "./faith";
import "./faith.css";

export const metadata: Metadata = {
  title: "Forever in Faith | Occazn",
  description: "A fictional chapel wedding invitation in stained glass, candlelight and white roses.",
  alternates: { canonical: "https://occazn.com/creations/forever-in-faith" },
  openGraph: { title: "Forever in Faith", description: "Step into a light-filled chapel and ring a wedding bell.", images: ["https://occazn.com/studio/collection/forever-in-faith/cover.webp"] },
};

export default function ForeverInFaithPage() { return <WeddingInFaith />; }
