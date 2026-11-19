(() => {
const L = window.LEARN, root = document.getElementById('lr'), $ = s => root.querySelector(s);
const LVL = { 'Classes & OOP': 'Intermediate', 'File Handling': 'Intermediate', 'NumPy & Pandas': 'Advanced', 'Data Structures': 'Advanced', 'Algorithms': 'Advanced' };
Object.values(L).forEach(T => { let lv = 'Beginner'; T.lessons.forEach(x => { if (!x.g) { if (x.l) lv = x.l; x.g = lv; } x.l = LVL[x.g] || x.g; }); });
const SQLB = 'https://cdn.jsdelivr.net/npm/sql.js@1.10.3/dist/', esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
let lang = 'python', idx = 0, py = null, sq = null;
const getDone = () => { try { return JSON.parse(localStorage.getItem('lr_done') || '{}') } catch (e) { return {} } };
const setDone = d => { try { localStorage.setItem('lr_done', JSON.stringify(d)) } catch (e) {} };
root.innerHTML = '<div class="lr-tabs"></div><div class="lr-grid"><aside class="lr-side"></aside><main class="lr-main"><article class="lr-lesson"></article><section class="lr-lab"><div class="lr-bar"><b>▶ Try it yourself</b><span><button type="button" class="ot">Open ↗</button><button type="button" class="rs">Reset</button><button type="button" class="run">Run ▶</button></span></div><div class="lr-split"><textarea class="lr-code" spellcheck="false" aria-label="Code editor"></textarea><div class="lr-out"><pre></pre><iframe sandbox="allow-scripts" title="Output"></iframe></div></div><small>Tip: press Ctrl + Enter to run.</small></section><nav class="lr-nav"></nav></main></div>';
const tabs = $('.lr-tabs'), side = $('.lr-side'), les = $('.lr-lesson'), ta = $('.lr-code'), pre = $('.lr-out pre'), nav = $('.lr-nav'); let fr = $('iframe');
const setFrame = code => { const n = document.createElement('iframe'); n.setAttribute('sandbox', 'allow-scripts'); n.title = 'Output'; n.style.display = fr.style.display; fr.replaceWith(n); fr = n; n.srcdoc = code; };
const go = (l, i) => { location.hash = `${l}/${i}`; };
function render() {
  const D = getDone(), T = L[lang], c = T.lessons[idx];
  tabs.innerHTML = ''; Object.keys(L).forEach(k => { const b = document.createElement('button'); b.type = 'button'; b.className = k === lang ? 'on' : ''; b.textContent = `${L[k].icon} ${L[k].name}`; b.onclick = () => go(k, 0); tabs.append(b); });
  side.innerHTML = `<h3>${T.name} Tutorial</h3>`; T.lessons.forEach((x, n) => { if (!n || x.g !== T.lessons[n - 1].g) { const h = document.createElement('h4'); h.className = 'lv'; h.textContent = x.g; side.append(h); } const a = document.createElement('a'); a.href = `#${lang}/${n}`; a.className = n === idx ? 'on' : ''; a.innerHTML = `<i>${(D[lang] || []).includes(n) ? '✓' : n + 1}</i>${x.t}`; side.append(a); });
  les.innerHTML = `<small>${T.name} · <span class="lvb">${c.l}</span> · Lesson ${idx + 1} of ${T.lessons.length}</small><h1>${c.t}</h1><p>${c.d}</p>`;
  ta.value = c.c; pre.textContent = ''; setFrame(''); const isH = (c.r || T.type) === 'html'; show(isH); if (isH) run();
  nav.innerHTML = ''; const mk = (txt, fn, cls) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = txt; b.className = cls || ''; b.onclick = fn; nav.append(b); };
  if (idx > 0) mk('← Previous', () => go(lang, idx - 1));
  mk(idx < T.lessons.length - 1 ? 'Complete & Next →' : 'Complete ✓', () => { const d = getDone(); d[lang] = [...new Set([...(d[lang] || []), idx])]; setDone(d); idx < T.lessons.length - 1 ? go(lang, idx + 1) : render(); }, 'p');
  window.scrollTo({ top: 0 });
}
const show = html => { fr.style.display = html ? 'block' : 'none'; pre.style.display = html ? 'none' : 'block'; $('.ot').style.display = html ? '' : 'none'; };
const route = () => { const [l, i] = location.hash.slice(1).split('/'); lang = L[l] ? l : 'python'; idx = Math.min(Math.max(+i || 0, 0), L[lang].lessons.length - 1); render(); };
window.addEventListener('hashchange', route);
window.addEventListener('message', e => { if (e.source === fr.contentWindow && e.data && e.data.lr) pre.textContent += e.data.v + '\n'; });
async function run() {
  const code = ta.value, T = L[lang], ty = T.lessons[idx].r || T.type; pre.textContent = '';
  if (ty === 'html') { show(true); setFrame(code); return; }
  show(false);
  if (ty === 'js') { setFrame('<script>const p=(...a)=>parent.postMessage({lr:1,v:a.map(x=>typeof x==="object"?JSON.stringify(x):String(x)).join(" ")},"*");console.log=console.info=console.warn=console.error=p;onerror=m=>p("Error: "+m);try{' + code.replace(/<\/script>/gi, '<\\/script>') + '}catch(e){p("Error: "+e.message)}<\/script>'); setTimeout(() => { if (!pre.textContent) pre.textContent = '(no output)'; }, 700); return; }
  if (ty === 'sql') { pre.textContent = 'Loading SQL engine… (first run only)';
    try { if (!sq) { await new Promise((ok, no) => { const s = document.createElement('script'); s.src = SQLB + 'sql-wasm.js'; s.onload = ok; s.onerror = no; document.head.append(s); }); sq = await initSqlJs({ locateFile: f => SQLB + f }); }
      const db = new sq.Database(), res = db.exec(code); db.close();
      pre.innerHTML = res.length ? res.map(r => '<table><tr>' + r.columns.map(c => '<th>' + esc(c) + '</th>').join('') + '</tr>' + r.values.map(v => '<tr>' + v.map(c => '<td>' + esc(c === null ? 'NULL' : c) + '</td>').join('') + '</tr>').join('') + '</table>').join('') : '(query ran, no rows to show)';
    } catch (e) { pre.textContent = 'Error: ' + (e.message || e); } return; }
  pre.textContent = 'Loading Python… (first run only, about 10 MB)';
  try {
    if (!py) { await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js'; s.onload = ok; s.onerror = no; document.head.append(s); }); py = await loadPyodide(); }
    pre.textContent = 'Loading Python packages… (first time only)'; await py.loadPackagesFromImports(code); pre.textContent = ''; py.setStdout({ batched: s => pre.textContent += s + '\n' }); py.setStderr({ batched: s => pre.textContent += s + '\n' });
    await py.runPythonAsync(code); if (!pre.textContent) pre.textContent = '(no output)';
  } catch (e) { pre.textContent = (pre.textContent.startsWith('Loading') ? '' : pre.textContent) + String(e.message || e).split('\n').slice(-5).join('\n'); }
}
$('.ot').onclick = () => window.open(URL.createObjectURL(new Blob([ta.value], { type: 'text/html' })), '_blank');
let live; ta.addEventListener('input', () => { if ((L[lang].lessons[idx].r || L[lang].type) === 'html') { clearTimeout(live); live = setTimeout(run, 500); } });
$('.run').onclick = run; $('.rs').onclick = () => { ta.value = L[lang].lessons[idx].c; pre.textContent = ''; };
ta.addEventListener('keydown', e => {
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); run(); }
  if (e.key === 'Tab') { e.preventDefault(); const s = ta.selectionStart; ta.setRangeText('    ', s, ta.selectionEnd, 'end'); }
});
route();
})();
