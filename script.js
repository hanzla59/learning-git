const $ = id => document.getElementById(id);

// Mobile menu
const menu = $('menu'), menuBtn = $('menuBtn');
menuBtn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
menu.addEventListener('click', e => {
  if (e.target.tagName === 'A') { menu.classList.remove('open'); menuBtn.setAttribute('aria-expanded', false); }
});

// Roast picker
const roasts = {
  light:  { name:'Sunrise', color:'#D9A55F', desc:'Bright and juicy, roasted just long enough to keep the fruit.', notes:'Peach, jasmine, honey', origin:'Ethiopia, Yirgacheffe', brew:'Pour-over and filter' },
  medium: { name:'Daybreak', color:'#9A6232', desc:'Balanced and smooth with a sweet, rounded finish.', notes:'Caramel, hazelnut, orange', origin:'Colombia, Huila', brew:'Drip machine and French press' },
  dark:   { name:'Midnight', color:'#4A2512', desc:'Bold and rich with low acidity and a long, cocoa finish.', notes:'Dark chocolate, toasted nuts', origin:'Brazil, Minas Gerais', brew:'Espresso and moka pot' }
};
function showRoast(key){
  const r = roasts[key];
  $('swatch').style.background = r.color;
  $('rName').textContent = r.name;
  $('rDesc').textContent = r.desc;
  $('rNotes').textContent = r.notes;
  $('rOrigin').textContent = r.origin;
  $('rBrew').textContent = r.brew;
  document.querySelectorAll('.tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.roast === key));
}
document.querySelectorAll('.tabs button').forEach(b => b.addEventListener('click', () => showRoast(b.dataset.roast)));
showRoast('light');

// Frequency pricing (longer gaps cost slightly less per delivery)
const discounts = { 1:0, 2:0.05, 4:0.10 };
const labels = { 1:'Weekly delivery', 2:'Delivery every 2 weeks, 5% off', 4:'Monthly delivery, 10% off' };
document.querySelectorAll('.freq button').forEach(b => b.addEventListener('click', () => {
  const w = +b.dataset.weeks;
  document.querySelectorAll('.freq button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
  document.querySelectorAll('[data-base]').forEach(s => {
    const v = +s.dataset.base * (1 - discounts[w]);
    s.textContent = Number.isInteger(v) ? v : v.toFixed(2);
  });
  $('freqNote').textContent = labels[w] + '. Pause or cancel anytime.';
}));

// Reviews slider
const reviews = [
  { q:'I never knew coffee could smell this good straight out of the bag.', w:'Amira, home barista' },
  { q:'Our whole office switched. The Monday queue at the kettle is gone.', w:'Daniel, studio manager' },
  { q:'Pausing for holidays took two taps. That is how a subscription should work.', w:'Sofia, nurse' }
];
let idx = 0, timer;
function showReview(i){
  idx = i;
  $('quote').textContent = '“' + reviews[i].q + '”';
  $('who').textContent = reviews[i].w;
  [...$('dots').children].forEach((d, j) => d.setAttribute('aria-selected', j === i));
}
reviews.forEach((_, i) => {
  const d = document.createElement('button');
  d.setAttribute('role', 'tab');
  d.setAttribute('aria-label', 'Review ' + (i + 1));
  d.addEventListener('click', () => { showReview(i); restart(); });
  $('dots').appendChild(d);
});
function restart(){ clearInterval(timer); timer = setInterval(() => showReview((idx + 1) % reviews.length), 6000); }
showReview(0); restart();

// Email form
$('form').addEventListener('submit', e => {
  e.preventDefault();
  const email = $('email').value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    $('msg').textContent = 'Enter a valid email address, like you@example.com.';
    return;
  }
  $('msg').textContent = 'Code sent. Check ' + email + ' for your 20% off.';
  $('form').reset();
});

$('year').textContent = new Date().getFullYear();