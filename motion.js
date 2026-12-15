
const motionItems = document.querySelectorAll(
  ".side-card, .section-heading, .card, .story .inner"
);

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);

// 애니메이션을 사용하지 않는 환경에서는 모든 요소를 바로 표시
if (reducedMotion.matches || !("IntersectionObserver" in window)) {
  motionItems.forEach(function(item) {
    item.classList.add("is-visible");
  });
} else {
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.05,
    rootMargin: "0px 0px 50px 0px"
  });

  motionItems.forEach(function(item) {
    item.classList.add("motion-item");
    observer.observe(item);
  });
}
