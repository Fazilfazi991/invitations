# Flow production notes

The opening, portrait, and finale use original artwork animated from supplied portrait frames in Google Flow. The seal lettering, couple’s names, Qur’anic verse, envelope, personal letter, events, and closing dua are live HTML. The envelope and letter use native disclosures and CSS. GSAP and ScrollTrigger handle the handoff, reveals and silk parallax. A separate Canvas layer was unnecessary.

| Scene | Flow output | Site asset | Static equivalent |
| --- | --- | --- | --- |
| Silk threshold | Veo 3.1 Lite, 8 s, 720p | `royal-opening.mp4` (7.92 s, 927 KiB) | `royal-opening-poster.webp` |
| Royal garden | Gemini Omni 1.2 Flash, 6 s, 720p | `royal-couple.mp4` (6 s, 736 KiB) | `royal-couple-poster.webp` |
| Lantern finale | Gemini Omni 1.2 Flash, 6 s, 720p | `royal-finale.mp4` (6 s, 677 KiB) | `royal-finale-poster.webp` |

## Silk threshold

Starting image prompt: “Create a portrait 9:16 original wedding illustration of a closed champagne-ivory silk wrap. Center a blank oval mother-of-pearl clasp with an antique-gold filigree bezel and small ivory pearls. Arrange jasmine and small white roses around the edges. Use soft directional daylight, tactile silk folds and a symmetrical frontal axis. Leave the clasp free of writing.”

Ending image prompt: “Create a portrait 9:16 original painting of a warm ivory palace courtyard from a symmetrical frontal axis. A tall scalloped sandstone arch frames the courtyard, reflecting water and white roses. Champagne silk curtains gather at the edges. Show two fictional modestly dressed wedding figures in ivory, seen from behind and placed low and far into the garden. Reserve the pale arch opening for live titles. No text or lettering.”

Exact Flow prompt:

> Generate exactly one 6-second 720p silent portrait 9:16 Frames to Video clip using Veo 3.1 Lite first and last frame mode and existing credits. First frame MUST be the first attached image royal-opening-frame.png (closed ivory silk with blank pearl clasp); last frame MUST be the second attached image royal-couple-frame.png (back-facing fictional ivory wedding couple in the palace arch). Keep these anchors matched, no titles or lettering. Start movement quickly: the clasp eases toward the camera and disappears down with a pearl glint, the silk ribbons gracefully release and physically draw aside from the center, pale ivory light exposes the exact palace garden under the folds. Let the final three-dimensional drift settle on the specified illustrated couple and hold the last frame briefly. Keep royal champagne and ivory tones and spatial coherence. Single continuous optical reveal without hard cuts, no morphing people, additional faces, voices or music.

Flow required eight seconds for the anchored Veo render. The final frame closely matches the opening frame of the garden clip.

## Royal garden

Starting image: Reuse the ending image of the silk threshold. Flow used only the starting image.

Exact Flow prompt:

> Create exactly one silent six-second portrait 9:16 720p Frames to Video clip using the attached royal-couple-frame.png as the exact first frame. Use existing project credits. Keep the painterly backward-facing fictional illustrated bride and groom composition, their modest antique ivory garments and the royal garden arch. Only the outer edge of the veil and sleeve breathe very gently, jasmine moves a little, a few tiny petals float, warm garden light moves softly. Hold the camera almost locked with just a tiny push. End near the original framing and light so the clip can return smoothly to its matching still. No faces, new people, text, chanting, graphic overlays, or added audio.

## Lantern finale

Starting image prompt: “Create a portrait 9:16 original botanical illustration of a scalloped ivory palace niche looking into the royal garden at warm twilight. Frame the sides with illuminated antique-brass lanterns, white roses, jasmine and champagne silk. Leave the center for live blessing text. Keep the composition peaceful, static and free of figures and lettering.”

Exact Flow prompt:

> Generate one 6-second silent 720p vertical portrait 9:16 Frames to Video clip, existing project credits only. Use the attached royal-finale-frame.png as the exact first frame: the same illustrated scalloped royal garden arch at warm twilight, warm pearl ivory roses and jasmine, and softly glowing antique pierced-brass lanterns. Let some petals fall slowly and rotate, the champagne ribbon breathe gently at the edge, a single small white rose unfold subtly, and the lantern light flicker at a natural candle pace. Hold an almost static camera with a small depth drift. Keep a tranquil uncluttered central area for live HTML dua and return near the initial lighting and framing at the end. No letters, text, people, cuts, captions, camera shake, or audio.

## Integration

Save mobile encodes and first-frame WebP posters under `public/invitations/farhan-fathima-video/`. Keep the filenames in the table and the source order in `cinematic.tsx`. The MP4s use 480×854 H.264, yuv420p, fast-start metadata, and no audio stream. Keep soundtrack playback independent and triggered by the guest. Verify the opening handoff, static fallbacks, and on-scroll clips after replacing any asset.
