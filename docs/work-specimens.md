# Work specimens

The Work index and case-study heroes use **specimens**, not posters: one
surface per project holding a single object made from that project's own
material (`components/specimens/Specimen.tsx`, `app/specimens.css`). Each has
one hover gesture — the photo is
swiped away with a DELETE stamp, the card hand fans, the A* path draws itself,
a buffer page gets evicted, pipeline stages pop, the Two Sum cases pass. Cloud has no gesture: its
hero is a plain title over the providers' own service icons.

Sources are listed in `data/project-meta.ts` and shown under each case-study
hero. Real imagery comes from Handpick's CC0 demo library, Splendor's card art,
and crops of existing captures; `scripts/specimens/assets.mjs` rebuilds them
into `public/project-media/specimens/`.

Surfaces are layered CSS, not flat colour: `--sp-bg` sets how the ground is lit
and `--sp-pattern` what it is made of (departure-board flaps, card-back felt,
ledger rows, blueprint, scanlines). The pattern sits quietly across
the card and shows at full strength in a pool of light around the pointer. The
rounded stages, tight grid and pointer-lit field take their cue from
[bencho.dev](https://bencho.dev/); no code or assets were copied from it.

The earlier marketing-poster, WebGL-shader and tilt/glow treatment was removed
because it read as generic.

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
| Handpick | App Store screenshots | `Marketing/AppStore/final/01–03` in the handpick repo, phone crops |
| Splendor | Reworked home page; real four-player game | Local build of the repo; four browser sessions joined one lobby, board state set through the repo's test-state endpoint |
| AlgoExplorer | Reworked explore page; A* run with the tutor panel | Local build, A* played to completion |
| SimpleDB | `BufferPool.getPage` | Source excerpt from the repository, lines 75–91 |
| PetClinic / DevOps | Grafana, SonarQube | Screenshots committed in the repo's `screenshots/`, bookmarks bar cropped out |
| 333gle | Search results; `HttpServer.cc` accept loop | Existing capture; source excerpt from the repository |
| xv6 | Shell session | Existing capture (not a new test run) |
| Cypress | Reworked landing page | Local build with placeholder Supabase settings |
| Coding Practice | Reworked problem list; Two Sum workspace | Local build, bundled problem data |
| ClipHop | Reworked feed | Local build reading the project's public Sanity dataset |
| Poreia | Three days in Kyoto | Local production build recorded in Chrome at 1440×900 with map loading pauses trimmed. The sample is hand-authored. The itinerary, map, move and budget controls run in the app. Stills at 390×844 show mobile layouts. Map © OpenStreetMap contributors. Unsplash photo sources in `public/project-media/poreia/credits.txt`. |
| physics-anything | The rubber ball’s measured path and a notice landing on the same curve | Live HTML and CSS. The curve is copied from `physics-anything materials ball --on card --ms 1400`. The agent replay is the project’s own page (`#demo` in `materials.html`), stepped frame by frame on a virtual clock at 1280×800; the other two clips are scenes from its `scripts/readme-media.mjs` at the same size. The filmed ball is a Blender render, labelled as such |
| Tartan Tickets | Events page with the Scotty panel | Prebuilt frontend bundle served locally with no backend, so the event list is empty |
| Companion | The web demo’s reading nook through the seasons | Recorded from a local build of the redesigned web app at 1440×900, cycling winter, spring, summer and autumn at sunset with the room’s controls hidden. The nook is modelled in Blender; the keepsakes are image-model renders made into reliefs. The case study’s tour and stills come from the same local build. |
| MotionSense | MSA G1 SCBA and a measured change in hip range | [MSA’s G1 SCBA product photo](https://news.msasafety.com/multimedia?cat=2749), multiply-blended into the card, beside subject S4’s deep-squat hip range from the project’s test trials (126.9° in pants and boots, 101.8° with the G1). Live HTML, no video. See public/project-media/motion-sense-credits.txt |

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
| algo-explorer | `docs/reworks/algo-explorer.patch` | Aurora dark theme, spotlight + meteor hero, glowing category cards, luminous pathfinding grid |
| splendor | `docs/reworks/splendor.patch` | Gold lamp hero with floating gem tokens, 3D hand of real card art, moving-border CTA |
| leetcode-clone | `docs/reworks/leetcode-clone.patch` | Background-beams hero, difficulty bento, topic marquee, pill difficulty rows, offline problem fallback |
| cypress | `docs/reworks/cypress.patch` | Hero highlight with cursor-lit dot grid, honest feature list, scroll-flattening 3D product frame |
| cliphop | `docs/reworks/cliphop.patch` | Night theme with aurora backdrop and rotating neon ring around videos |

Apply one with `git apply docs/reworks/<repo>.patch` inside that repository.
