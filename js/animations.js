document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.circular-progress[data-percentage]').forEach((el) => {
    const pct = Math.min(100, Math.max(0, parseInt(el.getAttribute('data-percentage'), 10) || 0));
    const bar = el.querySelector('.circular-bar');
    if (bar) bar.style.setProperty('--pct', String(pct));
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');

      const width = entry.target.getAttribute('data-width');
      if (width) entry.target.style.width = width;

      const countTarget = entry.target.getAttribute('data-count');
      if (countTarget && !entry.target.dataset.counted) {
        entry.target.dataset.counted = 'true';
        const end = parseInt(countTarget, 10) || 0;
        let cur = 0;
        const step = Math.max(1, Math.ceil(end / 35));
        const timer = setInterval(() => {
          cur = Math.min(end, cur + step);
          entry.target.textContent = cur;
          if (cur >= end) clearInterval(timer);
        }, 25);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-in, .skill-progress, [data-count]').forEach((el) => observer.observe(el));
});
