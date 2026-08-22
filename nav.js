// Q&A accordion
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.qa-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.qa-item');
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.qa-item.open').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });

  // TOC active section highlight
  const toc = document.querySelector('.tut-toc');
  if (toc) {
    const headings = document.querySelectorAll('.tut-content h2[id]');
    const links = toc.querySelectorAll('a');
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          links.forEach(l => l.classList.remove('active'));
          const link = toc.querySelector('a[href="#' + e.target.id + '"]');
          if (link) link.classList.add('active');
        }
      });
    }, { rootMargin: '-60px 0px -70% 0px' });
    headings.forEach(h => obs.observe(h));
  }
});
