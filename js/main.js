document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('theme') || 'light';
  root.setAttribute('data-theme', savedTheme);

  const syncThemeIcon = (theme) => {
    if (!themeToggle) return;
    themeToggle.innerHTML = theme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
  };
  syncThemeIcon(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      syncThemeIcon(next);
    });
  }

  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });
  }

  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('visible', window.scrollY > 300);
    }, { passive: true });
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const carousel = document.getElementById('testimonials-carousel');
  if (carousel) {
    const slides = Array.from(carousel.querySelectorAll('.testimonial-card, .testimonial-slide'));
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const dotsWrap = document.getElementById('carousel-dots');
    let idx = 0;

    const showSlide = (target) => {
      if (!slides.length) return;
      idx = (target + slides.length) % slides.length;
      slides.forEach((el, i) => {
        el.style.display = i === idx ? 'block' : 'none';
      });
      if (dotsWrap) {
        Array.from(dotsWrap.children).forEach((dot, i) => {
          dot.classList.toggle('active', i === idx);
        });
      }
    };

    if (dotsWrap && slides.length) {
      dotsWrap.innerHTML = '';
      slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', `Slide ${i + 1}`);
        dot.addEventListener('click', () => showSlide(i));
        dotsWrap.appendChild(dot);
      });
    }

    if (prevBtn) prevBtn.addEventListener('click', () => showSlide(idx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => showSlide(idx + 1));
    showSlide(0);
  }

  // Toast helper and click-to-copy email
  const showToast = (msg) => {
    let toast = document.getElementById('portfolio-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'portfolio-toast';
      toast.className = 'portfolio-toast';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('visible');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('visible'), 2500);
  };

  document.querySelectorAll('a[href^="mailto:"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const email = link.getAttribute('href').replace('mailto:', '').trim();
      if (navigator.clipboard && email) {
        e.preventDefault();
        navigator.clipboard.writeText(email).then(() => showToast(`Copied ${email} to clipboard`));
      }
    });
  });

  // Reading time badges on blog posts
  document.querySelectorAll('.blog-post').forEach((post) => {
    const words = (post.textContent || '').trim().split(/\s+/).length;
    const mins = Math.max(1, Math.ceil(words / 180));
    if (!post.querySelector('.reading-time-badge')) {
      const badge = document.createElement('span');
      badge.className = 'reading-time-badge';
      badge.textContent = `${mins} min read`;
      post.prepend(badge);
    }
  });
});
