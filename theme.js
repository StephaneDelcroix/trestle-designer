// Dark by default; the visitor can turn the light palette on (the masthead's button), remembered on this browser.
(() => {
  const key = "trestle-theme";
  const root = document.documentElement;
  const apply = light => {
    if (light) root.dataset.theme = "light"; else delete root.dataset.theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", light ? "#F2F6FB" : "#0C2340");
    const button = document.querySelector(".theme-toggle");
    button?.setAttribute("aria-pressed", String(light));
  };
  let light = false;
  try { light = localStorage.getItem(key) === "light"; } catch {}
  apply(light);
  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector(".theme-toggle");
    if (!button) return;
    button.hidden = false;
    apply(light);
    button.addEventListener("click", () => {
      light = !light;
      apply(light);
      try { if (light) localStorage.setItem(key, "light"); else localStorage.removeItem(key); } catch {}
    });
  });
})();
