# Trestle Designer website

Static site for [Trestle Designer](https://stephanedelcroix.github.io/trestle/), served by GitHub Pages from `main`.

- `index.html`, `support.html`, `privacy.html`, `styles.css` — no build step, no scripts.
- Theme: the app's **Blueprint** palette, dark appearance; screenshots are taken in Blueprint light so they stand out.
- Drawings are rendered from a real design (`examples/table-sam.trestle`) by `eng/site-art.cs` in the app repository:
  `dotnet run eng/site-art.cs -- <folder> [design.trestle]`. Copy `leg-a.svg` to `img/`, `explode-*.svg` to
  `img/explode/`, and inline the hero with `python3 tools/inline_hero.py <folder>/iso.svg` (its lines are drawn on load).
- The knot section scrubs through the explode frames while it scrolls by (`site.js`); with reduced motion it shows the
  exploded view, still.
- Fonts are self-hosted (see `fonts/README.md`); the site makes no third-party requests.

Support requests and beta invites: [issues](https://github.com/StephaneDelcroix/trestle/issues).
