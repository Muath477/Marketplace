const state = { current: 0, slides: [], rightToLeft: false };

function fit() {
  const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
  document.documentElement.style.setProperty('--fit', scale);
}

function showNotes() {
  const notes = state.slides[state.current].querySelector('.slide__notes');
  document.querySelector('.hud__notes').textContent = notes ? notes.textContent : '';
}

function show(index) {
  state.current = Math.max(0, Math.min(state.slides.length - 1, index));
  state.slides.forEach(function (slide, position) {
    slide.classList.toggle('active', position === state.current);
  });
  const total = state.slides.length;
  document.querySelector('.hud__bar').style.transform = 'scaleX(' + (state.current + 1) / total + ')';
  document.querySelector('.hud__count').textContent = (state.current + 1) + ' / ' + total;
  showNotes();
  history.replaceState(null, '', '#' + (state.current + 1));
}

function toggleFullscreen() {
  if (document.fullscreenElement) document.exitFullscreen();
  else document.documentElement.requestFullscreen();
}

function keyActions() {
  const forward = state.rightToLeft ? 'ArrowLeft' : 'ArrowRight';
  const backward = state.rightToLeft ? 'ArrowRight' : 'ArrowLeft';
  const actions = { Home: () => show(0), End: () => show(state.slides.length - 1) };
  [' ', 'PageDown', 'Enter', 'ArrowDown', forward].forEach(function (key) {
    actions[key] = () => show(state.current + 1);
  });
  ['PageUp', 'Backspace', 'ArrowUp', backward].forEach(function (key) {
    actions[key] = () => show(state.current - 1);
  });
  actions.f = actions.F = toggleFullscreen;
  actions.n = actions.N = () => document.body.classList.toggle('show-notes');
  return actions;
}

function start() {
  document.body.classList.add('present');
  state.slides = Array.prototype.slice.call(document.querySelectorAll('.slide'));
  state.rightToLeft = document.documentElement.dir === 'rtl';
  const actions = keyActions();
  document.addEventListener('keydown', function (event) {
    if (!actions[event.key]) return;
    actions[event.key]();
    event.preventDefault();
  });
  document.querySelector('.stage').addEventListener('click', () => show(state.current + 1));
  window.addEventListener('resize', fit);
  fit();
  show(parseInt(location.hash.slice(1), 10) - 1 || 0);
}

if (location.search.indexOf('print') === -1) start();
