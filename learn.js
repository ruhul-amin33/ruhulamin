(() => {
const L = window.LEARN, root = document.getElementById('lr'), $ = s => root.querySelector(s);
let lang = 'python', idx = 0, py = null;
const getDone = () => { try { return JSON.parse(localStorage.getItem('lr_done') || '{}') } catch (e) { return {} } };
const setDone = d => { try { localStorage.setItem('lr_done', JSON.stringify(d)) } catch (e) {} };
root.innerHTML = '<div class="lr-tabs"></div><div class="lr-grid"><aside class="lr-side"></aside><main class="lr-main"><article class="lr-lesson"></article><section class="lr-lab"><div class="lr-bar"><b>▶ Try it yourself</b><span><button type="button" class="rs">Reset</button><button type="button" class="run">Run ▶</button></span></div><div class="lr-split"><textarea class="lr-code" spellcheck="false" aria-label="Code editor"></textarea><div class="lr-out"><pre></pre><iframe sandbox="allow-scripts" title="Output"></iframe></div></div><small>Tip: press Ctrl + Enter to run.</small></section><nav class="lr-nav"></nav></main></div>';
const tabs = $('.lr-tabs'), side = $('.lr-side'), les = $('.lr-lesson'), ta = $('.lr-code'), pre = $('.lr-out pre'), fr = $('iframe'), nav = $('.lr-nav');
const go = (l, i) => { location.hash = `${l}/${i}`; };
function render() {
  const D = getDone(), T = L[lang], c = T.lessons[idx];
  tabs.innerHTML = ''; Object.keys(L).forEach(k => { const b = document.createElement('button'); b.type = 'button'; b.className = k === lang ? 'on' : ''; b.textContent = `${L[k].icon} ${L[k].name}`; b.onclick = () => go(k, 0); tabs.append(b); });
  side.innerHTML = `<h3>${T.name} Tutorial</h3>`; T.lessons.forEach((x, n) => { const a = document.createElement('a'); a.href = `#${lang}/${n}`; a.className = n === idx ? 'on' : ''; a.innerHTML = `<i>${(D[lang] || []).includes(n) ? '✓' : n + 1}</i>${x.t}`; side.append(a); });
  les.innerHTML = `<small>${T.name} · Lesson ${idx + 1} of ${T.lessons.length}</small><h1>${c.t}</h1><p>${c.d}</p>`;
  ta.value = c.c; pre.textContent = ''; fr.srcdoc = ''; show(T.type === 'html');
  nav.innerHTML = ''; const mk = (txt, fn, cls) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = txt; b.className = cls || ''; b.onclick = fn; nav.append(b); };
  if (idx > 0) mk('← Previous', () => go(lang, idx - 1));
  mk(idx < T.lessons.length - 1 ? 'Complete & Next →' : 'Complete ✓', () => { const d = getDone(); d[lang] = [...new Set([...(d[lang] || []), idx])]; setDone(d); idx < T.lessons.length - 1 ? go(lang, idx + 1) : render(); }, 'p');
  window.scrollTo({ top: 0 });
}
const show = html => { fr.style.display = html ? 'block' : 'none'; pre.style.display = html ? 'none' : 'block'; };
const route = () => { const [l, i] = location.hash.slice(1).split('/'); lang = L[l] ? l : 'python'; idx = Math.min(Math.max(+i || 0, 0), L[lang].lessons.length - 1); render(); };
window.addEventListener('hashchange', route);
window.addEventListener('message', e => { if (e.source === fr.contentWindow && e.data && e.data.lr) pre.textContent += e.data.v + '\n'; });
async function run() {
  const code = ta.value, T = L[lang]; pre.textContent = '';
  if (T.type === 'html') { show(true); fr.srcdoc = code; return; }
  show(false);
  if (T.type === 'js') { fr.srcdoc = '<script>const p=(...a)=>parent.postMessage({lr:1,v:a.map(x=>typeof x==="object"?JSON.stringify(x):String(x)).join(" ")},"*");console.log=console.info=console.warn=console.error=p;onerror=m=>p("Error: "+m);try{' + code.replace(/<\/script>/gi, '<\\/script>') + '}catch(e){p("Error: "+e.message)}<\/script>'; setTimeout(() => { if (!pre.textContent) pre.textContent = '(no output)'; }, 700); return; }
  pre.textContent = 'Loading Python… (first run only, about 10 MB)';
  try {
    if (!py) { await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js'; s.onload = ok; s.onerror = no; document.head.append(s); }); py = await loadPyodide(); }
    pre.textContent = ''; py.setStdout({ batched: s => pre.textContent += s + '\n' }); py.setStderr({ batched: s => pre.textContent += s + '\n' });
    await py.runPythonAsync(code); if (!pre.textContent) pre.textContent = '(no output)';
  } catch (e) { pre.textContent = (pre.textContent.startsWith('Loading') ? '' : pre.textContent) + String(e.message || e).split('\n').slice(-5).join('\n'); }
}
$('.run').onclick = run; $('.rs').onclick = () => { ta.value = L[lang].lessons[idx].c; pre.textContent = ''; };
ta.addEventListener('keydown', e => {
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); run(); }
  if (e.key === 'Tab') { e.preventDefault(); const s = ta.selectionStart; ta.setRangeText('    ', s, ta.selectionEnd, 'end'); }
});
route();
})();
