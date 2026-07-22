# Mission Integration — Seedance 2.0 Home Video Design

**Status:** Approved concept and master prompt

**Date:** 2026-07-21

**Project:** DRACO Rocketry Team website Home experience

**Generation platform:** Higgsfield AI, Seedance 2.0

## 1. Objective

Create a premium, technically credible aerospace film that improves the Home
without replacing its content architecture. The film must show that DRACO is a
serious Puerto Rican engineering team with real goals, real processes, and a
real flight vehicle.

The film will be controlled by scroll. It will act as the continuous visual
spine beneath editable HTML copy, metrics, sponsor logos, social posts, and
calls to action.

## 2. Approved creative decisions

- Primary emotion: technical credibility and professionalism.
- Subject balance: approximately 60% Koeia and engineering, 40% team.
- Visual treatment: hybrid, weighted toward a premium aerospace studio.
- Ending: team and vehicle, final preparation, ignition, and launch.
- Puerto Rico: clearly present but elegant and subordinate to engineering.
- People: partial identity through hands, profiles, over-shoulder shots, and
  wide group compositions; no generated facial close-ups.
- Interaction: frame-by-frame scroll control, not independent autoplay.
- Rhythm: controlled technical pacing with acceleration during integration and
  ignition.
- Selected direction: **Mission Integration**.

## 3. Design principles

1. Koeia is the central visual anchor and must retain its real geometry.
2. Every human action must communicate verification, integration, or launch
   readiness; no staged hero poses.
3. Motion must be reversible so upward scrolling remains coherent.
4. Reading moments need dark, stable negative space for HTML overlays.
5. Text, numbers, division labels, sponsor marks, and CTAs never appear inside
   generated footage.
6. Violet is a restrained identity accent, not a neon lighting system.
7. Puerto Rican identity appears through authentic patches, uniforms, flag
   details, and the real final team photograph.
8. The launch is the consequence of disciplined work, not an isolated visual
   spectacle.

## 4. Storyboard

| Time | Home moment | Visual action | Overlay condition |
| --- | --- | --- | --- |
| 0.0–1.5 s | Hero | Near-black studio. A narrow inspection light reveals Koeia's contour. | Minimal motion and clean center for the hero title. |
| 1.5–3.2 s | About | Light travels from nose cone downward; an orbit of no more than 10 degrees begins. | Vehicle remains centered; left area stays readable. |
| 3.2–5.0 s | Team metrics | Shadow wipe to gloved hands measuring, checking, fastening, and verifying components. | Human identity remains partial; motion is controlled. |
| 5.0–6.8 s | Rocket history | Completed Koeia returns in a stable studio composition. The existing transparent renders of earlier DRACO vehicles remain separate HTML layers around it. | Koeia remains dominant; the flanks and lower-left copy region stay legible. |
| 6.8–9.4 s | Divisions | Exterior becomes a white engineering wireframe; camera scans the internal stack vertically. | No generated labels; HTML retains division naming and links. |
| 9.4–11.2 s | Sponsors | Technical layers close into the complete rocket. Team members work around it in a stable wide shot. | Both page flanks remain dark for sponsor logos. |
| 11.2–12.8 s | Follow Us | Final checks: compartment closure, connection verification, alignment, and acknowledgment. | Background remains quiet for two Instagram cards. |
| 12.8–15.0 s | CTA transition | Realistic launch preparation, ignition, and vertical ascent. Smoke fills the frame and fades to black. | Black transition hands off to the real team photograph and CTA. |

## 5. Camera language

- 16:9 desktop master at 1080p.
- Separate mobile adaptation based on the same sequence; essential action stays
  inside the central 40% during generation.
- 50 mm equivalent for full-vehicle compositions.
- 85–100 mm equivalent for hands and component details.
- Stable tripod, motorized dolly, or restrained orbital motion.
- Maximum orbital travel: 10–15 degrees.
- Straight verticals and a stable horizon.
- Moderate depth of field; critical engineering detail stays readable.
- Low, natural motion blur to support frame-by-frame scrubbing.
- Hidden transitions use shadow wipes, components filling the frame, technical
  transformations, and launch smoke.
- No chaotic cuts or camera motion that cannot play naturally in reverse.

## 6. Lighting and color

- Near-black and graphite environment.
- Cool white inspection key light.
- Platinum highlights with controlled reflections.
- Violet used only as a rim light or material reflection.
- Human scenes may be slightly warmer while remaining neutral and realistic.
- Color progression: cool technical studio → warmer human integration →
  launch ignition → black.
- Deep contrast with sufficient local darkness behind every text region.
- No excessive bloom, purple fog, decorative smoke, or generic gradient glow.

## 7. Exact reference package

Upload references in this order so the prompt's numbering remains stable.

1. `public/images/home/scene3/frame-00.png` — frontal Koeia geometry and
   markings.
2. `public/images/home/scene3/frame-04.png` — three-quarter geometry.
3. `public/images/home/scene3/frame-12.png` — rear geometry.
4. `public/images/home/scene4/wireframe-rocket.png` — internal visualization
   and proportions. Seedance must use the drawing, not reproduce its labels.
5. `public/images/home/scene7/team-cta.jpg` — team scale, uniforms, Puerto Rico
   flag, and final visual handoff.
6. `../Information Draco/Pictures/Rocket_page_photos/Alabama_25-26/Check_list_and_assembling_rocket.JPG`
   — launch-day verification, authentic uniforms, hands, and vehicle finish.
7. `../Information Draco/Pictures/Divisions_photos/Launch Vehicle/Manufacturing_measuring_airframes.png`
   — real measurement action, gloves, tooling, and workshop context.
8. `../Information Draco/Pictures/Rocket_page_photos/Alabama_25-26/Koeia_in_launchpad.JPG`
   — real launchpad geometry, daylight, terrain, scale, and markings.
9. `public/videos/rockets/koeia.mp4` — authoritative launch motion,
   environment, ignition, smoke, and ascent. Upload only the shortest excerpt
   that includes stable pre-ignition context through the initial ascent.

The existing `higgsfield-tests/assembled-16x9.png` and
`higgsfield-tests/exploded-16x9.png` are not final references: their horizontal
vehicle presentation conflicts with the approved vertical composition and may
weaken identity consistency.

## 8. Master Seedance 2.0 prompt

```text
Create a 15-second, 16:9, 1080p cinematic aerospace engineering film for DRACO Rocketry Team, a serious university high-power rocketry organization from Puerto Rico.

This video will be controlled frame-by-frame by website scrolling. Create one coherent visual sequence with smooth, reversible transitions, clearly composed visual hold points, limited motion blur, and no dependence on audio. The result must feel precise, credible, disciplined, premium, and sponsor-ready — never like science fiction, a video game trailer, or a generic AI film.

REFERENCE PRIORITY

The rocket shown in Reference Images 1, 2, and 3 is Koeia. Preserve its real geometry with high accuracy: identical length-to-diameter ratio, nose cone profile, body diameter, fin count, fin shape, fin placement, surface colors, and visible construction details. Do not redesign or reinterpret the vehicle.

Use Reference Image 4 as the visual basis for the technical wireframe and internal system visualization.

Use Reference Images 5, 6, and 7 only to guide authentic team uniforms, patches, workshop atmosphere, human scale, and Puerto Rican identity.

Use Reference Image 8 and Reference Video 1 as the strict references for the real launch environment, vehicle movement, ignition behavior, smoke, lighting, and scale.

SHOT DESIGN AND TIMING

0.0–1.5 seconds — CONTROLLED REVEAL

Begin in a near-black premium aerospace studio. The frame is quiet and minimal, with clean negative space for centered website typography. A narrow white inspection light slowly reveals only the metallic contour of Koeia. The rocket remains vertical, monumental, and almost motionless. Add only a restrained violet edge reflection. No decorative particles or visual effects.

1.5–3.2 seconds — VEHICLE IDENTITY

The inspection light travels precisely from the nose cone toward the lower body. Reveal authentic surface materials, joints, fins, and restrained purple details. Begin an extremely slow 10-degree camera orbit with a physically plausible 50 mm cinema lens. Keep Koeia inside the central 40 percent of the frame. The motion must be stable, mechanical, and deliberate.

3.2–5.0 seconds — HUMAN VERIFICATION

Use a concealed shadow wipe to transition into a real engineering inspection environment. Show close macro shots of gloved hands measuring, checking, fastening, and verifying real rocket components. Use authentic tools and safe procedures. Faces remain outside the frame, in profile, or softly out of focus. No person looks at the camera. The actions feel coordinated and purposeful, not staged.

5.0–6.8 seconds — ENGINEERING LEGACY

Transition back to the completed Koeia in the dark studio. Koeia remains the clear central vehicle while the left and right flanks stay dark and visually quiet. Do not generate any additional rockets in the video; the website will place authentic transparent renders of DRACO's previous flight vehicles above this footage. Hold the composition stable for website text and the vehicle overlays.

6.8–9.4 seconds — SYSTEM INTEGRATION

The physical exterior of Koeia transforms cleanly into a precise white technical wireframe based on Reference Image 4. Perform a controlled vertical camera scan through the vehicle. Reveal plausible structural and internal system detail without floating labels, artificial interfaces, or invented components. The visualization resembles a professional engineering review, not a hologram. The transition must also look natural when played backward.

9.4–11.2 seconds — TEAM INTEGRATION

The technical layers close and reassemble into the complete physical rocket. Transition into a wide, controlled, low-key shot of several team members working around Koeia. Show partial identities only: hands, shoulders, profiles, and figures viewed from behind. Include authentic Puerto Rican patches or a small real flag detail from the references, visible but never dominant. Keep the left and right sides dark and visually quiet for sponsor logos.

11.2–12.8 seconds — FINAL CHECK

Show a sequence of precise final actions: closing a compartment, checking a connection, confirming alignment, and a subtle visual acknowledgment between two team members. Use restrained camera acceleration and match cuts between similar shapes. Keep the background dark and low-detail so website social-media cards remain readable.

12.8–15.0 seconds — LAUNCH

Transition to the real launch environment from Reference Image 8 and Reference Video 1. Show Koeia upright and ready, followed by a controlled ignition and physically believable vertical ascent. Match the real vehicle scale, launch behavior, daylight, smoke density, and environment. Do not exaggerate the flame or speed. As Koeia rises, its smoke fills the frame and gradually becomes a clean dark fade, creating a seamless transition into the website's final team photograph and call to action.

CAMERA AND IMAGE LANGUAGE

Premium cinema-camera realism. Natural perspective and physically plausible scale. 50 mm lens for full-vehicle shots. 85–100 mm macro lens for inspection details. Slow motorized dolly movement. Maximum 10–15 degree orbital movement. Straight vertical lines. Stable horizon. Moderate depth of field. Low motion blur for frame-by-frame scroll control. Black and graphite environment. Cool white inspection lighting. Restrained violet edge light. Slightly warmer, natural workshop lighting for the human scenes. Realistic metal, composite, fabric, soil, smoke, and skin textures. Professional color grading with deep blacks, platinum highlights, and controlled violet accents.

STRICT EXCLUSIONS

No generated text, numbers, labels, captions, sponsor logos, or interface graphics. Do not alter or misspell DRACO markings. Do not add extra fins, windows, engines, antennas, weapons, or fictional components. No futuristic hangar. No spacecraft interior. No astronauts. No military imagery. No floating holograms. No neon interface. No excessive purple glow. No decorative sparks. No unexplained welding. No robotic assembly arms. No dramatic hero poses. No people looking at the camera. No distorted hands or tools. No changing uniforms between shots. No artificial flag designs. No exaggerated launch plume. No impossible camera movement. No chaotic cuts. No fantasy or science-fiction atmosphere.

The final result must communicate: a disciplined Puerto Rican engineering team integrates real people, real processes, and a real flight vehicle to accomplish a serious aerospace mission.
```

## 9. Generation workflow

1. Upload the nine references in the fixed order above.
2. Generate at least three exploratory variants at 720p.
3. Reject any variant with geometry drift, additional fins, unstable markings,
   malformed hands, fictional tools, implausible procedures, or poor reverse
   motion.
4. Select the variant with the strongest Koeia identity and cleanest visual
   holds; spectacle is a secondary criterion.
5. Generate the approved direction at 1080p.
6. Strip audio because the website serves background video muted.
7. Create an H.264 MP4 with `faststart`, a poster frame, and a mobile-specific
   adaptation. Raw generated masters remain outside the repository.

## 10. Website integration design

- The video becomes the pinned stage's visual base; it does not replace the
  HTML scene overlays.
- GSAP ScrollTrigger maps normalized Home progress to `video.currentTime`.
- Scene timing uses the storyboard timecodes as named scroll stops.
- Hero, About, metrics, rockets, divisions, sponsors, and Follow Us retain
  their existing links and content sources.
- The four earlier-vehicle renders in `public/images/home/scene3/rockets/`
  remain HTML image layers during the Rocket history stop; Seedance does not
  recreate them.
- Sponsor logos and Instagram embeds remain live HTML above the film.
- The final smoke-to-black frame crossfades into the existing real team photo.
- Desktop and mobile select separate encodes of the same approved sequence.
- Reduced-motion users receive a poster-led stacked experience with no scrubbed
  playback.
- Fallback order remains video → poster image → polished DRACO placeholder.

## 11. Acceptance criteria

### Identity and accuracy

- Koeia's nose, body proportions, fin count, fin geometry, and primary finish
  match the references in every hold frame.
- No invented technical claims, labels, components, uniforms, flags, or logos.
- Human activity is plausible and safe.

### Visual quality

- The film reads as professional aerospace engineering within two seconds.
- At least one stable, legible composition exists for every Home overlay.
- Transitions remain coherent when the film is scrubbed backward.
- Violet remains an accent; black, graphite, white, and platinum dominate.

### Responsive behavior

- Essential action remains understandable at 16:9 and in the mobile version.
- Mobile text and CTAs do not cover the key hands, components, or vehicle
  details.
- Sponsor logos and Instagram cards retain readable contrast.

### Performance and accessibility

- Video is muted, `playsInline`, H.264 MP4, and optimized for progressive
  playback.
- A poster is available before video readiness and when playback fails.
- Reduced-motion mode does not scrub or autoplay the generated film.
- Home performance is measured before and after integration; the film is not
  accepted if it creates an avoidable regression in the critical loading path.

## 12. Non-goals

- Rewriting Home copy or navigation.
- Baking website typography, metrics, sponsor logos, social posts, or CTAs into
  the video.
- Replacing the final real team photograph with generated people.
- Adding fictional aerospace capabilities or mission results.
- Deploying raw `.mov` or uncompressed generation masters.
- Changing the existing Next.js, Tailwind, GSAP, or data architecture.
