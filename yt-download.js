(() => {
  const $ = id => document.getElementById(id);
  const form = $('ytForm'), input = $('ytUrl'), msg = $('ytMsg'), prev = $('ytPrev'), btn = $('ytBtn'), save = $('ytSave');
  const idOf = v => v.match(/(?:v=|youtu\.be\/|shorts\/|live\/|embed\/)([\w-]{11})/)?.[1];
  const reset = () => { save.hidden = true; msg.textContent = ''; };

  input.addEventListener('input', () => {
    const id = idOf(input.value);
    prev.hidden = !id;
    if (id) prev.src = `https://i.ytimg.com/vi/${id}/mqdefault.jpg`;
    reset();
  });
  form.addEventListener('change', reset);

  form.addEventListener('submit', async e => {
    e.preventDefault();
    reset();
    btn.disabled = true;
    msg.textContent = 'Preparing your file…';
    let url = input.value.trim();
    if (!/^https?:/.test(url)) url = 'https://' + url;
    url = url.replace(/^http:/, 'https:');
    try {
      const r = await fetch('/api/yt', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, quality: form.elements.quality.value })
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      save.href = d.url;
      save.hidden = false;
      msg.textContent = 'Ready: ' + (d.filename || 'your file');
    } catch (err) {
      msg.textContent = err instanceof SyntaxError || err instanceof TypeError ? 'Could not reach the server. Check your connection and try again.' : err.message;
    } finally { btn.disabled = false; }
  });
})();
