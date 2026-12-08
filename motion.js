
const motionItems = document.querySelectorAll(
  ".side-card, .section-heading, .card, .story .inner"
);

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);

if ("IntersectionObserver" in window && !reducedMotion.matches) {

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  motionItems.forEach(function(item) {
    item.classList.add("motion-item");
    observer.observe(item);
  });
}
