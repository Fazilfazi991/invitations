import type { Metadata } from "next";
import { RoyalNikkah } from "./royal";
import "./royal.css";

export const metadata: Metadata = {
  title: "The Royal Nikkah | Occazn",
  description: "A fictional wedding invitation unfolding through a palace arcade, a candlelit letter, and a jasmine courtyard.",
  alternates: { canonical: "https://occazn.com/creations/the-royal-nikkah" },
  openGraph: { title: "The Royal Nikkah", description: "Enter a palace of jasmine and candlelight.", images: ["https://occazn.com/studio/collection/the-royal-nikkah/cover.webp"] },
};

export default function TheRoyalNikkahPage() { return <RoyalNikkah />; }
