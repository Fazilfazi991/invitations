import type { Metadata } from "next";
import { GuestInvitation } from "./guest-invitation";

export const metadata: Metadata = { title: "Nayanthara & Anandu | Occazn", description: "A sacred beginning. A fictional wedding invitation demonstration." };
export default function Page() { return <GuestInvitation />; }
