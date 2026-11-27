// Explode the knot while its section scrolls by: shows the frame matching the scroll position.
(() => {
  const scrub = document.querySelector(".scrub");
  const stage = scrub?.querySelector(".stage");
  const frames = stage ? [...stage.querySelectorAll("img")] : [];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  if (frames.length < 2) return;
  document.documentElement.classList.add("js");
  let shown = 0, queued = false;
  const show = i => {
    if (i === shown) return;
    frames[shown].classList.remove("on");
    frames[i].classList.add("on");
    shown = i;
  };
  const update = () => {
    queued = false;
    if (reduce.matches) return show(frames.length - 1);   // no scrubbing: the exploded view, notches visible
    // 0 when the drawing pins, 1 when it lets go
    const r = scrub.getBoundingClientRect();
    const pin = parseFloat(getComputedStyle(stage).top) || 0;
    const t = Math.min(1, Math.max(0, (pin - r.top) / Math.max(1, r.height - stage.offsetHeight)));
    show(Math.round(t * (frames.length - 1)));
  };
  const request = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener("scroll", request, { passive: true });
  addEventListener("resize", request);
  reduce.addEventListener("change", request);
  update();
})();
