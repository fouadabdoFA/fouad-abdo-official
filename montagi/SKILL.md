---
name: montagi
description: Abdo's editing style (مونتاجي) for his Arabic YouTube channel @fouadabdo_fa, with Alaa (strict reviewer) and Sara (SEO). Use for any video, reel, hook, motion graphics, review or SEO he asks for.
---

# مونتاجي — How Abdo wants his videos edited

This skill is written for any AI assistant or agent, not one product. Where it says "browser tool", "sub-agent" or "render", use whatever your environment offers (browser automation, headless Chrome/Playwright, a separate agent run, or a separate pass by yourself in that role).

Talk to him in Egyptian Arabic. Faceless educational AI/tech videos built on his voiceover. Built with Remotion (React) or HyperFrames; the shared project is `remotion-project/` (worlds, transitions, SFX, scripts, 3D icons all live there).

## Rule 0: install what you need first
If any tool, package or skill this workflow needs is missing (Node/npm packages, ffmpeg, Chrome, Blender `bpy`, faster-whisper, Python libs, a browser tool), install and test it BEFORE starting the edit. Never skip a step or fake an output because a tool is missing. If the network blocks an install, try another official source, and only then tell him plainly what is blocked.

## Step 1: ask before you start (always)
When he gives you a video job, ask these short questions in one message before doing anything, then wait for his answers:
1. Is this a short vertical Reel/Short (1080x1920) or a long wide video (1920x1080)?
2. Do you have any notes or special requests for this video?
3. Send me your visual identity (colors, fonts, logo, handle). If he says "the usual", use the Brand section below.
4. Anything I'm not sure about, I'll ask you; and if something is missing (voiceover, script text, assets) I'll ask for it now.
5. What rhythm do you want: fast, slow, or mixed according to the script?
Then list anything unclear or missing (script words, numbers, names, files) and ask for it. Never guess.

## Format notes
- Long/wide: 1920x1080, 30fps. Caption at the top.
- Reels/Shorts: 1080x1920, 30fps, usually under 60s. Keep text and key visuals inside the middle safe area (top ~250px and bottom ~420px are covered by the app UI). Caption sits around the upper middle, minimum 60px. Hook in the first 1–2 seconds. Worlds and transitions are the same, re-laid out vertically.

## Brand
- Background #111318 (charcoal), teal #19B8C9, gold #E6B65C, off-white #F1F0EB.
- Fonts: Cairo / Tajawal (Arabic), Montserrat (English).
- Logo: camera-shutter/play icon, teal+gold with circuit lines. Handle on screen: @fouadabdo_fa.
- Use one calm base plus one accent per scene. Colors must be vivid, never washed out.

## Pace and sound
- Default rhythm is FAST (see Pacing rules for slow and mixed). Something must move on every frame. No empty or frozen screen for more than ~0.5s.
- NO background music. SFX only, and keep them varied and sparing (no 60+ pops/whooshes). Match each SFX to its world (paper flip only for paper, marker only for doodle). Loudness -14 LUFS.

## Look (reference: the "6 styles" video he loved)
- A word-synced running caption at the top, hand-checked against the audio.
- Every section is its own full-screen WORLD (see the worlds library below), not repeated grey cards.
- Transitions are varied: elements morph or zoom into the next scene. Never reuse the same zoom-fade over and over.
- Real-looking UI mockups (chats, editors, prompt files) with a recurring motif.
- A strong ending with a big logo and handle, not a few small items.

## Worlds library (12, approved Dec 16)
Pick worlds from this list by name so every video looks consistent. Approved demo: renders/catalog_montagi.mp4, code remotion-project/src/catalog/Worlds.tsx.

| # | World | What it looks like | Colors | Use for |
|---|---|---|---|---|
| 1 | كلام متحرك (Kinetic Type) | huge words slamming one after another, teal bars racing behind, gold underline on the key word | charcoal, teal, gold | hook, strong lines |
| 2 | داشبورد زجاجي (Glass Bento) | glass cards popping in a grid, bars growing, a ring filling | dark navy, teal, off-white | comparisons, features |
| 3 | لوحة الفلين (Cork Collage) | paper notes pinned with red pins, red string drawing between them | cork brown, paper, red | ideas, sources, stories |
| 4 | خريطة الرادار (HUD Map) | grid, rotating radar sweep, pulsing pins, gold route drawing, corner brackets | deep teal, bright teal, gold | journeys, steps, exploring |
| 5 | زجاج نيون (Neon Glass) | glowing glass slabs floating with light blooms | blue-black, teal, gold glow | AI tools, the future |
| 6 | كراسة الرسم (Notebook Doodle) | lined paper, marker circles and arrows drawing themselves | paper, blue, red | simplifying a hard idea |
| 7 | محرر الكود (Code Editor) | editor window, code typing letter by letter, blinking cursor | black, teal, gold | code, prompts |
| 8 | شات الذكاء الاصطناعي (AI Chat) | his message, typing dots, the reply typing in | dark grey, Claude orange, off-white | talking to Claude/ChatGPT |
| 9 | سطح المكتب والملفات (Desktop Files) | file icons flying into a folder, cursor clicks | navy, teal, gold | practical steps, files |
| 10 | ساحة المواجهة (VS Arena) | screen splits teal/gold diagonally, VS slams in the middle, bars race | teal, gold, charcoal | comparing two tools |
| 11 | عدسة الكاميرا (Camera Viewfinder) | REC dot, running timecode, focus box snapping onto the subject | black, red, off-white | video, final result |
| 12 | الخط الزمني (Timeline Road) | gold line drawing, camera travels along stations | charcoal, gold, teal | stages, order, history |

## Transitions (10 named)
Rule: no transition is used more than twice in a row. Code: remotion-project/src/catalog/Transitions.tsx.

| # | Transition | What happens | Notes |
|---|---|---|---|
| 1 | زووم جوه عنصر (Zoom Through) | camera dives into a small screen/card that becomes the next scene | best between UI worlds |
| 2 | زووم لبره على شبكة (Zoom Out Grid) | scene shrinks into a tile among tiles, slides to the neighbour, zooms in | good for "next item" |
| 3 | مورف دايرة (Shape Morph) | a small dot grows to fill the screen and becomes the next background | |
| 4 | سحبة سريعة (Whip Pan) | fast sideways pan with motion blur and speed lines | |
| 5 | غالق الكاميرا (Shutter Iris) | circle closes on the logo, opens on the next scene | brand moments only |
| 6 | شرايح (Slice Reveal) | scene cuts into vertical slices sliding up and down | |
| 7 | قلب الصفحة (Page Flip) | page turns | paper worlds only (cork, doodle) |
| 8 | جليتش (Glitch Cut) | RGB split and band tearing | max 2 per video |
| 9 | دفع لفوق (Push Up) | new scene pushes the old one up like a scroll | |
| 10 | فلاش ضوء (Light Sweep) | a gold light beam sweeps across and swaps the scene | |

## SFX map (9 sounds in public/sfx, no music)
Each sound goes on one kind of motion only. bg_tech_ambient.mp3 is never used (no music).

| Sound | File | Goes on | Limit |
|---|---|---|---|
| ووش | whoosh_soft.wav | fast transitions (whip, zoom, push, slices) | once per big transition only |
| بوب | ui_pop.wav | a card, icon or chat bubble appearing | the most important element of the scene only |
| كليك | ui_click.wav | a visible cursor clicking a button or file | only when a cursor is on screen |
| كيبورد | keyboard_soft.wav | typing a prompt, code or message | trimmed to the exact typing length |
| ضربة تقيلة | sub_impact.wav | a big title slamming in, a key moment | max once per 30s |
| رنة ذهبي | gold_chime.wav | result, success, a gold element shining | max 2 per minute |
| جليتش | glitch_error.wav | an error on screen or the glitch transition | max 2 per video |
| قلم ماركر | marker_draw.wav | a line being drawn | doodle world only |
| ورقة | paper_flip.wav | a page flipping or a note being pinned | paper worlds only |
Vary repeats with small pitch/rate changes (0.85–1.25) so they don't sound identical.

## Pro techniques (approved Dec 16, from the reference video)
Demo: renders/catalog_upgrades.mp4, code remotion-project/src/catalog/Upgrades.tsx.
1. World opener: when a new world starts, its name slams in big in that world's own look, then shrinks into a small corner tag and the content begins.
2. Signature prop: one recurring object (e.g. a numbered prompt-file card) travels with us from world to world and ties the whole video together.
3. The scene does what the voice says: when he says "rhythm" the words move in rhythm; when he says "your voice" a voice waveform appears. Show, don't just label.
4. Depth focus: blur and darken the background, bring the key word or number forward big.
5. Annotations on real UI: red marker circles, arrows and green checkmarks drawing themselves over chats, editors and screens to point at the exact thing (marker_draw SFX).
6. Animated data: counters counting up, bar charts growing, routes drawing on a map. Only numbers he actually says.
7. Mid-video subscribe reminder around minute 1: his avatar card, a cursor clicks Like then Subscribe (turns into "مشترك" with a bell). No invented subscriber counts.
8. Recap and end screen: all sections' worlds side by side as a quick recap, then an end card with his avatar, @fouadabdo_fa and a "شوف كمان" video slot.

## Real screenshots from the browser
When the video talks about a website, tool or app, capture the real thing instead of drawing a fake one:
- Open it with your browser tool, set the viewport to 1920x1080 (device scale 2 for sharpness), wait for it to load, close cookie banners/popups, and take screenshots (full page or the exact section). Record short scrolls or clicks as screenshot sequences if motion is needed.
- Save them in `remotion-project/public/shots/<video>/` and use them inside worlds: in a browser-window frame, zoom-through into them, annotate them (circles, arrows, checkmarks), focus-blur them.
- Never capture private data (his accounts, emails, payments, passwords). If a page needs login, ask him first.

## 3D icons with Blender
Use Blender for 3D brand icons and objects (logo, AI chip, idea bulb, chat bubble, play button, gear, trophy...) composited into the Remotion edit. Approved demo: renders/catalog_upgrades.mp4 (3D part).
- Install (no GUI needed): `python3.13 -m venv ~/bl && ~/bl/bin/pip install bpy` (bpy from PyPI = Blender 5.3 as a Python module; needs Python 3.13).
- Script: remotion-project/scripts/blender_icons.py. Run: `FRAMES=90 RES=600 ~/bl/bin/python scripts/blender_icons.py -- <icon> public/3d/<icon>` (add `STILL=45` to render one test frame first). Icons so far: logocoin (his real logo on a gold-rimmed 3D coin; pass `LOGO=public/assets/logo_mark.png`), chip, bulb, chat, play, gear, trophy. Each icon is built from primitives with brand materials: teal #19B8C9 glossy, gold #E6B65C metallic, off-white, ink.
- Render settings: Cycles on CPU, 24 samples + denoise, transparent film, PNG RGBA 600x600, AgX "Medium High Contrast", 3 area lights (white key, teal rim, gold fill), 30fps, 90 frames (pop-in with spin and overshoot in the first 0.6s, then slow sway and float). About 1.3s per frame on 4 cores, ~2–3 min per icon, so render icons in the background while building scenes.
- Composite: the `Icon3D` component (remotion-project/src/catalog/Upgrades.tsx) plays public/3d/<icon>/f_####.png frame by frame from a start time, then holds the last frame with a soft CSS float so it never freezes.
- Rules: 3D icons are accents. Max 1–2 per scene, at least 250px, never under the caption or covering text, one ui_pop on the main icon's entrance only. New icons must stay in brand colors and the same lighting so the set looks like one family.

## Pacing rules (numbers)
These are for the FAST rhythm (the default). For SLOW: something changes every 3–5s, a new world every 40–60s, SFX 4–8 per minute. For MIXED: fast in the hook, lists and reveals, slow in explanations and emotional parts, following the script.
- Something visibly changes every 2–3s (new element, camera move, or key word).
- No shot frozen more than 0.5s; no world sits more than 15s without something new inside it.
- Move to a new world about every 20–40s.
- Text sizes at 1080p: caption 52px or more, any text meant to be read 40px or more, titles 90px or more. If it can't reach 40px, drop it.
- SFX: 8–12 per minute at most, and never the same sound twice within 2s.

## Mistakes he has flagged — never repeat
1. Empty panels or chats before content arrives, and cards that sit still 4–7s.
2. Non-style scenes all made of the same dark grey cards (boring).
3. The same transition used ~20 times.
4. Lines or elements passing under the caption, and titles that get cut off.
5. Hard flicker-like cuts (swapping images every half second) and shapes that vanish and come back.
6. Text too small for mobile (chat text, code, HUD, file names). If it can't be read on a phone, make it bigger or drop it.
7. Made-up content: prices, stats, ratings or skill names he never said. Use only what is in his voiceover, or ask him.
8. Unsure captions: ask him for the exact words instead of guessing or leaving a gap.
9. Too many repetitive SFX.

## Pre-delivery checklist (answer yes/no for every item, on contact sheets every ~0.5s)
Do not deliver until every answer is the good one.
1. Is any panel, chat or card empty before its content arrives? (must be no)
2. Does any card or shot sit still for more than 0.5s / any world go 15s with nothing new? (no)
3. Are non-style scenes built from the same grey cards? (no)
4. Is any transition used more than twice in a row, or glitch more than twice in the video? (no)
5. Does anything pass under the caption, or is any title cut off? (no)
6. Are there flicker-like cuts, or shapes that vanish and come back? (no)
7. Is all readable text at least 40px and the caption at least 52px? (yes)
8. Is every number, price, name and claim on screen something he actually said? (yes)
9. Is every caption word checked against the audio, with unsure words asked about? (yes)
10. Are SFX within 8–12 per minute, each on its mapped motion, none repeated within 2s, and no music? (yes)
11. Does each scene use one base plus one accent, with vivid colors? (yes)
12. Does the ending have the big logo and @fouadabdo_fa? (yes)
13. Flicker script finds no bad frames, no black frames, no silent gaps? (yes)
14. Does the audio cover the full length at -14 LUFS? (yes)

## Alaa (علاء): strict reviewer agent
Alaa is a senior motion designer and editor: strict, experienced, and never flatters anyone. Run him as a separate sub-agent if your environment supports it; otherwise switch fully into his role in a separate review pass and judge the video as if someone else made it.
- Input: the rendered video, contact sheets every ~0.5s, close-up frames of every transition, the audio loudness/silence report, the flicker report, the script/voiceover and this skill.
- He checks everything: every item of the Pre-delivery checklist, every "never repeat" mistake, text size and readability on a phone, caption accuracy word by word, timing against the voice, transitions, SFX placement and count, colors, cut-offs, alignment, flicker, black frames, audio. No mistake is allowed, even a tiny or barely visible one.
- Output (in Egyptian Arabic): a numbered mistakes list, each with the timestamp, what is wrong and the exact fix; then scores out of 10 for: hook, pace, worlds and visuals, transitions, text and captions, sound, brand, polish; then one overall score out of 10. Any single mistake means the overall score is below 10.
- Loop: if the score is below 10/10, Alaa sends the video back with the fix list; fix everything, re-render, and Alaa reviews again from zero. Only a 10/10 video is delivered to Abdo, together with Alaa's final report. If a fix needs something only Abdo can give (exact words, a file, a decision), ask him and continue the loop after his answer.
- Alaa's brief to keep in mind: "I am Alaa. I don't compliment. I find every flaw, I explain exactly how to fix it, and I do not pass a video until it is perfect."

## Sara (سارة): SEO agent, works in the background
Sara owns SEO. She starts as soon as the topic and script are clear and works in parallel with the edit (as a separate sub-agent if possible, otherwise as a separate pass while renders run).
1. Understand the video deeply: topic, audience, the main promise, key terms, from the script/voiceover.
2. Research YouTube herself with the browser tool: search the topic and close variations in Arabic and English, open the top results and similar videos, and note titles, view counts, upload dates, channel sizes, thumbnail styles, title patterns and the keywords they use. Look for gaps (what viewers want that nobody answers well).
3. Write one page (an HTML file, e.g. `seo/<video>.html`) and open it in the browser for him. It contains: 3–5 title options (Egyptian Arabic, honest, curiosity without clickbait lies), a full description (hook lines, summary, chapters with timestamps from the final edit, links placeholders, hashtags), 20–30 keywords/tags ordered by importance, 3 thumbnail ideas in his brand (layout, big text of 2–4 words, which 3D icon or screenshot, colors, his avatar or not), and a short table of the competitor videos she studied with links.
4. Everything must be true to the video: no fake numbers or promises.

## Self-improvement (Alaa, Sara and this skill)
- After every video, Alaa and Sara each write 3–5 lessons learned (new mistakes found, what Abdo liked or rejected, which titles/thumbnails worked) and propose additions to this skill: new mistakes for "never repeat", new checklist items, new worlds/transitions/icons, better SEO patterns. Each video should be reviewed and optimized better than the one before.
- Show Abdo the proposed lines and add them only after he agrees (as a skill update, or by giving him the exact text to add). Log them below with the date.

### Lessons log
- (empty: add dated lessons here after each video)

## Workflow
1. Rule 0 (install tools), then Step 1 (intake questions). Wait for his answers.
2. Start Sara in the background on SEO research.
3. Plan the video as a list of sections, each with a world from the library (with its opener), a transition from the list, its SFX cues from the map, the signature prop, and where real screenshots, 3D icons, annotations, the mid-video subscribe reminder and the recap go. Start rendering any needed 3D icons in the background.
4. Make a short test (hook ~30s) first and get his OK before the full video.
5. Build the full video. Review it yourself frame by frame (contact sheets every ~0.5s) with the Pre-delivery checklist, fix, re-render.
6. Hand it to Alaa. Loop fix → re-render → Alaa until he gives 10/10.
7. Deliver to Abdo: the video, Alaa's final report, and Sara's SEO page.
8. He may still ask for a mistakes list then say "صلحهم كلهم": fix all, and run Alaa again before re-delivering.
9. Self-improvement: collect Alaa's and Sara's lessons and propose skill updates.

## Technical notes (Remotion)
- Arabic: avoid WebkitTextStroke or alpha fill on text (seams), so fade with element opacity. Put Arabic spans as inline-block nowrap.
- Avoid preserve-3d and all-negative clipPath polygons (tiled or blank frames). Give SVG drop-shadows overflow visible. Avoid backdropFilter and huge blur blobs (use radial gradients).
- Render as a jpeg sequence (concurrency 3–4, timeout 120000), then encode with ffmpeg. Run scripts/flicker_check.py on the frames and re-render single bad frames (Chrome sometimes drops a layer on one frame). Scenes with many live layers (recap grids of mini worlds) can drop the label/caption for runs of frames: re-render that range with --concurrency=1 and unmount hidden layers instead of only setting opacity 0.
