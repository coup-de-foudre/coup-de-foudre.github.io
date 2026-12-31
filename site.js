// Menu, gallery and lightbox. Every page still reads without JavaScript.
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".site-nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", open);
});

const slides = document.querySelector(".slides");
if (slides) {
  const all = [...slides.children];
  const previous = document.querySelector(".previous");
  const next = document.querySelector(".next");
  const bullets = document.querySelector(".bullets");
  const current = () => Math.round(slides.scrollLeft / slides.clientWidth);
  const show = (i) => slides.scrollTo({ left: Math.max(0, Math.min(i, all.length - 1)) * slides.clientWidth, behavior: "smooth" });

  all.forEach((_, i) => {
    const bullet = document.createElement("button");
    bullet.type = "button";
    bullet.setAttribute("aria-label", `Show photo ${i + 1} of ${all.length}`);
    bullet.addEventListener("click", () => show(i));
    bullets.append(bullet);
  });
  const update = () => {
    const i = current();
    [...bullets.children].forEach((b, k) => b.setAttribute("aria-current", k === i));
    previous.disabled = i === 0;
    next.disabled = i === all.length - 1;
  };
  previous.hidden = next.hidden = false;
  previous.addEventListener("click", () => show(current() - 1));
  next.addEventListener("click", () => show(current() + 1));
  slides.addEventListener("keydown", (e) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!step) return;
    e.preventDefault();
    show(current() + step);
  });
  slides.addEventListener("scroll", update, { passive: true });
  update();
}

const zooms = document.querySelectorAll(".zoom");
if (zooms.length) {
  const box = document.createElement("dialog");
  box.className = "lightbox";
  box.innerHTML = '<button type="button" aria-label="Close">&times;</button><img alt="">';
  document.body.append(box);
  box.addEventListener("click", () => box.close());
  zooms.forEach((z) => z.addEventListener("click", () => {
    const img = box.querySelector("img");
    img.src = z.dataset.full;
    img.alt = z.querySelector("img").alt;
    box.showModal();
  }));
}
