import cfg from './firebase-config.js';
const root = document.getElementById('tp');
const rows = ['`1234567890-=', 'qwertyuiop[]\\', "asdfghjkl;'", 'zxcvbnm,./'];
const groups = ['`1qaz', '2wsx', '3edc', '45rtfgvb', ' ', '67yuhjnm', '8ik,', '9ol.', "0p;/-=[]'\\"];
const names = ['left pinky', 'left ring finger', 'left middle finger', 'left index finger', 'thumb', 'right index finger', 'right middle finger', 'right ring finger', 'right pinky'];
const hues = [350, 25, 48, 140, 190, 215, 265, 300, 330];
const fo = {}; groups.forEach((g, i) => [...g].forEach(c => fo[c] = i));
const rnd = a => a[Math.floor(Math.random() * a.length)];
const letters = (set, n = 6) => Array.from({ length: n }, () => Array.from({ length: 4 }, () => rnd([...set])).join('')).join(' ');
const words = ['the', 'and', 'code', 'web', 'type', 'fast', 'skill', 'learn', 'build', 'flow', 'logic', 'smart', 'keys', 'home', 'work', 'idea'];
const long = ['keyboard', 'practice', 'website', 'developer', 'engineer', 'creative', 'project', 'journey', 'improve', 'accuracy', 'typing', 'powerful'];
const sA = ['i build websites with ai', 'practice every day to type fast', 'good code is simple and clean', 'small steps make big skills'];
const sB = ['the quick brown fox jumps over the lazy dog', 'learning to type well saves time every day', 'keep your fingers on the home row keys', 'patience and practice will make you faster'];
const sC = ['a clear plan makes hard work easier', 'read the question twice before you answer', 'good habits are built one day at a time', 'speed comes after accuracy so go slowly first', 'every expert was once a beginner', 'try new tools and keep learning every week', 'sit straight and relax your shoulders while typing', 'never look down at the keys when you type'];
const allS = sA.concat(sB, sC);
const sh = words.concat('time year find call help read game plan tool data link page text user name file mind sun sky sea'.split(' '));
const md = 'world story learn simple clean smart quick brown happy table light music green river stone cloud dream youth power'.split(' ');
const lg = long.concat('beautiful important knowledge education technology challenge community adventure discovery excellent'.split(' '));
const dg = n => Array.from({ length: n }, () => Math.floor(Math.random() * 10)).join('');
const sy = n => Array.from({ length: n }, () => rnd([...`-=[]';,./`])).join('');
const pick = { s: () => rnd(sh), m: () => rnd(md), l: () => rnd(lg), d: () => dg(3 + Math.floor(Math.random() * 3)), y: () => sy(3), t: () => rnd(allS) };
const mix = (n, kinds) => Array.from({ length: n }, () => pick[rnd(kinds)]()).join(' ');
const sets = [['fj'], ['dk'], ['fdjk', 'Review: f d j k'], ['sl'], ['a;'], ['asdfjkl;', 'Home row'], ['gh'], ['asdfghjkl;', 'Full home row'], ['ei'], ['ru'], ['ty'], ['wo'], ['qp'], ['qwertyuiop', 'Top row'],
  ['vm'], ['c,'], ['x.'], ['bn'], ['z/'], ['zxcvbnm,./', 'Bottom row'], ['abcdefghijklmnopqrstuvwxyz', 'All letters'], ['1234', 'Numbers 1-4'], ['5678', 'Numbers 5-8'], ['90', 'Numbers 9 & 0'],
  ['1234567890', 'Number row'], ["-=[]';", 'Symbols'], ['abcdefghijklmnopqrstuvwxyz1234567890', 'Letters & numbers']];
const levels = [], stages = [];
const stage = (name, count, fn) => { stages.push([name, levels.length, levels.length + count]); for (let k = 0; k < count; k++) levels.push(fn(k)); };
stage('Keys', 27, k => [sets[k][1] || `Keys ${sets[k][0][0]} & ${sets[k][0][1]}`, () => letters(sets[k][0], sets[k][0].length > 10 ? 8 : 6)]);
stage('Review', 27, k => [`Practice: ${sets[k][1] || sets[k][0].split('').join(' ')}`, () => letters(sets[k][0], 10)]);
stage('Words', 60, k => [`Words ${k + 1}`, () => mix(4 + Math.floor(k / 3), [k < 20 ? 's' : k < 40 ? 'm' : 'l'])]);
stage('Sentences', 60, k => [`Sentences ${k + 1}`, () => Array.from({ length: 1 + Math.floor(k / 20) + (k % 2) }, () => rnd(allS)).join(' ')]);
stage('Numbers', 60, k => [`Numbers ${k + 1}`, () => mix(5 + Math.floor(k / 4), k < 20 ? ['d'] : k < 40 ? ['d', 's', 'm'] : ['d', 'y', 's', 'm'])]);
stage('Mixed', 65, k => [`Mixed ${k + 1}`, () => mix(6 + Math.floor(k / 3), ['s', 'm', 'l', 'd', 't'])]);
['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond'].forEach((r, ri) => stage(r, ri < 4 ? 40 : 41, k => [`${r} ${k + 1}`, () => mix(8 + ri * 6 + Math.floor(k / 4), [['s', 'm', 'l', 't'], ['m', 'l', 'd', 't'], ['m', 'l', 'd', 'y', 't'], ['l', 'd', 'y', 't'], ['l', 'd', 'y', 't', 'l']][ri])]));
let stg = 0, wv = -1;
const inf = { 'Home row': () => letters('asdfghjkl;', 5), 'All letters': () => letters('abcdefghijklmnopqrstuvwxyz', 5), 'Words': () => W(6, words.concat(long)), 'Numbers': () => letters('1234567890', 5) };
const ls = { get: k => { try { return localStorage.getItem(k) } catch (e) { return null } }, set: (k, v) => { try { localStorage.setItem(k, v) } catch (e) {} } };
let ac, snd = ls.get('tp_snd') !== '0';
const beep = (f, d, ty = 'square', v = .05, at = 0) => { if (!snd) return; try {
  ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at;
  o.type = ty; o.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d); } catch (e) {} };
const ok = () => beep(850 + Math.random() * 150, .045, 'triangle', .07), bad = () => beep(130, .16, 'sawtooth', .06), win = () => [523, 659, 784, 1047].forEach((f, n) => beep(f, .16, 'sine', .08, n * .12));
const boom = () => { if (matchMedia('(prefers-reduced-motion:reduce)').matches) return; const c = document.createElement('div'); c.className = 'tp-conf';
  for (let k = 0; k < 48; k++) { const p = document.createElement('i'); p.style.cssText = `--c:${Math.floor(Math.random() * 360)};--x:${(Math.random() - .5) * 900}px;--y:${Math.random() * 600 - 250}px;--r:${Math.random() * 900}deg`; c.append(p); }
  document.body.append(c); setTimeout(() => c.remove(), 1600); };
/* account + cloud progress */
let fb = null;
try { const B = 'https://www.gstatic.com/firebasejs/10.14.1/'; const [A, Au, F] = await Promise.all([import(B + 'firebase-app.js'), import(B + 'firebase-auth.js'), import(B + 'firebase-firestore.js')]);
  const app = A.initializeApp(cfg); fb = { Au, F, auth: Au.getAuth(app), db: F.getFirestore(app) }; } catch (e) {}
const blank = () => ({ unlocked: 1, best: {}, keys: 0 });
const guest = () => { try { return Object.assign(blank(), JSON.parse(ls.get('tp_p') || '{}')) } catch (e) { return blank() } };
let P = guest(), user = null;
const merge = (a, b) => { const r = { unlocked: Math.max(a.unlocked || 1, b.unlocked || 1), keys: (a.keys || 0) + (b.keys || 0), best: { ...a.best } };
  for (const k in b.best) { const x = r.best[k], y = b.best[k]; if (!x || y.wpm > x.wpm) r.best[k] = y } return r; };
root.innerHTML = '<div class="tp-auth"><div class="tp-me"><span></span><button type="button" class="ab"></button></div><div class="tp-form" hidden><input class="fn" placeholder="Name (for registering)" autocomplete="name"><input class="fe" type="email" placeholder="Email" autocomplete="email"><input class="fp" type="password" placeholder="Password (min 6)" autocomplete="current-password"><div class="fb"><button type="button" data-a="l">Login</button><button type="button" data-a="r">Register</button><button type="button" data-a="g">Google</button><button type="button" data-a="f" class="lk">Forgot password?</button></div><p class="fm" role="status"></p></div></div><div class="tp-lv"></div><div class="tp-bar"><label>∞ Unlimited: <select></select></label><button type="button" class="snd"></button></div><div class="tp-pad" tabindex="0" aria-label="Typing practice area"><div class="tp-chars"></div><p class="tp-hint"></p><div class="tp-kb"></div></div><div class="tp-prog"><i></i></div><div class="tp-stats"><span>Speed <b id="tpw">0</b> WPM</span><span>Accuracy <b id="tpa">100</b>%</span><span>Progress <b id="tpp">0</b></span></div><small class="tp-note">Click the practice area and start typing. 500 levels. You need 90-95% accuracy to pass a level.</small>';
const $ = s => root.querySelector(s), pad = $('.tp-pad'), chars = $('.tp-chars'), hint = $('.tp-hint'), kb = $('.tp-kb'), lv = $('.tp-lv'), sel = $('select'), sb = $('.snd'), form = $('.tp-form'), fm = $('.fm'), ab = $('.ab'), meT = $('.tp-me span');
const save = () => { if (user && fb) fb.F.setDoc(fb.F.doc(fb.db, 'users', user.uid), { name: user.displayName || user.email.split('@')[0], unlocked: P.unlocked, best: P.best, totalKeys: P.keys, updatedAt: fb.F.serverTimestamp() }, { merge: true }).catch(() => meT.textContent = 'Could not save. Check your internet connection or Firestore rules.'); else ls.set('tp_p', JSON.stringify(P)); };
const me = () => { const d = Object.keys(P.best).length, bw = Math.max(0, ...Object.values(P.best).map(b => b.wpm));
  meT.textContent = user ? `👤 ${user.displayName || user.email} · ${d} levels done · best ${bw} WPM · ${P.keys} keys` : 'Guest mode. Create an account to save your progress and continue anytime.';
  ab.textContent = user ? 'Sign out' : 'Login / Register'; form.hidden = form.hidden || !!user; };
ab.onclick = () => user ? fb.Au.signOut(fb.auth) : (fb ? (form.hidden = !form.hidden) : meT.textContent = 'Firebase could not load.');
const em = { 'auth/invalid-credential': 'Wrong email or password.', 'auth/email-already-in-use': 'An account with this email already exists. Please log in.', 'auth/weak-password': 'Password must be at least 6 characters.', 'auth/invalid-email': 'Invalid email address.', 'auth/operation-not-allowed': 'This sign-in method is not enabled in Firebase.', 'auth/popup-closed-by-user': '', 'auth/missing-password': 'Please enter a password.' };
form.onclick = async e => { const a = e.target.dataset.a; if (!a || !fb) return; const { Au, auth } = fb, mail = $('.fe').value.trim(), pw = $('.fp').value; fm.textContent = '';
  try { if (a === 'l') await Au.signInWithEmailAndPassword(auth, mail, pw);
    else if (a === 'r') { const c = await Au.createUserWithEmailAndPassword(auth, mail, pw); await Au.updateProfile(c.user, { displayName: $('.fn').value.trim() || mail.split('@')[0] }); user = c.user; save(); me(); }
    else if (a === 'g') await Au.signInWithPopup(auth, new Au.GoogleAuthProvider());
    else { await Au.sendPasswordResetEmail(auth, mail); fm.textContent = 'Password reset email sent.'; } }
  catch (err) { fm.textContent = em[err.code] ?? err.code; } };
if (fb) fb.Au.onAuthStateChanged(fb.auth, async u => { user = u;
  if (u) { try { const s = await fb.F.getDoc(fb.F.doc(fb.db, 'users', u.uid)), c = s.exists() ? s.data() : {};
      P = merge({ unlocked: c.unlocked || 1, keys: c.totalKeys || 0, best: c.best || {} }, guest()); ls.set('tp_p', ''); save(); } catch (e) { fm.textContent = 'Could not load progress (publish the Firestore rules).'; } }
  else P = guest();
  me(); start(Math.min(P.unlocked - 1, levels.length - 1)); });
Object.keys(inf).forEach(k => sel.add(new Option(k, k)));
const keys = {}, mk = (c, label, w) => { const k = document.createElement('i'); k.textContent = label || c; k.style.setProperty('--h', hues[fo[c]]); if (w) k.style.flex = w; keys[c] = k; return k; };
rows.forEach(r => { const d = document.createElement('div'); [...r].forEach(c => d.append(mk(c))); kb.append(d); });
const sp = document.createElement('div'); sp.append(mk(' ', 'space', 6)); kb.append(sp);
/* animated 3D hands */
const hw = document.createElement('span'); hw.className = 'tp-hands'; kb.append(hw);
const HOME = ['a', 's', 'd', 'f', ' ', 'j', 'k', 'l', ';'], Fg = [], Pm = [document.createElement('b'), document.createElement('b')];
const SK = 'M7 300C7 210 9 130 13 66C15 26 22 3 30 3S45 26 47 66C51 130 53 210 53 300Z';
const FS = `<svg viewBox="0 0 60 300" preserveAspectRatio="none"><path class="sk" d="${SK}"/><path class="tn" d="${SK}"/><ellipse class="nl" cx="30" cy="36" rx="11" ry="17"/><path class="cr" d="M14 128Q30 136 46 128M12 208Q30 217 48 208"/></svg>`;
const PS = '<svg viewBox="0 0 200 300" preserveAspectRatio="none"><path class="sk" d="M10 36Q10 8 40 8H160Q192 8 194 36C199 82 196 124 177 154C166 172 162 200 160 300H54C52 200 44 170 27 140C10 112 8 72 10 36Z"/><path class="cr" d="M30 72Q100 96 172 62M146 96Q118 136 124 190"/></svg>';
hw.insertAdjacentHTML('afterbegin', '<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="skin" x1="0" x2="1"><stop offset="0" stop-color="hsl(16 45% 56%)" stop-opacity=".62"/><stop offset=".35" stop-color="hsl(26 65% 76%)" stop-opacity=".52"/><stop offset=".62" stop-color="hsl(28 70% 83%)" stop-opacity=".46"/><stop offset="1" stop-color="hsl(16 45% 54%)" stop-opacity=".62"/></linearGradient></defs></svg>');
Pm.forEach((p, n) => { p.className = 'hp'; p.innerHTML = PS; if (n) p.style.transform = 'scaleX(-1)'; hw.append(p); });
for (let n = 0; n < 10; n++) { const e = document.createElement('b'); e.className = 'hf'; e.innerHTML = FS; hw.append(e); Fg.push({ el: e }); }
let actF = null;
const setHands = c => { Fg.forEach(f => { f.el.style.transform = f.rot ? `rotate(${f.rot}rad)` : ''; f.el.classList.remove('act'); }); actF = null; if (!c || !keys[c] || !Fg[0].w) return;
  let fi = fo[c]; if (fi === 4) fi = i % 2 ? 4 : 9;
  const f = Fg[fi], k = keys[c]; actF = f; f.el.classList.add('act');
  if (fi !== 4 && fi !== 9) { const dx = k.offsetLeft + k.offsetWidth / 2 - f.bx, dy = k.offsetTop + k.offsetHeight / 2 - f.by;
    f.el.style.transform = `rotate(${Math.atan2(dx, -dy)}rad) scaleY(${Math.hypot(dx, dy) / (f.l - f.w / 2)})`; } };
const layout = () => { const kw = keys.a.offsetWidth; if (!kw) return; const W = kw * .86, L = kw * 4.1, sp = keys[' '];
  Fg.forEach((f, fi) => { const th = fi === 4 || fi === 9, w = th ? W * 1.15 : W, l = th ? L * .46 : L * [.84, .98, 1.06, .98, 0, .98, 1.06, .98, .84][fi % 9 === fi ? fi : 4];
    const x = th ? sp.offsetLeft + sp.offsetWidth * (fi === 4 ? .4 : .6) : keys[HOME[fi]].offsetLeft + keys[HOME[fi]].offsetWidth / 2, y = th ? sp.offsetTop + sp.offsetHeight / 2 : keys[HOME[fi]].offsetTop + keys[HOME[fi]].offsetHeight / 2;
    const rot = fi === 4 ? .3 : fi === 9 ? -.3 : 0, bx = x - (l - w / 2) * Math.sin(rot), by = y + (l - w / 2) * Math.cos(rot);
    Object.assign(f, { x, y, w, l, rot, bx, by }); Object.assign(f.el.style, { width: w + 'px', height: l + 'px', left: bx - w / 2 + 'px', top: by - l + 'px', transform: rot ? `rotate(${rot}rad)` : '' }); });
  [[0, 3], [5, 8]].forEach(([a, b], n) => { const x0 = Math.min(Fg[a].x, Fg[b].x) - W * .75, x1 = Math.max(Fg[a].x, Fg[b].x) + W * .75;
    Object.assign(Pm[n].style, { left: x0 + 'px', width: x1 - x0 + 'px', top: kb.offsetHeight - kw * .45 + 'px', height: kw * 4.8 + 'px' }); });
  setHands(done ? null : text[i]); };
new ResizeObserver(layout).observe(kb);
let text = '', i = 0, err = 0, typed = 0, t0 = 0, done = false, passed = false, cur = 0, mode = 'lv', boxes = [];
const snbtn = () => sb.textContent = snd ? '🔊 Sound on' : '🔇 Sound off';
sb.onclick = () => { snd = !snd; ls.set('tp_snd', snd ? '1' : '0'); snbtn(); ok(); pad.focus(); }; snbtn();
const cards = () => { lv.innerHTML = ''; const st = document.createElement('div'); st.className = 'tp-st';
  stages.forEach(([nm, x, y], si) => { const b = document.createElement('button'); b.type = 'button'; b.className = si === stg ? 'on' : ''; b.textContent = `${nm} ${Math.max(0, Math.min(y, P.unlocked - 1) - x)}/${y - x}`; b.onclick = () => { stg = si; cards(); }; st.append(b); }); lv.append(st);
  const g = document.createElement('div'); g.className = 'tp-grid'; const [, x, y] = stages[stg];
  for (let n = x; n < y; n++) { const b = document.createElement('button'); b.type = 'button'; const lock = n >= P.unlocked, bs = P.best[n];
    b.className = 'lvc' + (lock ? ' lock' : '') + (mode === 'lv' && n === cur ? ' on' : ''); b.innerHTML = `<b>${n + 1}</b><em>${lock ? '🔒' : n < P.unlocked - 1 ? '✓' : '▶'}</em><span>${levels[n][0]}${bs ? `<br>★ ${bs.wpm} WPM` : ''}</span>`;
    b.onclick = () => { if (lock) return bad(); start(n); pad.focus(); }; g.append(b); }
  const u = document.createElement('button'); u.type = 'button'; u.className = 'lvc inf' + (mode === 'inf' ? ' on' : ''); u.innerHTML = '<b>∞</b><em></em><span>Unlimited practice</span>'; u.onclick = () => { start('inf'); pad.focus(); }; g.append(u); [...g.children].forEach((c, k) => c.style.setProperty('--d', k * 22 + 'ms')); lv.append(g); };
const add = s => [...s].forEach(c => { const b = document.createElement('span'); b.textContent = c === ' ' ? '␣' : c; chars.append(b); boxes.push(b); });
const wpm = () => { const m = (Date.now() - t0) / 60000; return t0 && m > 0 ? Math.round(typed / 5 / m) : 0; };
const acc = () => typed + err ? Math.round(typed / (typed + err) * 100) : 100;
const need = () => 90 + Math.min(5, Math.floor(cur / 100));
const stat = () => { $('.tp-prog i').style.width = (mode === 'inf' ? typed % 100 : Math.round(i / text.length * 100)) + '%'; $('#tpw').textContent = wpm(); $('#tpa').textContent = acc(); $('#tpp').textContent = mode === 'inf' ? '∞' : Math.round(i / text.length * 100) + '%'; };
const mark = () => { const w = Math.floor(Math.min(i, text.length - 1) / 30) * 30; if (w !== wv) { wv = w; chars.innerHTML = ''; boxes = []; add(text.slice(w, w + 60)); }
  boxes.forEach((b, n) => b.className = w + n < i ? 'ok' : w + n === i ? 'now' : '');
  Object.values(keys).forEach(k => k.classList.remove('nx'));
  if (done) { hint.innerHTML = passed ? `Level ${cur + 1} complete! ${wpm()} WPM, ${acc()}%. Press <b>Enter</b> for the next level.` : `${acc()}% accuracy. ${need()}% needed. Press <b>Enter</b> to try again.`; setHands(null); return; }
  const c = text[i]; keys[c] && keys[c].classList.add('nx');
  hint.innerHTML = `${mode === 'inf' ? '∞ ' : `Level ${cur + 1} · need ${need()}% · `}Next: <b>${c === ' ' ? 'space' : c}</b> — use your ${names[fo[c]]}`; setHands(c); };
function start(n) {
  if (n === 'inf') { mode = 'inf'; text = inf[sel.value]() + ' ' + inf[sel.value](); } else { mode = 'lv'; if (n !== undefined) cur = n; text = levels[cur][1](); stg = stages.findIndex(([, x, y]) => cur >= x && cur < y); }
  i = err = typed = t0 = 0; done = passed = false; wv = -1; cards(); stat(); mark(); }
lv.addEventListener('pointermove', e => { const c = e.target.closest('.lvc'); if (!c || c.classList.contains('lock')) return; const r = c.getBoundingClientRect();
  c.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 18 + 'deg'); c.style.setProperty('--rx', -((e.clientY - r.top) / r.height - .5) * 18 + 'deg'); });
lv.addEventListener('pointerout', e => { const c = e.target.closest('.lvc'); if (c) { c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); } });
sel.onchange = () => { start('inf'); pad.focus(); };
pad.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 'Enter' && done) { e.preventDefault(); return start(passed && cur + 1 < levels.length ? cur + 1 : cur); }
  if (e.key.length !== 1 || done) return; e.preventDefault();
  const k = keys[e.key.toLowerCase()]; if (k) { k.classList.add('pr'); setTimeout(() => k.classList.remove('pr'), 120); }
  if (actF) { actF.el.classList.remove('tap'); void actF.el.offsetWidth; actF.el.classList.add('tap'); }
  if (!t0) t0 = Date.now();
  if (e.key === text[i]) { i++; typed++; ok();
    if (mode === 'inf') { if (typed % 100 === 0) { P.keys += 100; save(); me(); } if (text.length - i < 80) text += ' ' + inf[sel.value](); }
    else if (i >= text.length) { done = true; passed = acc() >= need(); P.keys += typed;
      if (passed) { if (cur + 1 >= P.unlocked) P.unlocked = Math.min(cur + 2, levels.length + 1); const b = P.best[cur], w = wpm(); if (!b || w > b.wpm) P.best[cur] = { wpm: w, acc: acc() }; win(); boom(); } else bad();
      save(); cards(); me(); } }
  else { err++; bad(); const bi = boxes[i - wv]; if (bi) { bi.classList.add('bad'); setTimeout(() => bi.classList.remove('bad'), 250); } }
  stat(); mark(); });
me(); if (!fb) start(Math.min(P.unlocked - 1, levels.length - 1));
