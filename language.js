// First visit: the page in the browser's language, if the site has it. Once a language is known (the first visit's,
// or the one the visitor picked in the language menu) the site never redirects again.
(() => {
  const key = "trestle-language";
  const site = document.documentElement.lang.split("-")[0];
  const links = [...document.querySelectorAll('link[rel="alternate"][hreflang]')].filter(l => l.hreflang !== "x-default");
  const local = href => new URL(href.replace("https://stephanedelcroix.github.io/trestle-designer/", ""), document.baseURI);
  let stored = null;
  try { stored = localStorage.getItem(key); } catch { return; }
  document.addEventListener("click", e => {
    const a = e.target.closest?.(".language a[lang]");
    if (a) try { localStorage.setItem(key, a.lang.split("-")[0]); } catch {}
  });
  if (stored) return;
  const offered = links.map(l => l.hreflang.split("-")[0]);
  const wanted = (navigator.languages?.length ? navigator.languages : [navigator.language || "en"])
    .map(l => l.toLowerCase().split("-")[0]).find(l => offered.includes(l)) || "en";
  try { localStorage.setItem(key, wanted); } catch {}
  let fromSite = false;
  try { fromSite = !!document.referrer && new URL(document.referrer).origin === location.origin; } catch {}
  if (wanted === site || fromSite) return;
  const target = links.find(l => l.hreflang.split("-")[0] === wanted);
  if (target) location.replace(local(target.href).href + location.hash);
})();
