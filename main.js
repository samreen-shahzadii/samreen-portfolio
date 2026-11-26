(function () {
  // Mobile nav
  const t = document.querySelector(".nav-toggle"), n = document.querySelector(".nav");
  if (t) t.addEventListener("click", () => { const o = n.classList.toggle("open"); t.setAttribute("aria-expanded", o); });

  // Skill rings
  const rings = document.querySelectorAll(".ring");
  const R = 64, C = 2 * Math.PI * R;
  rings.forEach(r => {
    const v = +r.dataset.value;
    r.querySelector(".ring-svg").insertAdjacentHTML("afterbegin",
      `<svg viewBox="0 0 150 150" aria-hidden="true"><circle class="track" cx="75" cy="75" r="${R}"/><circle class="bar" cx="75" cy="75" r="${R}" data-len="${C * v / 100}"/></svg>`);
  });
  const run = el => { const b = el.querySelector(".bar"); b.style.strokeDasharray = `${b.dataset.len} 999`; };
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }), { threshold: .4 });
    rings.forEach(r => io.observe(r));
  } else rings.forEach(run);

  // Reviews slider
  document.querySelectorAll(".reviews").forEach(box => {
    const tr = box.querySelector(".review-track");
    const step = () => tr.querySelector(".review").getBoundingClientRect().width + 16;
    box.querySelector(".arrow--prev").addEventListener("click", () => tr.scrollBy({ left: -step(), behavior: "smooth" }));
    box.querySelector(".arrow--next").addEventListener("click", () => tr.scrollBy({ left: step(), behavior: "smooth" }));
  });

  // My Work: filter + preview modal
  const cards = document.querySelectorAll(".w-card");
  if (cards.length) {
    document.querySelectorAll(".chip").forEach(c => c.addEventListener("click", () => {
      document.querySelectorAll(".chip").forEach(x => x.classList.remove("is-on")); c.classList.add("is-on");
      const f = c.dataset.filter;
      cards.forEach(card => card.classList.toggle("is-hidden", f !== "all" && !card.dataset.tags.split(" ").includes(f)));
      document.querySelectorAll(".work-cat").forEach(cat => cat.style.display = cat.querySelector(".w-card:not(.is-hidden)") ? "" : "none");
      document.querySelectorAll(".work-sec").forEach(sec => { if (!sec.querySelector(".work-filters")) sec.style.display = sec.querySelector(".w-card:not(.is-hidden)") ? "" : "none"; });
    }));
    const modal = document.getElementById("modal");
    const open = card => {
      modal.querySelector("img").src = card.querySelector("img").src;
      modal.querySelector("h3").textContent = card.querySelector("b").textContent;
      modal.querySelector("p").textContent = card.querySelector("small").textContent;
      modal.classList.add("open"); modal.querySelector(".modal-close").focus();
    };
    cards.forEach(c => c.addEventListener("click", () => open(c)));
    modal.addEventListener("click", e => { if (e.target === modal || e.target.classList.contains("modal-close")) modal.classList.remove("open"); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") modal.classList.remove("open"); });
    document.querySelectorAll(".view-all").forEach(b => b.addEventListener("click", () => {
      document.querySelector(`.chip[data-filter="${b.dataset.filter}"]`).click(); window.scrollTo({ top: 0, behavior: "smooth" });
    }));
  }
})();
