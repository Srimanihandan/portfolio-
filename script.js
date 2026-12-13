'use strict';

const menu = document.querySelector('#menu');
const mobile = matchMedia('(max-width: 580px)');
function syncMenu() {
  menu.hidden = !mobile.matches;
  menu.setAttribute('aria-expanded', 'false');
}
syncMenu();
mobile.addEventListener('change', syncMenu);
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'));
});
document.querySelector('nav').addEventListener('click', event => {
  if (event.target.closest('a')) syncMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    syncMenu();
    menu.focus();
  }
});

const progress = document.querySelector('#progress');
const links = [...document.querySelectorAll('#sections a[href^="#"]')];
function updateNav() {
  const end = document.documentElement.scrollHeight - innerHeight;
  const fraction = end > 0 ? Math.min(1, Math.max(0, scrollY / end)) : 0;
  progress.style.transform = 'scaleX(' + fraction + ')';
  const active = fraction === 1 ? links.at(-1) :
    links.filter(link => document.querySelector(link.hash).getBoundingClientRect().top <= 150).at(-1);
  for (const link of links) {
    if (link === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', updateNav, { passive: true });
window.addEventListener('resize', updateNav);
updateNav();

// Follow the Formula-Bharat simulator's equal-time track segments and speed targets.
const points = document.querySelector('#track').points;
const lap = document.querySelector('#lap');
function targetSpeed(p) {
  if (p < 20) return 130 + p / 20 * 30;
  if (p < 35) return 160 - (p - 20) / 15 * 115;
  if (p < 65) return 55 + (p - 35) / 30 * 45;
  if (p < 75) return 90 + (p - 65) / 10 * 55;
  if (p < 90) return 145 - (p - 75) / 15 * 100;
  return 45 + (p - 90) / 10 * 85;
}
function showPosition() {
  const p = lap.valueAsNumber;
  const value = (p % 100) / 100 * (points.numberOfItems - 1);
  const i = Math.floor(value);
  const a = points.getItem(i);
  const b = points.getItem(i + 1);
  for (const marker of document.querySelectorAll('#marker, #halo')) {
    marker.setAttribute('cx', a.x + (b.x - a.x) * (value - i));
    marker.setAttribute('cy', a.y + (b.y - a.y) * (value - i));
  }
  const speed = Math.round(targetSpeed(p)) + ' km/h';
  const sector = p < 33 ? 1 : p < 66 ? 2 : 3;
  document.querySelector('#position').textContent = p + '%';
  document.querySelector('#speed').textContent = speed;
  document.querySelector('#sector').textContent = '0' + sector;
  lap.setAttribute('aria-valuetext', p + '%, ' + speed + ', sector ' + sector);
}
lap.addEventListener('input', showPosition);
showPosition();
document.querySelector('#controls').hidden = false;
