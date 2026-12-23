(() => {
  const bar = document.querySelector('.bar');
  const burger = document.querySelector('.burger');
  const progress = document.querySelector('.progress');
  const isRu = document.documentElement.lang.toLowerCase().startsWith('ru');
  const labelOpen = isRu ? 'Открыть меню' : 'Open menu';
  const labelClose = isRu ? 'Закрыть меню' : 'Close menu';
  function close() {
    bar.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', labelOpen);
  }
  burger.addEventListener('click', () => {
    const open = bar.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? labelClose : labelOpen);
  });
  bar.querySelectorAll('.menu a').forEach(link => link.addEventListener('click', close));
  document.addEventListener('click', e => {
    if (bar.classList.contains('open') && !bar.contains(e.target)) close();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  function update() {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    let current = '';
    document.querySelectorAll('main section[id]').forEach(s => {
      if (s.getBoundingClientRect().top < innerHeight * 0.4) current = s.id;
    });
    bar.querySelectorAll('.nav a, .menu a').forEach(a => {
      a.classList.toggle('on', a.getAttribute('href') === '#' + current);
    });
  }
  addEventListener('scroll', update, { passive: true });
  update();
})();
