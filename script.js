// Split calculator
const $ = id => document.getElementById(id);
const colors = ['#FFB400','#9D88FF','#7FD8BE','#FF8A7A','#8EC5FF','#F5E050'];
function update(){
  const total = Math.max(0, parseFloat($('total').value) || 0);
  const n = +$('count').value, tip = +$('tip').value;
  $('countOut').textContent = n;
  $('tipOut').textContent = tip + '%';
  $('each').textContent = '$' + (total * (1 + tip/100) / n).toFixed(2);
  const box = $('people');
  if (box.children.length !== n){
    box.innerHTML = Array.from({length:n},(_,i)=>`<span style="background:${colors[i%colors.length]}">${String.fromCharCode(65+i)}</span>`).join('');
  }
}
['total','count','tip'].forEach(id => $(id).addEventListener('input', update));
update();

// Mobile menu
const menu = $('menu'), btn = $('menuBtn');
btn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
});
menu.addEventListener('click', e => { if (e.target.tagName === 'A') { menu.classList.remove('open'); btn.setAttribute('aria-expanded', false); } });

// Waitlist form
$('form').addEventListener('submit', e => {
  e.preventDefault();
  const email = $('email').value.trim(), msg = $('msg');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
    msg.textContent = 'Enter a valid email address, like you@example.com.';
    return;
  }
  msg.textContent = 'You are on the list. Check ' + email + ' for your invite.';
  $('form').reset();
});

$('year').textContent = new Date().getFullYear();