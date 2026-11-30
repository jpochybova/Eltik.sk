// ===== ELTIK – skripty =====
(function () {
  const header = document.getElementById('header');
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('navToggle');
  const links = document.querySelectorAll('.nav__link');

  // Mobilné menu
  function closeMenu() {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Otvoriť menu');
  }
  toggle.addEventListener('click', function () {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Zavrieť menu' : 'Otvoriť menu');
  });
  nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });

  // Tieň pod hlavičkou po posunutí
  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 10); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Zvýraznenie aktívnej položky menu podľa sekcie
  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          links.forEach(function (l) {
            l.classList.toggle('is-active', l.getAttribute('href') === '#' + entry.target.id);
          });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });

    // Jemné objavenie prvkov pri posúvaní
    const items = document.querySelectorAll('.service, .project, .about__media, .about__text, .contact__info, .form');
    const reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          reveal.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { el.classList.add('reveal'); reveal.observe(el); });
  }

  // Aktuálny rok v päte
  document.getElementById('year').textContent = new Date().getFullYear();
})();

// Kým nie je nastavený Formspree, formulár neodosiela a zobrazí oznam
(function () {
  const form = document.querySelector('.form');
  if (!form || form.action.indexOf('VAS_FORM_ID') === -1) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let note = form.querySelector('.form__note');
    if (!note) {
      note = document.createElement('p');
      note.className = 'form__note';
      form.appendChild(note);
    }
    note.textContent = 'Formulár zatiaľ nie je aktívny. Zavolajte nám prosím na 0918 771 607 alebo 0905 608 771.';
  });
})();
