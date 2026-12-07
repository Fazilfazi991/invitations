import type { Metadata } from "next";
import { SacredKnot } from "./sacred";
import "./sacred.css";

export const metadata: Metadata = {
  title: "The Sacred Knot | Occazn",
  description: "A fictional Kerala wedding invitation in marigold, brass, lotus and ivory.",
  alternates: { canonical: "https://occazn.com/creations/the-sacred-knot" },
  openGraph: { title: "The Sacred Knot", description: "Follow the marigolds through a Kerala wedding courtyard.", images: ["https://occazn.com/studio/collection/the-sacred-knot/cover.webp"] },
};

export default function TheSacredKnotPage() { return <SacredKnot />; }
