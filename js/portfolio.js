document.addEventListener('DOMContentLoaded', () => {
  const filterBtns = document.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('#projects-grid [data-category]');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      cards.forEach((card) => {
        const cat = card.getAttribute('data-category');
        card.style.display = (filter === 'all' || cat === filter) ? '' : 'none';
      });
    });
  });

  const modal = document.getElementById('project-modal');
  const modalBody = document.getElementById('modal-body');
  if (modal && modalBody) {
    document.querySelectorAll('[data-project]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const card = trigger.closest('.project-card');
        const title = card ? (card.querySelector('h3')?.textContent || 'Project Details') : 'Project Details';
        const desc = card ? (card.querySelector('p')?.textContent || '') : '';
        modalBody.textContent = '';
        const h = document.createElement('h3');
        h.textContent = title;
        const p = document.createElement('p');
        p.textContent = desc;
        modalBody.append(h, p);
        modal.classList.add('open');
      });
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.closest('.close-modal, .modal-close')) {
        modal.classList.remove('open');
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        modal.classList.remove('open');
      }
    });
  }
});
