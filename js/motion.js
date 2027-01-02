(() => {
  if (!("FontFace" in window) || !document.fonts) return;

  const cairoFaces = [
    ["400", "Cairo-Regular.ttf"],
    ["500", "Cairo-Medium.ttf"],
    ["600", "Cairo-SemiBold.ttf"],
    ["700", "Cairo-Bold.ttf"]
  ];

  for (const [weight, file] of cairoFaces) {
    try {
      const face = new FontFace("Cairo", `url("./${file}")`, {
        weight,
        style: "normal",
        display: "swap"
      });
      document.fonts.add(face);
      face.load().catch(() => {
        document.fonts.delete(face);
        console.warn(`Cairo ${weight} font could not be loaded.`);
      });
    } catch (error) {
      console.warn(`Cairo ${weight} font registration failed.`, error);
    }
  }
})();

(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !("IntersectionObserver" in window)) return;

  if (!document.body.classList.contains("xd-page")) {
    document.body.classList.add("home-page");
  }

  const selectors = [
    ".xd-panels > .xd-panel",
    ".xd-values > .xd-value",
    ".xd-about-why-grid > .xd-about-why-item",
    ".xd-branch-card",
    ".xd-contact-layout > *",
    ".xd-contact-promo",
    ".xd-service-tile",
    ".home-page main > section",
    ".home-page .service-card",
    ".home-page .services-grid > *",
    ".home-page .services-cards > *"
  ];

  const items = [...new Set(selectors.flatMap(selector => {
    try { return Array.from(document.querySelectorAll(selector)); }
    catch { return []; }
  }))];

  if (!items.length) return;
  document.documentElement.classList.add("has-motion");

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });

  items.forEach((item, index) => {
    item.classList.add("motion-reveal");
    item.style.setProperty("--reveal-delay", (Math.min(index % 4, 3) * 55) + "ms");
    observer.observe(item);
  });
})();
