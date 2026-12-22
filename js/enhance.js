(() => {
  const nav = document.querySelector(".navbar");
  if (nav) {
    const onScroll = () => nav.classList.toggle("scrolled", scrollY > 30);
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Close the mobile menu with Escape or a tap outside it
  const toggle = document.getElementById("menuToggle");
  const links = document.getElementById("navLinks");
  if (toggle && links) {
    const close = () => { if (links.classList.contains("show")) toggle.click(); };
    addEventListener("keydown", e => e.key === "Escape" && close());
    addEventListener("click", e => nav && !nav.contains(e.target) && close());
  }

  // Reveal content once as it scrolls into view
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver(entries => {
      entries.filter(e => e.isIntersecting).forEach((entry, i) => {
        const el = entry.target;
        io.unobserve(el);
        setTimeout(() => {
          el.classList.add("in");
          // Clean up so hover effects work normally afterwards
          setTimeout(() => el.classList.remove("reveal", "in"), 700);
        }, i * 80);
      });
    }, { threshold: 0.1 });
    document.querySelectorAll(".section-heading,.service-card,.about-content,.about-visual,.founder-section,.mission-card,.pricing-card,.invitation-card,.portfolio-card,.contact-method,.contact-form-container")
      .forEach(el => {
        if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("reveal"); io.observe(el); }
      });
  }
})();

(() => {
  const bar = document.body.appendChild(document.createElement("div"));
  bar.className = "progress";
  const progress = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  addEventListener("scroll", progress, { passive: true });
  progress();

  const cards = ".service-card,.pricing-card,.invitation-card,.portfolio-card,.contact-method";
  const buttons = ".primary-button,.secondary-button,.nav-button,.pricing-button,.invitation-button,.contact-form button";

  // Light that follows the pointer across cards
  document.querySelectorAll(cards).forEach(card => {
    const move = e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--x", `${e.clientX - r.left}px`);
      card.style.setProperty("--y", `${e.clientY - r.top}px`);
      card.classList.add("glow");
    };
    card.addEventListener("pointermove", move);
    card.addEventListener("pointerdown", move);
    card.addEventListener("pointerleave", () => card.classList.remove("glow"));
  });

  // Press feedback and ripple, including on touch screens
  addEventListener("pointerdown", e => {
    const el = e.target.closest(`${cards},${buttons}`);
    if (!el) return;
    el.classList.add("press");
    setTimeout(() => el.classList.remove("press", "glow"), 450);
    const btn = e.target.closest(buttons);
    if (!btn) return;
    if (getComputedStyle(btn).position === "static") btn.style.position = "relative";
    btn.style.overflow = "hidden";
    const r = btn.getBoundingClientRect();
    const dot = btn.appendChild(document.createElement("span"));
    dot.className = "ripple";
    dot.style.left = `${e.clientX - r.left}px`;
    dot.style.top = `${e.clientY - r.top}px`;
    setTimeout(() => dot.remove(), 600);
  }, { passive: true });
})();
