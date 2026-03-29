/* common.js — inject header/footer and handle active nav */
(function () {
  const pages = [
    { href: 'index.html',    label: 'Home' },
    { href: 'service.html',  label: 'Service' },
    { href: 'works.html',    label: 'Works' },
    { href: 'strength.html', label: 'Strength' },
    { href: 'flow.html',     label: 'Flow' },
    { href: 'faq.html',      label: 'FAQ' },
    { href: 'about.html',    label: 'Company' },
    { href: 'contact.html',  label: 'Contact' },
  ];

  const current = location.pathname.split('/').pop() || 'index.html';

  /* ── HEADER ── */
  const navLinks = pages
    .filter(p => p.href !== 'contact.html')
    .map(p => `<a href="${p.href}"${current === p.href ? ' class="active"' : ''}>${p.label}</a>`)
    .join('');

  document.getElementById('site-header').innerHTML = `
    <a href="index.html" class="logo">S<span>A</span>I</a>
    <nav class="nav-main">${navLinks}</nav>
    <a href="contact.html" class="header-cta">お問い合わせ</a>
  `;

  /* ── FOOTER ── */
  const footerLinks = pages.map(p =>
    `<a href="${p.href}">${p.label}</a>`
  ).join('');

  document.getElementById('site-footer').innerHTML = `
    <a href="index.html" class="footer-logo">S<span>A</span>I</a>
    <nav class="footer-nav">${footerLinks}</nav>
    <p class="footer-copy">© 2024 株式会社SAI</p>
  `;

  /* ── FIXED CTA ── */
  document.getElementById('fixed-cta').innerHTML = `
    <a href="https://lin.ee/oZ4DqILC" target="_blank" class="fixed-btn">LINEで相談</a>
    <a href="contact.html" class="fixed-btn gold">無料相談</a>
  `;

  /* ── SCROLL REVEAL ── */
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();
