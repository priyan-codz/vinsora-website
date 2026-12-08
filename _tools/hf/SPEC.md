# SPEC: VINSORA project videos (storyline A, the cursor tour)

GOAL: a client sees the real product working, then sees VINSORA's mark and "Start a similar project".
OUTPUT: HyperFrames, 30 fps. full 1920x1080 (20-30 s), mobile 1080x1920 (16-22 s), preview 1920x1080 and 1080x1920 (10 s, muted loop, no titles or end card).
TIME: full = sum of clip lengths + 3.8 s end card. Footage is recorded at 2560x1440 / 1440x2560 (1.33x the canvas) so punch-ins stay sharp.

LOOK:
- Ground #F2F2F0 (brand surface) for the intro world; graphite #111111 for the end-card world; real UI fills the frame in between.
- Ink #111111, muted #6B6B6B on the light ground, #A3A3A3 on graphite. Accent lime #B6F23A: one word per caption (the verb), the project-type marker in the intro, and the logo mark and CTA on the end card.
- Display: Plus Jakarta Sans 800 (the site's own file), title 88 px desktop / 92 px mobile, tracking -2%. Captions 44 px / 52 px, weight 800. Quiet lines 30-34 px weight 500.
- Medium: product UI in a window. Intro window radius 28 px (17 px visible at scale 0.6), shadow 0 24 px 60 px rgba(17,17,17,0.18). Full-frame window has radius 0.

OBJECTS: the real site (recorded footage); a big arrow cursor (64 px tall, 6% of 1080, black with a 3 px white outline); on mobile a touch dot (84 px white at 35% with a white 3 px ring) instead of the cursor; the VINSORA lockup (lime rounded square with "V" + wordmark), as on the site; the site's pill CTA with the round arrow badge.

MOTION:
- Enter: per word, blur 6 -> 0 and opacity 0 -> 1 in 0.13 s, 0.067 s apart, no translate. Exit: 0.18 s blur-out and fade, power3.in.
- Camera: power2.inOut, 0.5-0.6 s. Nav push 1.28x toward the target (desktop only). Punch-in to the marked region up to 1.75x, held about 2 s.
- Cut on click: the new page enters at 1.05x and settles to 1.0 in 0.55 s on expo.out.
- Cursor: moves 0.6-0.9 s on power3.inOut, arriving on the frame the footage shows the hover. Press scale 0.82 for 0.1 s.

SHOTS (full, 16:9):
1. 0-2.7 s: intro world. The window plays the homepage at 0.6x on the right, and the title lands on the left: name, a lime type marker, one line.
2. 2.7-3.3 s: the title blurs out and the window grows to full frame (object becomes the world).
3. Each clip: the caption lands 0.35 s in, the cursor travels to the next control, the camera pushes in, then the click cuts to the next page.
4. Punch-in on the marked region (a price card, an invoice total, a menu filter).
5. End card: a graphite flood rises in 0.5 s, the lime mark springs in, the wordmark wipes, the line fades in, the CTA lands, and the cursor clicks it. Hold 1.2 s.

SOUND: music bed (HeyGen catalog, upbeat minimal, 110-120 bpm) for the full videos only. A click on every real click, a whoosh on the window growing and on the flood, one riser into the end-card mark. Previews are silent.

BANNED: the spec.md default list, plus: captions as pills or chips, a title over a dimmed screenshot, glow on the cursor, click rings, a logo in a corner during the tour, the same entrance on every caption and title (captions use word blur, the title uses word blur plus the marker wipe, the end card uses spring + wipe).

QA: check frames 0, 1.5, 3.0, each click's frame -1/+1, mid punch-in, the end card at +0.6 and +3.0, on desktop and mobile.
