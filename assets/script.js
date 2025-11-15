// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('#site-nav');
if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
}

// Footer year
const y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();

// Map link (replace query with actual address when決定)
const mapLink = document.getElementById('map-link');
if (mapLink) {
  const address = '岐阜県 【市区町村】【番地】'; // TODO: 実住所へ
  const q = encodeURIComponent(address);
  mapLink.href = `https://www.google.com/maps/search/?api=1&query=${q}`;
}

