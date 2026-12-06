# Flow production notes

Google Flow animates original artwork for the opening and finale. The opening’s last frame is also the hero artwork. The seal lettering, couple’s names, Qur’anic verse, date, personal letter, events, and closing dua are live HTML. The envelope and letter use native disclosures and layered CSS. GSAP and ScrollTrigger drive the ornamental transitions.

| Scene | Native source | Site asset | Static equivalent |
| --- | --- | --- | --- |
| Silk threshold | Veo 3.1 Lite, 7.92 s, 720 × 1280 | `royal-opening.mp4` (3.49 MiB), `royal-opening-mobile.mp4` (1.63 MiB) | `royal-opening-poster.webp` |
| Royal garden | Opening frame 190 of 190 | — | `royal-hero-poster.webp` |
| Lantern finale | Gemini Omni 1.2 Flash, 6 s, 720 × 1280 | `royal-finale.mp4` (2.65 MiB), `royal-finale-mobile.mp4` (1.23 MiB) | `royal-finale-poster.webp` |

## Silk threshold

Starting image prompt: “Create a portrait 9:16 original wedding illustration of a closed champagne-ivory silk wrap. Center a blank oval mother-of-pearl clasp with an antique-gold filigree bezel and small ivory pearls. Arrange jasmine and small white roses around the edges. Use soft directional daylight, tactile silk folds and a symmetrical frontal axis. Leave the clasp free of writing.”

Ending image prompt: “Create a portrait 9:16 original painting of a warm ivory palace courtyard from a symmetrical frontal axis. A tall scalloped sandstone arch frames the courtyard, reflecting water and white roses. Champagne silk curtains gather at the edges. Show two fictional modestly dressed wedding figures in ivory, seen from behind and placed low and far into the garden. Reserve the pale arch opening for live titles. No text or lettering.”

Exact Flow prompt:

> Generate exactly one 6-second 720p silent portrait 9:16 Frames to Video clip using Veo 3.1 Lite first and last frame mode and existing credits. First frame MUST be the first attached image royal-opening-frame.png (closed ivory silk with blank pearl clasp); last frame MUST be the second attached image royal-couple-frame.png (back-facing fictional ivory wedding couple in the palace arch). Keep these anchors matched, no titles or lettering. Start movement quickly: the clasp eases toward the camera and disappears down with a pearl glint, the silk ribbons gracefully release and physically draw aside from the center, pale ivory light exposes the exact palace garden under the folds. Let the final three-dimensional drift settle on the specified illustrated couple and hold the last frame briefly. Keep royal champagne and ivory tones and spatial coherence. Single continuous optical reveal without hard cuts, no morphing people, additional faces, voices or music.

Flow required eight seconds for the anchored Veo render. Use the final decoded frame from the production encode itself for the garden hero. The 720 × 1280 raster and video use the same object position and aspect ratio. Keep the names in the light space above the illustrated figures.

## Lantern finale

Starting image prompt: “Create a portrait 9:16 original botanical illustration of a scalloped ivory palace niche looking into the royal garden at warm twilight. Frame the sides with illuminated antique-brass lanterns, white roses, jasmine and champagne silk. Leave the center for live blessing text. Keep the composition peaceful, static and free of figures and lettering.”

Exact Flow prompt:

> Generate one 6-second silent 720p vertical portrait 9:16 Frames to Video clip, existing project credits only. Use the attached royal-finale-frame.png as the exact first frame: the same illustrated scalloped royal garden arch at warm twilight, warm pearl ivory roses and jasmine, and softly glowing antique pierced-brass lanterns. Let some petals fall slowly and rotate, the champagne ribbon breathe gently at the edge, a single small white rose unfold subtly, and the lantern light flicker at a natural candle pace. Hold an almost static camera with a small depth drift. Keep a tranquil uncluttered central area for live HTML dua and return near the initial lighting and framing at the end. No letters, text, people, cuts, captions, camera shake, or audio.

## Integration

Save the encodes and WebP posters under `public/invitations/farhan-fathima-video/`. Both source masters are 24 fps. The native encodes retain the original dimensions. The constrained encodes are 540 × 960. All are silent H.264 with yuv420p, BT.709 matrix, and fast-start metadata. Extract the opening and finale posters from their first decoded frames and the hero from the opening’s last decoded frame. Keep soundtrack playback independent and triggered by the guest.

Google Flow offers 1080p as an upscale for the models used here. Ship footage at source resolution. A future native 1080 × 1920 replacement should be generated as a 9:16 Frames to Video render using the same starting and ending images and the scene prompts above. Confirm the native dimensions before encoding, and re-extract the hero from that version of the opening. [Google Flow model documentation](https://support.google.com/flow/answer/16352836)

## Rose and jasmine artwork

`royal-roses-jasmine.webp` was generated with the built-in Image Gen tool and encoded to a 540 × 810 WebP with alpha.

> Generate a production web asset with REAL TRANSPARENT alpha background. One diagonal cascade of realistic cream white garden roses and many tiny jasmine blooms on warm champagne and softly muted antique sage/olive stems, botanically precise details, antique wedding stationery editorial botanical art with natural soft daylight and finely painted tactile details. A slender looping branching vine and a few tiny sepia-sage leaves between the larger blooms, delicate open negative spaces, isolated alpha cutout suitable as a floral corner and edge on ivory parchment. Portrait composition angled from a narrow upper-left tip to a concentrated cluster of three white roses at lower right. Keep all edges of the flowers within the canvas, clean cutout with no cast shadow beyond leaves. Warm ivory white petals with dimensional shadow and fine organic details, restrained color, no saturated greens. No text or lettering, no landscape, no card, no frame, no fabric, no tabletop, no backdrop.
