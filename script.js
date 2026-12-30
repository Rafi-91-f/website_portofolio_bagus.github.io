document.documentElement.classList.add('js');

// Show sections when you scroll to them
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('show'); });
});
document.querySelectorAll('.reveal').forEach(s => observer.observe(s));

// Typing effect
const words = ['learning web development', 'building websites', 'writing HTML, CSS & JS'];
const typing = document.getElementById('typing');
let w = 0, i = words[0].length, step = -1;
function type() {
  i += step;
  typing.textContent = words[w].slice(0, i);
  let wait = 70;
  if (i === words[w].length) { step = -1; wait = 1500; }
  if (i === 0) { step = 1; w = (w + 1) % words.length; }
  setTimeout(type, wait);
}
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setTimeout(type, 1500);
