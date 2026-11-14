(() => {
const root = document.getElementById('tp'); if (!root) return;
const rows = ['`1234567890-=', 'qwertyuiop[]\\', "asdfghjkl;'", 'zxcvbnm,./'];
const groups = ['`1qaz', '2wsx', '3edc', '45rtfgvb', ' ', '67yuhjnm', '8ik,', '9ol.', "0p;/-=[]'\\"];
const names = ['left pinky', 'left ring finger', 'left middle finger', 'left index finger', 'thumb', 'right index finger', 'right middle finger', 'right ring finger', 'right pinky'];
const hues = [350, 25, 48, 140, 190, 215, 265, 300, 330];
const fo = {}; groups.forEach((g, i) => [...g].forEach(c => fo[c] = i));
const rnd = a => a[Math.floor(Math.random() * a.length)];
const letters = (set, n = 6) => Array.from({ length: n }, () => Array.from({ length: 4 }, () => rnd([...set])).join('')).join(' ');
const words = ['the', 'and', 'code', 'web', 'type', 'fast', 'skill', 'learn', 'build', 'flow', 'logic', 'smart', 'keys', 'home', 'work', 'idea'];
const sents = ['i build websites with ai', 'practice every day to type fast', 'good code is simple and clean', 'small steps make big skills'];
const W = n => Array.from({ length: n }, () => rnd(words)).join(' ');
const levels = [
  ['Keys f & j', () => letters('fj')], ['Keys d & k', () => letters('dk')], ['Review: f d j k', () => letters('fdjk')],
  ['Keys s & l', () => letters('sl')], ['Keys a & ;', () => letters('a;')], ['Home row', () => letters('asdfjkl;')],
  ['Keys g & h', () => letters('gh')], ['Full home row', () => letters('asdfghjkl;')], ['Keys e & i', () => letters('ei')],
  ['Keys r & u', () => letters('ru')], ['Top row', () => letters('qwertyuiop')], ['Bottom row', () => letters('zxcvbnm,.')],
  ['Easy words', () => W(5)], ['Sentences', () => rnd(sents)], ['Master: all letters', () => letters('abcdefghijklmnopqrstuvwxyz', 8)]
];
const inf = { 'Home row': () => letters('asdfghjkl;', 5), 'All letters': () => letters('abcdefghijklmnopqrstuvwxyz', 5), 'Words': () => W(6) };
const ls = { get: k => { try { return localStorage.getItem(k) } catch (e) { return null } }, set: (k, v) => { try { localStorage.setItem(k, v) } catch (e) {} } };
let unlocked = Math.min(+ls.get('tp_unlocked') || 1, levels.length + 1), snd = ls.get('tp_snd') !== '0', ac;
const beep = (f, d, ty = 'square', v = .05, at = 0) => { if (!snd) return; try {
  ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at;
  o.type = ty; o.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d); } catch (e) {} };
const ok = () => beep(850 + Math.random() * 150, .045, 'triangle', .07), bad = () => beep(130, .16, 'sawtooth', .06), win = () => [523, 659, 784, 1047].forEach((f, n) => beep(f, .16, 'sine', .08, n * .12));
root.innerHTML = '<div class="tp-lv"></div><div class="tp-bar"><label>∞ Unlimited: <select></select></label><button type="button" class="snd"></button></div><div class="tp-pad" tabindex="0" aria-label="Typing practice area"><div class="tp-chars"></div><p class="tp-hint"></p><div class="tp-kb"></div></div><div class="tp-stats"><span>Speed <b id="tpw">0</b> WPM</span><span>Accuracy <b id="tpa">100</b>%</span><span>Progress <b id="tpp">0</b></span></div><small class="tp-note">Click kore type korun. Level pass korte 90% accuracy lagbe.</small>';
const $ = s => root.querySelector(s), pad = $('.tp-pad'), chars = $('.tp-chars'), hint = $('.tp-hint'), kb = $('.tp-kb'), lv = $('.tp-lv'), sel = $('select'), sb = $('.snd');
Object.keys(inf).forEach(k => sel.add(new Option(k, k)));
const keys = {}, mk = (c, label, w) => { const k = document.createElement('i'); k.textContent = label || c; k.style.setProperty('--h', hues[fo[c]]); if (w) k.style.flex = w; keys[c] = k; return k; };
rows.forEach(r => { const d = document.createElement('div'); [...r].forEach(c => d.append(mk(c))); kb.append(d); });
const sp = document.createElement('div'); sp.append(mk(' ', 'space', 6)); kb.append(sp);
let text = '', i = 0, err = 0, typed = 0, t0 = 0, done = false, passed = false, cur = 0, mode = 'lv', boxes = [];
const snbtn = () => sb.textContent = snd ? '🔊 Sound on' : '🔇 Sound off';
sb.onclick = () => { snd = !snd; ls.set('tp_snd', snd ? '1' : '0'); snbtn(); ok(); pad.focus(); }; snbtn();
const cards = () => { lv.innerHTML = '';
  levels.forEach((l, n) => { const b = document.createElement('button'); b.type = 'button'; const lock = n >= unlocked;
    b.className = 'lvc' + (lock ? ' lock' : '') + (mode === 'lv' && n === cur ? ' on' : ''); b.innerHTML = `<b>${n + 1}</b><em>${lock ? '🔒' : n < unlocked - 1 ? '✓' : '▶'}</em><span>${l[0]}</span>`;
    b.onclick = () => { if (lock) return bad(); start(n); pad.focus(); }; lv.append(b); });
  const u = document.createElement('button'); u.type = 'button'; u.className = 'lvc inf' + (mode === 'inf' ? ' on' : ''); u.innerHTML = '<b>∞</b><em></em><span>Unlimited practice</span>'; u.onclick = () => { start('inf'); pad.focus(); }; lv.append(u); };
const add = s => [...s].forEach(c => { const b = document.createElement('span'); b.textContent = c === ' ' ? '␣' : c; chars.append(b); boxes.push(b); });
const stat = () => { const m = (Date.now() - t0) / 60000;
  $('#tpw').textContent = t0 && m > 0 ? Math.round(typed / 5 / m) : 0; $('#tpa').textContent = typed + err ? Math.round(typed / (typed + err) * 100) : 100;
  $('#tpp').textContent = mode === 'inf' ? '∞' : Math.round(i / text.length * 100) + '%'; };
const mark = () => { boxes.forEach((b, n) => b.className = n < i ? 'ok' : n === i ? 'now' : '');
  Object.values(keys).forEach(k => k.classList.remove('nx'));
  if (done) { const w = $('#tpw').textContent, a = $('#tpa').textContent;
    hint.innerHTML = passed ? `Level ${cur + 1} complete! ${w} WPM, ${a}%. <b>Enter</b> chaple porer level.` : `${a}% accuracy. 90% lagbe. <b>Enter</b> chaple abar try.`; return; }
  const c = text[i]; keys[c] && keys[c].classList.add('nx');
  hint.innerHTML = `${mode === 'inf' ? '∞ ' : ''}Next: <b>${c === ' ' ? 'space' : c}</b> — use your ${names[fo[c]]}`; };
function start(n) {
  if (n === 'inf') { mode = 'inf'; text = inf[sel.value](); } else { mode = 'lv'; if (n !== undefined) cur = n; text = levels[cur][1](); }
  i = err = typed = t0 = 0; done = passed = false; chars.innerHTML = ''; boxes = []; add(text); cards(); stat(); mark(); }
sel.onchange = () => { start('inf'); pad.focus(); };
pad.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 'Enter' && done) { e.preventDefault(); return start(passed && cur + 1 < levels.length ? cur + 1 : cur); }
  if (e.key.length !== 1 || done) return; e.preventDefault();
  const k = keys[e.key.toLowerCase()]; if (k) { k.classList.add('pr'); setTimeout(() => k.classList.remove('pr'), 120); }
  if (!t0) t0 = Date.now();
  if (e.key === text[i]) { i++; typed++; ok();
    if (mode === 'inf') { if (text.length - i < 12) { const s = ' ' + inf[sel.value](); text += s; add(s); }
      if (i >= 40) { text = text.slice(20); i -= 20; boxes.splice(0, 20).forEach(b => b.remove()); } }
    else if (i >= text.length) { done = true; const a = Math.round(typed / (typed + err) * 100); passed = a >= 90;
      if (passed) { if (cur + 1 >= unlocked) { unlocked = Math.min(cur + 2, levels.length + 1); ls.set('tp_unlocked', unlocked); } win(); cards(); } else bad(); } }
  else { err++; bad(); boxes[i].classList.add('bad'); setTimeout(() => boxes[i] && boxes[i].classList.remove('bad'), 250); }
  stat(); mark(); });
start(Math.min(unlocked - 1, levels.length - 1));
})();
