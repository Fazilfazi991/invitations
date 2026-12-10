import type { Metadata } from "next";
import { DemoDashboard } from "./dashboard";

export const metadata: Metadata = { title: "RSVP dashboard demo | Occazn", description: "Explore a fictional wedding RSVP dashboard." };
export default function Page() { return <DemoDashboard />; }
