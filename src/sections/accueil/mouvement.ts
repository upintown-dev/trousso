const calme = matchMedia("(prefers-reduced-motion: reduce)");

const balancer = (el: Element) => {
  el.classList.remove("balance");
  void (el as HTMLElement).offsetWidth;
  el.classList.add("balance");
};

// The swing runs on the tag inside, so it never restarts the fall of its hanger.
document.querySelectorAll("#haut .pend").forEach((p) =>
  p.addEventListener("pointerenter", () => {
    const etiquette = p.firstElementChild!;
    if (!calme.matches && !etiquette.classList.contains("balance")) balancer(etiquette);
  }),
);
document.addEventListener("animationend", (e) => (e.target as Element).classList.remove("balance"));

const objets = new IntersectionObserver(
  (entrees) => {
    for (const e of entrees) {
      if (!e.isIntersecting) continue;
      if (!calme.matches) balancer(e.target);
      objets.unobserve(e.target);
    }
  },
  { rootMargin: "0px 0px -25% 0px" },
);
document.querySelectorAll("[data-balance]").forEach((o) => objets.observe(o));

// The before/after handle shows once that it moves, unless the visitor has already touched it.
const vue = document.querySelector<HTMLElement>("[data-piece]:not([inert])");
if (vue && !calme.matches) {
  const curseur = vue.querySelector<HTMLInputElement>('input[type="range"]')!;
  const depart = Number(curseur.value);
  let touche = false;
  curseur.addEventListener("pointerdown", () => (touche = true), { once: true });
  const montrer = () => {
    const debut = performance.now();
    const pas = (t: number) => {
      const p = Math.min((t - debut) / 1400, 1);
      if (touche) return;
      const x = depart - 16 * Math.sin(p * Math.PI * 2) * (1 - p);
      vue.style.setProperty("--x", `${x}%`);
      if (p < 1) requestAnimationFrame(pas);
      else vue.style.setProperty("--x", `${depart}%`);
    };
    requestAnimationFrame(pas);
  };
  const regard = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      regard.disconnect();
      setTimeout(montrer, 300);
    },
    { threshold: 0.6 },
  );
  regard.observe(vue);
}
