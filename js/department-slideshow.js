(() => {
  const nav = document.querySelector(".kitchen-departments");
  if (!nav) return;
  const slides = [...nav.querySelectorAll("[data-department-slide]")];
  if (slides.length < 2) return;
  const controls = nav.querySelector(".kitchen-department-controls");
  const position = controls.querySelector("output");
  const play = controls.querySelector("[data-department-play]");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let current = 0;
  let playing = !motion.matches;
  let timer;

  function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, number) => { slide.hidden = number !== current; });
    position.value = (current + 1) + " / " + slides.length;
  }

  function schedule() {
    clearInterval(timer);
    play.textContent = playing ? "Pause" : "Play";
    play.setAttribute("aria-label", (playing ? "Pause" : "Play") + " department slideshow");
    if (playing && !document.hidden && !nav.matches(":hover") && !nav.contains(document.activeElement)) {
      timer = setInterval(() => show(current + 1), 6500);
    }
  }

  function step(direction) {
    playing = false;
    show(current + direction);
    schedule();
  }

  controls.querySelector("[data-department-prev]").addEventListener("click", () => step(-1));
  controls.querySelector("[data-department-next]").addEventListener("click", () => step(1));
  play.addEventListener("click", () => { playing = !playing; schedule(); });
  nav.addEventListener("mouseenter", schedule);
  nav.addEventListener("mouseleave", schedule);
  nav.addEventListener("focusin", schedule);
  nav.addEventListener("focusout", () => setTimeout(schedule, 0));
  document.addEventListener("visibilitychange", schedule);
  motion.addEventListener("change", () => { if (motion.matches) playing = false; schedule(); });
  controls.hidden = false;
  show(0);
  schedule();
})();
