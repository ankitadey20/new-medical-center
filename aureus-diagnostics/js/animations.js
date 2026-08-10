const revealElements = document.querySelectorAll('.reveal-up');
const counterElements = document.querySelectorAll('.stat-value');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((element) => revealObserver.observe(element));

const countUp = (element, target, duration = 1800) => {
  let start = 0;
  const stepTime = Math.abs(Math.floor(duration / target));
  const startTime = performance.now();

  const update = (currentTime) => {
    const progress = Math.min((currentTime - startTime) / duration, 1);
    const value = Math.floor(progress * target);
    element.textContent = target >= 1000 ? value.toLocaleString() : `${value}${target === 99 ? '%' : ''}`;
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = target === 99 ? '99%+' : target >= 1000000 ? '1M+' : target;
    }
  };

  requestAnimationFrame(update);
};

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const element = entry.target;
        const target = parseInt(element.dataset.target, 10);
        if (!element.classList.contains('counted')) {
          countUp(element, target);
          element.classList.add('counted');
        }
      }
    });
  },
  { threshold: 0.4 }
);

counterElements.forEach((element) => counterObserver.observe(element));
