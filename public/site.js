// The queue project runs on a free server that sleeps when nobody uses it. Wake it now, so it is
// ready by the time the visitor opens it. If it needs more than two seconds, a line under the button says so.
const waking = document.querySelector('.waking');
const slow = setTimeout(() => { waking.hidden = false; }, 2000);

fetch('https://smart-queue-sattam.onrender.com/up', { mode: 'no-cors' })
  .catch(() => {})
  .finally(() => {
    clearTimeout(slow);
    waking.hidden = true;
  });

// The film of the queue project plays while it is on the screen.
const demo = document.querySelector('.demo');
const film = demo.querySelector('video');
const button = demo.querySelector('button');

let wanted = !matchMedia('(prefers-reduced-motion: reduce)').matches; // the visitor's device may ask for less motion
let visible = false;

function update() {
  if (wanted && visible) film.play().catch(() => {}); // a phone that saves its battery refuses, and then the picture stays
  else film.pause();
}

function show() {
  demo.classList.toggle('playing', !film.paused);
  button.setAttribute('aria-label', film.paused ? button.dataset.play : button.dataset.pause);
}

film.addEventListener('play', show);
film.addEventListener('pause', show);

button.hidden = false;
button.addEventListener('click', () => {
  wanted = film.paused;
  update();
});

new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  update();
}, { threshold: .25 }).observe(demo);

// Turning a phone on its side changes which film fits
matchMedia('(max-width: 43.75rem)').addEventListener('change', () => {
  film.load();
  update();
});
