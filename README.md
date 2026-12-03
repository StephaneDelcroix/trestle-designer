# Trestle Designer website

Static site for [Trestle Designer](https://stephanedelcroix.github.io/trestle-designer/), served by GitHub Pages from `main`.

- `index.html`, `features.html`, `example.html` (dining table), `releases.html`, `support.html`, `privacy.html`,
  their versions in `fr/`, `de/`, `es/`, `it/`, `nl/` and `pt/` (Brazilian Portuguese, `lang="pt-BR"`), `styles.css`,
  `site.js` (the scroll-driven explode), `language.js` (the first visit's language) — no build step.
- Keep every language's page in step with the English one, and update the copy in all of them together. The French
  pages are written by hand; the other languages are translated from the English and await a native review (see the app
  repository's `docs/localization/README.md`). Each page's `og:locale`, `hreflang` alternates, `language.js` line and
  language menu (`<nav class="language">`, in the masthead's language dropdown) list the languages that page exists
  in.
- Language: on a visitor's first page, `language.js` opens the page in the first of the browser's languages the site
  has (else English) and remembers it (`localStorage` `trestle-language`); choosing a language in the menu replaces it.
  It never redirects a link followed within the site, so a page chosen stays shown.
- Theme: the app's **Blueprint** palette, dark by default whatever the system's appearance; the masthead's theme
  dropdown (`theme.js`, beside the language dropdown; the app's words for Theme, Dark and Light) turns Blueprint light
  on, remembered on that browser (`localStorage` `trestle-theme`). Both dropdowns are `<details>` menus: the language
  one works without JavaScript (opening in the page flow so it cannot cover navigation); the theme one shows only
  with it. Enhanced menus close when focus leaves them, on Escape or a click elsewhere.
  The hero, the drawings and the 3D pictures keep their dark panel in both.
  Screenshots are taken in Blueprint light so they stand out.
- Fonts are self-hosted (see `fonts/README.md`); the site makes no third-party requests.

## Structure

Each page has one job, and each fact lives on one page; other pages link to it instead of repeating it.

- **Home** (`index.html`): what the app is (hero, title block, the knot), **everything it gives you** (3D model,
  assembly plan, leg templates, cutting list, and their exports), a teaser for the example, and **Get the beta**
  (version, requirements, languages, how to join the private beta by email, the one row of Mac, iPad and iPhone
  screenshots).
- **Features**: every design choice with its drawing, presets and settings, and how designs are kept (files,
  designs folder, iCloud Drive, the `.trestle` format).
- **Example**: the dining table, from its spec table (the only place for its dimensions) to its downloads.
- **Assembling** (`assembling.html`): how the legs go together: the order the app gives, the Assembly Steps PDF and
  Assemble in the 3D view (its video, `img/assembly/`, made by the app repository's `eng/site-assembly.sh`), the
  workshop tips and a model to print first. Linked from the home page's 3D model, the example's print files and
  Support.
- **Releases**: generated release notes. **Support**: how to report a problem, check before you cut, and the
  questions that are about something going wrong. **Privacy**.

Menu: Features, Example, Support, Get the beta. Footer: Releases, Support, Privacy. Each screenshot appears once.

Support requests: [issues](https://github.com/StephaneDelcroix/trestle-designer/issues).

## Joining the beta

The beta is private. People join by email: the **Get the beta** section of each homepage (`index.html`,
`fr/index.html`) asks them to write to an iCloud Hide My Email alias with their name, their devices and the email of
the Apple Account to invite, and the owner adds them as TestFlight testers by hand. That section is the only place for
the address: every other page links to it (`./#get`). The privacy page (`privacy.html`, `fr/privacy.html`) says what
happens to those emails.

To keep the address away from scrapers, it is not written whole in the HTML: a small inline script after the
`beta-mail` placeholder joins its parts into a `mailto:` link with a subject and a body listing what to include
(in the page's language), and a `<noscript>` fallback spells it out with "at" and "dot". Change the address, subject
and body in both homepages together.

### Public TestFlight link (possible later option)

TestFlight can also give a public link. If the owner switches to it, replace the `beta-soon` paragraph, its script and
the paragraph after it under the `<!-- testflight -->` comment in both homepages with the button the comment shows,
update the sentence above it and the privacy pages.

## Regenerating the pictures

**For every new version of the app**, from the app repository with the Debug Mac app running:
`./eng/update-website.sh "<version>"` (the version in the release notes, such as `"0.4.0"`). It regenerates the pictures and fills every locale's homepage
(`index.html` and `<code>/index.html`): the inlined hero drawing, title-block facts (`data-fact` cells) in each page's
language, and version. It also fills every locale's releases page, then commits and pushes.
`publish-testflight.sh` runs it after each upload. The individual picture-generation steps are below; use the
updater to fill the homepages rather than editing their generated content by hand.

The home-page drawings and feature illustrations show `examples/five-legs.trestle` in the app repository (private): **5 legs in oiled oak, regular base,
696 × 684 × 800 mm overall, knot at 450 mm, 70 × 70 mm square-edged, pinwheel notches, 1019 mm legs** (the "Long" preset,
edited). Change the design there and rerun the updater. It also copies that design to
`downloads/five-leg-trestle.trestle`, which the home page's title block offers as a download.

**Drawings** (Blueprint dark drawing palette, from the model, no app needed). The drawings with words come in each
language of the site: the other languages' pages show the `-<code>` files (`img/leg-a-fr.svg`,
`img/dining-table/*-de.svg`). In the
app repository:

```sh
dotnet run eng/site-art.cs -- /tmp/site-art            # optional 2nd argument: another .trestle file
cp /tmp/site-art/leg-a*.svg img/                        # the whole leg, from its leg sheet: leg-a.svg, leg-a-fr.svg
cp /tmp/site-art/explode-*.svg img/explode/             # 24 frames, smoothstep from assembled to apart (ExplodeOffsets 2.0)
```

**Features drawings** (`img/features/`: one small drawing per design choice on the features page, from the app's
default sawhorse, no app needed). In the app repository:

```sh
dotnet run eng/site-features.cs -- /tmp/site-features
cp /tmp/site-features/*.svg img/features/
```

**Screenshots** (Blueprint *light*, the design's oiled oak, Model / Assembly / Cutting List tabs, window 1326 × 753 pt, WebP 1600 px q82).
With the Debug Mac app running, in the app repository:

```sh
./eng/site-screenshots.sh ~/Projects/trestle-site/img
```

It shows the design as "Five-leg trestle" in Blueprint light, captures the three tabs in English, then again in each other language
(French "Tréteau à cinq pieds", `fr-model.webp`, `fr-assembly.webp`, `fr-cuts.webp`; `de-…`, `es-…`…), then puts your
design, settings and window back. `eng/site-screenshots-ios.sh` takes the iPhone and iPad ones the same way on simulators. Each language's pages
use its `<code>-` screenshots.

## Dining table example

`example.html` uses the owner's saved dining table geometry, not a preset. The base is four 80 × 80 × 3 mm steel tubes,
695 mm high with an overall footprint of approximately 1800 × 750 mm, two leg types and a knot at 347.5 mm.
Its complete-table rendition adds four 295 × 135 × 5 mm
steel plates on top of the legs, a centred 2400 × 1050 × 40 mm oak top of six glued planks on the plates, and black paint. The resulting
table is 740 mm high.

The repeatable generator belongs in the **private app repository** (`eng/site-dining-table.cs`); no app source belongs
here. Generated imagery goes in `img/dining-table/`, and public design, CAD, PDF, STL and cutting-list files go in
`downloads/dining-table/`. The ZIP contains the same downloadable workshop package. Regenerate all of them together
when the example changes; do not edit drawings, dimensions or export files by hand. Check the output for private
metadata before publishing.

With the generator in the app checkout, run:

```sh
dotnet run -p:ReleaseBuild=true eng/site-dining-table.cs -- /tmp/dining-table
```

It reads `examples/dining-table.trestle` in the app repository; `-p:ReleaseBuild=true` keeps the sheets' title blocks
at the released version instead of a development build stamp. Copy the generated SVGs and WebP to `img/dining-table/`
(the drawings with words come twice: `-<code>` before the extension for the other languages),
and the files listed under `downloads` in the generated `dining-table-facts.json` to `downloads/dining-table/`
(remove any others). The example's data is independent of the five-leg home page and its release updater.

The `.trestle`, drawings and base models describe the base, not the tabletop or its attachment. A separate complete-table
STL visualization adds plain plate and plank boxes. All 3D models represent solid leg envelopes rather than hollow tube
walls or welds; the assembled STL meshes are not single watertight solids. Keep these distinctions visible on the page.
The command also renders the knot close-up with the app's Metal renderer (`eng/render-3d`, macOS only), viewed from
above with the tabletop omitted.
The "Work in progress" photos (`img/dining-table/timber-*.webp`, `scale-model-*.webp`) are the owner's photos, not generated: resize them to
WebP with `cwebp -metadata none` and check that no EXIF, GPS or XMP data remains.
The `.trestle` file carries its material (black steel tube, 3 mm wall): opening it restores it.
The app warns about this design's 65.6° inclination from vertical; keep that warning alongside the example. Its notches
are half the tube (40 mm). The page's tipping loads are calculated from the design's feet and
weights, not tested on the built table.

## Releases

Release notes come from `RELEASES.md` and `RELEASES.<code>.md` in the app repository. Its `eng/update-website.sh` fills
every language's `releases.html` between `<!-- release-notes -->` and `<!-- /release-notes -->`,
choosing the language from the page's
`<html lang>` attribute. Do not edit that region by hand; keep site-specific content outside the markers.
The newest version shows in full; each older one is a `<details>` whose summary gives its version, name and date
(`.release-past` in `styles.css`). A link to a version (`releases.html#release-0-5-0`, as the app's About opens)
lands on it and opens it, without JavaScript: its anchor is inside the `<details>`, at its top.
The region is empty until the updater fills it. Do not infer a release date from a source
commit or publish internal deployment details.
