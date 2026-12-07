import type { Metadata } from "next";
import { LoveStory } from "./story";
import "./story.css";

export const metadata: Metadata = {
  title: "Our Love Story | Occazn",
  description: "Open Nora and Dev’s fictional love letter, turn through their photographs, and uncover a wedding date.",
  alternates: { canonical: "https://occazn.com/creations/our-love-story" },
  openGraph: { title: "Our Love Story", description: "A wedding invitation told through letters and photographs.", images: ["https://occazn.com/studio/collection/our-love-story/cover.webp"] },
};

export default function OurLoveStoryPage() { return <LoveStory />; }
