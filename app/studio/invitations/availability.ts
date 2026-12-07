import { existsSync } from "node:fs";
import { join } from "node:path";
import { invitationLibrary } from "./library";

export function availableInvitations() {
  return invitationLibrary.flatMap(({ slug }) => {
    const route = join(process.cwd(), "app", "creations", slug, "page.tsx");
    const assets = join(process.cwd(), "public", "studio", "collection", slug);
    return [route, join(assets, "cover.webp"), join(assets, "preview.mp4"), join(assets, "soundtrack.mp3")].every(existsSync) ? [slug] : [];
  });
}
