# Trestle Designer website

Static site for [Trestle Designer](https://stephanedelcroix.github.io/trestle-designer/), served by GitHub Pages from `main`.

- `index.html`, `support.html`, `privacy.html`, `styles.css`, `site.js` (the scroll-driven explode) — no build step.
- Theme: the app's **Blueprint** palette, dark appearance; screenshots are taken in Blueprint light so they stand out.
- Fonts are self-hosted (see `fonts/README.md`); the site makes no third-party requests.

Support requests and beta invites: [issues](https://github.com/StephaneDelcroix/trestle-designer/issues).

## Regenerating the pictures

**For every new version of the app**, from the app repository with the Debug Mac app running:
`./eng/update-website.sh "0.3.0 (52)"`. It does everything below, fills the title block (`data-fact` cells) and the
version, then commits and pushes. `publish-testflight.sh` runs it after each upload. The steps, by hand:

Everything shows one design, `examples/five-legs.trestle` in the app repository (private): **5 legs, regular base,
696 × 684 × 800 mm overall, knot at 450 mm, 70 × 70 mm dévers, pinwheel notches, 1019 mm legs** (the "Long" preset,
edited). Change the design there and redo both steps, then update the title block in `index.html` with the values
`site-art.cs` prints.

**Drawings** (Blueprint dark drawing palette, from the model, no app needed). In the app repository:

```sh
dotnet run eng/site-art.cs -- /tmp/site-art            # optional 2nd argument: another .trestle file
cp /tmp/site-art/leg-a.svg img/                         # leg development (template)
cp /tmp/site-art/explode-*.svg img/explode/             # 24 frames, smoothstep from assembled to apart (ExplodeOffsets 2.0)
python3 tools/inline_hero.py /tmp/site-art/iso.svg      # hero: iso view with hidden lines, inlined for the draw-in
```

**Screenshots** (Blueprint *light*, Wood, Model / Assembly / Cutting List tabs, window 1326 × 753 pt, WebP 1600 px q82).
With the Debug Mac app running, in the app repository:

```sh
./eng/site-screenshots.sh ~/Projects/trestle-site/img
```

It opens the design as "Five-leg trestle", switches the theme and material, captures the three tabs, then puts your
design (Undo), theme, appearance and material back.
