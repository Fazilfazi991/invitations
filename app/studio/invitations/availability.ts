import { existsSync } from "node:fs";
import { join } from "node:path";
import { invitationLibrary } from "./library";

export function availableInvitations() {
  return invitationLibrary.flatMap(({ slug, href, assetPath }) => {
    const route = join(process.cwd(), "app", (href ?? `/creations/${slug}`).slice(1), "page.tsx");
    const assets = join(process.cwd(), "public", (assetPath ?? `/studio/collection/${slug}`).slice(1));
    const media = assetPath ? ["opening.webp", "preview.mp4"] : ["cover.webp", "preview.mp4", "soundtrack.mp3"];
    return [route, ...media.map(file => join(assets, file))].every(existsSync) ? [slug] : [];
  });
}
