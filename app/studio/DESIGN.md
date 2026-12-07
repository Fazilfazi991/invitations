# Occazn invitation studio

The public homepage introduces the done-for-you invitation service. The organizer workspace still uses the existing product design system.

The homepage uses warm ivory paper, plum ink, lavender, champagne and blush surfaces, and large Cormorant Garamond headings. The hero shows the original Google Flow envelope film. Our Creations pairs the Signature Interactive Invitation with the Farhan & Fathima cinematic invitation. The cinematic portrait loop dissolves back to its opening, plays when visible and starts muted. Its optional soundtrack is the original Ivory Garden Prelude, shared with the Signature invitation. Both previews stay uncropped and centered on mobile.

Use native disclosures for opening and navigation controls. GSAP enhances art and section transitions, while the full page remains readable with JavaScript or motion disabled.

Enquiries use the studio contact address. Direct delivery is available when the server has a Resend key and a verified sender. The floating WhatsApp link and enquiry form share the studio number, with an optional international override in `NEXT_PUBLIC_OCCAZN_STUDIO_WHATSAPP`.

The two studio films, their exact prompts and their still fallbacks are documented in [FLOW.md](FLOW.md).

The invitation collection lives at `/creations/<slug>`. Each route supplies its own artwork, interactions and metadata. The homepage lists the routes that have their artwork, original soundtrack, and a recorded preview. The [Flow production book](invitations/FLOW-PRODUCTION.md) tracks cinematic scene anchors. [The score renderer](../../scripts/render-collection-soundtracks.mjs) produces the twelve original instrumental tracks. Public demo RSVPs stay in the guest’s browser tab.
