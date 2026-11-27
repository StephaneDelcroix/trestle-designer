# Trestle Designer website

Static site for [Trestle Designer](https://stephanedelcroix.github.io/trestle/), served by GitHub Pages from `main`.

- `index.html`, `support.html`, `privacy.html`, `styles.css` — no build step, no scripts.
- Theme: the app's **Blueprint** palette, dark appearance; screenshots are taken in Blueprint light so they stand out.
- Drawings in `img/*.svg` are rendered from the real model by `eng/site-art.cs` in the app repository
  (`dotnet run eng/site-art.cs -- <folder>`). The hero is inlined with `python3 tools/inline_hero.py <folder>/iso.svg`
  so its lines can be drawn on load (disabled when the visitor prefers reduced motion).
- Fonts are self-hosted (see `fonts/README.md`); the site makes no third-party requests.

Support requests and beta invites: [issues](https://github.com/StephaneDelcroix/trestle/issues).
