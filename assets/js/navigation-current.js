(() => {
  const links = [...document.querySelectorAll('#site-nav a')]
    .filter(link => !link.closest('.masthead__menu-home-item') && link.hash);
  const sections = links.map(link => ({link, target: document.getElementById(decodeURIComponent(link.hash.slice(1)))}))
    .filter(item => item.target);
  function update() {
    const masthead = document.querySelector('.masthead');
    const threshold = (masthead ? masthead.getBoundingClientRect().height : 0) + 65;
    let current = sections[0];
    sections.forEach(item => {
      if (item.target.getBoundingClientRect().top <= threshold) current = item;
    });
    links.forEach(link => {
      if (current && link.hash === current.link.hash) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  let pending = false;
  window.addEventListener('scroll', () => {
    if (!pending) { pending = true; requestAnimationFrame(() => { update(); pending = false; }); }
  }, {passive: true});
  window.addEventListener('resize', update);
  window.addEventListener('load', update);
  window.addEventListener('hashchange', update);
  update();
})();
