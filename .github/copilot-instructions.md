# Trestle Designer website — instructions for coding agents

This repository (`StephaneDelcroix/trestle-designer`, **public**) is the website of the Trestle Designer app:
https://stephanedelcroix.github.io/trestle-designer/, served by GitHub Pages from `main` (live about a minute after a
push). Its issues are the app's public support channel. The app's source is in the private
repository `StephaneDelcroix/trestle-designer-src` (local `~/Projects/trestle-designer`), whose
`.github/copilot-instructions.md` describes the whole project; read it for anything about the app.

## Rules

- **Public repository.** Nothing private goes here: no source code of the app, no signing or team details, device
  identifiers, internal URLs, or personal data. Never ask visitors for an email address.
- **Pictures and facts come from the app, never by hand.** For every new app version, run
  `./eng/update-website.sh "<version> (<build>)"` in the app repository (with the Debug Mac app running);
  `publish-testflight.sh` runs it after each upload. It regenerates and overwrites:
  `img/leg-a.svg`, `img/explode/explode-*.svg` (24 frames), the inlined hero drawing, localized `data-fact` cells
  (title block) and version in every locale's homepage (`index.html`, `fr/index.html`), release notes in every
  locale's releases page (`releases.html`, `fr/releases.html`) with each version's trestle (`img/releases/`,
  `downloads/releases/`), the Mac, iPhone and iPad screenshots (`img/*.webp`, French ones `img/fr-*.webp`),
  `img/favicon.svg`, `img/apple-touch-icon.png` and `downloads/five-leg-trestle.trestle`. Don't edit
  those by hand; change the generators in the app repository (`eng/site-art.cs`, `eng/site-screenshots.sh`,
  `eng/app-icon.cs`, `eng/update-website.sh`).
- When the app changes what it does or looks like, update the text too (features, requirements, support answers), then
  look at the live page before calling it done.
- Every page links to `img/favicon.svg` and `img/apple-touch-icon.png`; keep new pages consistent with the others.
- Each fact, explanation and screenshot lives on one page (README, "Structure"); link to it rather than repeating it.

## Design (keep it)

- The app's **Blueprint** palette, dark: CSS custom properties at the top of `styles.css` (`--night`, `--paper`,
  `--ink`, `--hidden`, `--construction`, `--dimension`, `--notch` — the one warm colour). Screenshots are Blueprint
  *light* with the design's material (oiled oak) so they stand out.
- Type: **Osifont** (ISO 3098 technical lettering) for drafting elements and headings, **Atkinson Hyperlegible Next**
  for text; both self-hosted in `fonts/` (licences in `fonts/README.md`). The site makes no third-party requests.
- Hero: title top-aligned, the isometric drawing draws itself in; the title block sits under the text, next to the
  drawing. One scroll-driven animation (`site.js`): the knot explodes as you scroll. Motion only under
  `prefers-reduced-motion: no-preference`.
- No build step: `index.html`, `features.html`, `example.html`, `releases.html`, `support.html`, `privacy.html`,
  their French versions in `fr/`, `styles.css`, `site.js`. Keep each locale pair's copy and language links in sync.
- Sample design everywhere: `examples/five-legs.trestle` in the app repository (5 legs in oiled oak, 696 × 684 × 800 mm,
  knot at 450 mm, 70 × 70 mm dévers).
- No claims like "no screws or glue". The caption of the explode animation does not say "scroll".

## Checking

- Preview locally: `python3 -m http.server -d ~/Projects/trestle-site 8000`, then open http://localhost:8000/.
  For narrow layouts, load the page in an iframe of the target width (headless Edge misreports small viewports).
- After pushing: `curl -s -o /dev/null -w "%{http_code}" https://stephanedelcroix.github.io/trestle-designer/` and look
  at the page.

## Joining the beta

The beta is private: people email an iCloud Hide My Email alias and the owner adds them as TestFlight testers by
hand. The "Get the beta" section of `index.html` and `fr/index.html` is the only place for the address (other pages
link to `./#get`); never write it whole in the HTML (an inline script builds the `mailto:`). A public TestFlight link
is a possible later option. See the README › Joining the beta.

## Reports from the app

`.github/ISSUE_TEMPLATE/report.yml` (label `report`) is the form the app's Report an Issue command opens, filled in
through the URL: `template=report.yml`, `title`, and the field ids `description` and `system`. Those ids are the app's
(`IssueReport.NewIssueUrl` in the app repository): rename them in both repositories at once. The user attaches the zip
the app saved (design, everything Export Everything writes, system details) in the `report` field. Issues are public.

`.github/ISSUE_TEMPLATE/suggestion.yml` (label `suggestion`) is the form the app's Suggest an Improvement command opens:
`template=suggestion.yml`, `title` and the field id `system` (`Suggestion.NewIssueUrl` in the app repository; same rule
for renaming). No zip: the user describes the idea and may attach pictures or a zipped design.
