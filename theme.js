// Dark by default; the visitor can choose the light palette in the masthead's theme menu, remembered on this browser.
// Also the masthead's two menus: one open at a time, closed on focus leaving, a click elsewhere or Escape.
(() => {
  const key = "trestle-theme";
  const root = document.documentElement;
  let light = false;
  const apply = () => {
    if (light) root.dataset.theme = "light"; else delete root.dataset.theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", light ? "#F2F6FB" : "#0C2340");
    const menu = document.querySelector(".theme-menu");
    if (!menu) return;
    const chosen = light ? "light" : "dark";
    let name = "";
    for (const b of menu.querySelectorAll("button[value]")) {
      b.setAttribute("aria-pressed", String(b.value === chosen));
      if (b.value === chosen) name = b.textContent;
    }
    const summary = menu.querySelector("summary");
    const label = summary.getAttribute("aria-label");
    summary.setAttribute("aria-label", label.slice(0, label.lastIndexOf(" ") + 1) + name);
  };
  try { light = localStorage.getItem(key) === "light"; } catch {}
  apply();
  document.addEventListener("DOMContentLoaded", () => {
    const menus = [...document.querySelectorAll(".masthead details.dropdown")];
    const close = except => menus.forEach(m => { if (m !== except) m.open = false; });
    menus.forEach(m => {
      // Opened before this ran (in flow): close it unless it holds focus, so it never overlays a focused link.
      if (m.open && !m.contains(document.activeElement)) m.open = false;
      m.classList.add("enhanced");
      m.addEventListener("toggle", () => { if (m.open) close(m); });
    });
    document.addEventListener("focusin", e => close(e.target.closest("details.dropdown")));
    document.addEventListener("click", e => { if (!e.target.closest?.("details.dropdown")) close(); });
    document.addEventListener("keydown", e => {
      const open = menus.find(m => m.open);
      if (e.key !== "Escape" || !open) return;
      open.open = false;
      open.querySelector("summary").focus();
    });
    const menu = document.querySelector(".theme-menu");
    if (!menu) return;
    menu.hidden = false;
    apply();
    menu.addEventListener("click", e => {
      const b = e.target.closest("button[value]");
      if (!b) return;
      light = b.value === "light";
      apply();
      try { if (light) localStorage.setItem(key, "light"); else localStorage.removeItem(key); } catch {}
      menu.open = false;
      menu.querySelector("summary").focus();
    });
  });
})();
