const root = document.documentElement;
const header = document.querySelector(".site-header");
const progress = document.querySelector(".page-progress span");
const revealItems = document.querySelectorAll(".reveal");
const tiltCards = document.querySelectorAll(".tilt-card");
const magneticItems = document.querySelectorAll(".magnetic");
const canvas = document.getElementById("signalCanvas");

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const updateProgress = () => {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const amount = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;
  progress.style.width = `${amount}%`;
  header.dataset.elevated = scrollTop > 18 ? "true" : "false";
};

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18, rootMargin: "0px 0px -60px 0px" },
);

revealItems.forEach((item) => revealObserver.observe(item));

tiltCards.forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    if (prefersReducedMotion) return;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${y * -5}deg) rotateY(${x * 5}deg) translateY(-3px)`;
  });

  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
  });
});

magneticItems.forEach((item) => {
  item.addEventListener("pointermove", (event) => {
    if (prefersReducedMotion) return;
    const rect = item.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    item.style.transform = `translate(${x * 0.08}px, ${y * 0.08}px)`;
  });

  item.addEventListener("pointerleave", () => {
    item.style.transform = "";
  });
});

const drawSignal = () => {
  if (!canvas || prefersReducedMotion) return;

  const context = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let frame = 0;

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.offsetWidth;
    height = canvas.offsetHeight;
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  };

  const render = () => {
    frame += 0.006;
    context.clearRect(0, 0, width, height);

    const lines = [
      { y: 0.25, color: "rgba(234, 216, 170, 0.28)", amp: 28, speed: 1 },
      { y: 0.44, color: "rgba(47, 111, 104, 0.24)", amp: 42, speed: 1.3 },
      { y: 0.65, color: "rgba(247, 241, 232, 0.14)", amp: 36, speed: 0.8 },
    ];

    lines.forEach((line, index) => {
      context.beginPath();
      context.lineWidth = index === 0 ? 1.4 : 1;
      context.strokeStyle = line.color;

      for (let x = -40; x <= width + 40; x += 24) {
        const wave =
          Math.sin(x * 0.008 + frame * 90 * line.speed) * line.amp +
          Math.cos(x * 0.004 + frame * 56) * (line.amp * 0.45);
        const y = height * line.y + wave;

        if (x === -40) {
          context.moveTo(x, y);
        } else {
          context.lineTo(x, y);
        }
      }

      context.stroke();
    });

    window.requestAnimationFrame(render);
  };

  resize();
  render();
  window.addEventListener("resize", resize, { passive: true });
};

updateProgress();
drawSignal();
window.addEventListener("scroll", updateProgress, { passive: true });

window.addEventListener("load", () => {
  root.classList.add("is-loaded");
});
