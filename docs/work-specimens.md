# Work section

Covers are the project's **own footage or a real screen**, filling the frame
(`cover` in `data/project-art.ts`: source, focal point, zoom). No drawn mock
panels, gradients or patterns: that earlier "specimen" treatment read as generic,
as did the marketing posters, WebGL shaders and tilt/glow before it.

- **Lead cards** (`leadCount` in `data/portfolio-projects.ts`, two to a row): one
  sentence underneath. They are unveiled from the foot as they are reached.
- **Index** for the rest: a line each. Hover or keyboard focus uncovers the screen;
  on phones it is a thumbnail.
- **One hover everywhere:** the picture scales to 1.035 over 1.2 s.

Looked at for direction, nothing copied: [Clay](https://clay.global/work),
[Instrument](https://www.instrument.com/work), [Pentagram](https://www.pentagram.com/work),
[Rauno Freiberg](https://rauno.me/craft), [Metalab](https://www.metalab.com/work),
[Locomotive](https://locomotive.ca/en/work).

## Case-study screenshots

Interface captures inside case studies come from local runs of the project
repositories:

```bash
# Clone repositories into demonstrators/ (gitignored) and capture, then:
node scripts/marketing/prepare.mjs   # crop + convert into scripts/marketing/captures/
node scripts/marketing/covers.mjs    # publish the reworked-UI covers
```

## Capture sources per project

| Project | Inside the frame | How it was captured |
| --- | --- | --- |
| city-3d | Flights over the city block, Barn and garden; a sped-up upload | Rendered from the project's own viewer, stepped frame by frame on a virtual clock. The points half of the cover is the same model with splats capped at 2 px. Scenes: MatrixCity (CC BY-NC 4.0), Tanks and Temples Barn (CC BY 4.0), Mip-NeRF 360 garden |
| Handpick | App Store screenshots | `Marketing/AppStore/final/01–03` in the handpick repo, phone crops; the cover sets two of them on one plate |
| Splendor | Reworked home page; real four-player game | Local build of the repo; four browser sessions joined one lobby, board state set through the repo's test-state endpoint |
| AlgoExplorer | Four lessons at double speed; a walkthrough; topic, lesson and problem pages | Recorded from https://algo-explorer.vercel.app in Chrome, stepped frame by frame on a virtual clock |
| SimpleDB | `BufferPool.getPage` | Source excerpt from the repository, lines 75–91 |
| PetClinic / DevOps | Grafana, SonarQube | Screenshots committed in the repo's `screenshots/`, bookmarks bar cropped out |
| 333gle | Search results; `HttpServer.cc` accept loop | Existing capture; source excerpt from the repository |
| xv6 | Shell session | Existing capture (not a new test run) |
| Coding Practice | Reworked problem list; Two Sum workspace | Local build, bundled problem data |
| Poreia | Three days in Kyoto | Local production build recorded in Chrome at 1440×900 with map loading pauses trimmed. The sample is hand-authored. The itinerary, map, move and budget controls run in the app. Stills at 390×844 show mobile layouts. Map © OpenStreetMap contributors. Unsplash photo sources in `public/project-media/poreia/credits.txt`. |
| physics-anything | The tracked rubber ball; the live page | The clip is the Blender render from the project (`assets/source/ball-rendered.webm`) with the measured path drawn over it by its `scripts/readme-media.mjs` stage. The case study embeds the live GitHub Pages site |
| Tartan Tickets | Events page with the Scotty panel | Prebuilt frontend bundle served locally with no backend, so the event list is empty |
| Companion | A walk through the web demo’s 3D home; its lamps; a tour; the reading nook through the seasons | The home, lamps and tour are recorded from https://companion-eight-zeta.vercel.app in Chrome at 1280×800, stepped frame by frame on a virtual clock, with the controls hidden in the first two. The house is modelled in Blender with Poly Haven CC0 models and textures. The reading nook clip and the scan and stages stills come from an earlier local build; the keepsakes are image-model renders made into reliefs. |
| MotionSense | Synchronized 3D playback of a deep squat with and without the G1 | Recorded from the app on subject S4. See public/project-media/motion-sense-credits.txt |

For a local Poreia preview, set `NEXT_PUBLIC_POREIA_URL` to the app’s full `/demo` URL when building the portfolio. Without it, the live link opens the hosted Kyoto sample at `/demo`. Deploy the Poreia app update before publishing the case study.

## UI reworks

Five project UIs were restyled with patterns adapted from
[Aceternity UI](https://ui.aceternity.com/) (Spotlight, Background Beams,
Lamp, Hero Highlight, Card Spotlight, Moving Border, 3D Card). The changes were
made in local clones and captured from running builds. They are not pushed to
the project repositories; each is saved as a patch against that repository's
default branch:

| Repository | Patch | What changed |
| --- | --- | --- |
| algo-explorer | `docs/reworks/algo-explorer.patch` | Aurora dark theme for version one; replaced by the 2026 rebuild, so the patch no longer applies |
| splendor | `docs/reworks/splendor.patch` | Gold lamp hero with floating gem tokens, 3D hand of real card art, moving-border CTA |
| leetcode-clone | `docs/reworks/leetcode-clone.patch` | Background-beams hero, difficulty bento, topic marquee, pill difficulty rows, offline problem fallback |
| cypress | `docs/reworks/cypress.patch` | Hero highlight with cursor-lit dot grid, honest feature list, scroll-flattening 3D product frame |
| cliphop | `docs/reworks/cliphop.patch` | Night theme with aurora backdrop and rotating neon ring around videos |

Apply one with `git apply docs/reworks/<repo>.patch` inside that repository.
