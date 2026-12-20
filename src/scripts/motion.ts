// One reveal: [data-reveal] rises in once when it enters the screen (styles in the base CSS, CSS transitions).
// The hidden state only applies with scripts on and motion allowed: with prefers-reduced-motion everything is static.
// The mobile call bar stays out of the way while the hero's call button is on screen.

const reveals = document.querySelectorAll<HTMLElement>("[data-reveal]");
const revealer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-in");
      revealer.unobserve(entry.target);
    }
  },
  { rootMargin: "0px 0px -8% 0px" },
);
reveals.forEach((el) => revealer.observe(el));

const bar = document.querySelector<HTMLElement>("[data-call-bar]");
const anchor = document.querySelector<HTMLElement>("[data-call-anchor]");
if (bar && anchor) {
  const setHidden = (hidden: boolean) => {
    bar.toggleAttribute("data-hidden", hidden);
    bar.inert = hidden;
  };
  setHidden(true);
  new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting || entry.boundingClientRect.top > 0)).observe(
    anchor,
  );
}
