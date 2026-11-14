(() => {
const root = document.getElementById('tp'); if (!root) return;
const rows = ['`1234567890-=', 'qwertyuiop[]\\', "asdfghjkl;'", 'zxcvbnm,./'];
const groups = ['`1qaz', '2wsx', '3edc', '45rtfgvb', ' ', '67yuhjnm', '8ik,', '9ol.', "0p;/-=[]'\\"];
const names = ['left pinky', 'left ring finger', 'left middle finger', 'left index finger', 'thumb', 'right index finger', 'right middle finger', 'right ring finger', 'right pinky'];
const hues = [350, 25, 48, 140, 190, 215, 265, 300, 330];
const fo = {}; groups.forEach((g, i) => [...g].forEach(c => fo[c] = i));
const rnd = a => a[Math.floor(Math.random() * a.length)];
const letters = (set, n = 6) => Array.from({ length: n }, () => Array.from({ length: 4 }, () => rnd([...set]).toString()).join('')).join(' ');
const words = ['the', 'and', 'code', 'web', 'type', 'fast', 'skill', 'learn', 'build', 'flow', 'logic', 'smart'];
const sentences = ['i build websites with ai', 'practice every day to type fast', 'good code is simple and clean'];
const lessons = [
  ['Keys f & j', () => letters('fj')], ['Home row', () => letters("asdfghjkl;")],
  ['Top row', () => letters('qwertyuiop')], ['Bottom row', () => letters('zxcvbnm')],
  ['Words', () => Array.from({ length: 5 }, () => rnd(words)).join(' ')], ['Sentence', () => rnd(sentences)]
];
root.innerHTML = '<div class="tp-tabs"></div><div class="tp-pad" tabindex="0" aria-label="Typing practice area"><div class="tp-chars"></div><p class="tp-hint"></p><div class="tp-kb"></div></div><div class="tp-stats"><span>Speed <b id="tpw">0</b> WPM</span><span>Accuracy <b id="tpa">100</b>%</span><span>Progress <b id="tpp">0</b>%</span></div><small class="tp-note">Computer keyboard diye click kore type korun.</small>';
const $ = s => root.querySelector(s), pad = $('.tp-pad'), chars = $('.tp-chars'), hint = $('.tp-hint'), kb = $('.tp-kb'), tabs = $('.tp-tabs');
const keys = {};
const mk = (c, label, w) => { const k = document.createElement('i'); k.textContent = label || c; k.style.setProperty('--h', hues[fo[c]]); if (w) k.style.flex = w; keys[c] = k; return k; };
rows.forEach(r => { const d = document.createElement('div'); [...r].forEach(c => d.append(mk(c))); kb.append(d); });
const sp = document.createElement('div'); sp.append(mk(' ', 'space', 6)); kb.append(sp);
let text = '', i = 0, err = 0, t0 = 0, done = false, cur = 0, boxes = [];
const stat = () => {
  const m = (Date.now() - t0) / 60000;
  $('#tpw').textContent = t0 && m > 0 ? Math.round(i / 5 / m) : 0;
  $('#tpa').textContent = i + err ? Math.round(i / (i + err) * 100) : 100;
  $('#tpp').textContent = Math.round(i / text.length * 100);
};
const mark = () => {
  boxes.forEach((b, n) => b.className = n < i ? 'ok' : n === i ? 'now' : '');
  Object.values(keys).forEach(k => k.classList.remove('nx'));
  if (done) { hint.innerHTML = `Done! ${$('#tpw').textContent} WPM, ${$('#tpa').textContent}% accuracy. <b>Enter</b> chaple abar shuru hobe.`; return; }
  const c = text[i]; keys[c] && keys[c].classList.add('nx');
  hint.innerHTML = `Next: <b>${c === ' ' ? 'space' : c}</b> — use your ${names[fo[c]]}`;
};
const start = n => {
  if (n !== undefined) cur = n;
  text = lessons[cur][1](); i = 0; err = 0; t0 = 0; done = false;
  chars.innerHTML = ''; boxes = [...text].map(c => { const b = document.createElement('span'); b.textContent = c === ' ' ? '␣' : c; chars.append(b); return b; });
  [...tabs.children].forEach((b, n) => b.classList.toggle('on', n === cur));
  $('#tpw').textContent = 0; $('#tpa').textContent = 100; $('#tpp').textContent = 0; mark();
};
lessons.forEach((l, n) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = l[0]; b.onclick = () => { start(n); pad.focus(); }; tabs.append(b); });
pad.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 'Enter' && done) { e.preventDefault(); return start(); }
  if (e.key.length !== 1 || done) return;
  e.preventDefault();
  const k = keys[e.key.toLowerCase()]; if (k) { k.classList.add('pr'); setTimeout(() => k.classList.remove('pr'), 120); }
  if (!t0) t0 = Date.now();
  if (e.key === text[i]) { i++; if (i >= text.length) done = true; }
  else { err++; boxes[i].classList.add('bad'); setTimeout(() => boxes[i] && boxes[i].classList.remove('bad'), 250); }
  stat(); if (e.key === text[i - 1] || done) mark();
});
start(0);
})();
