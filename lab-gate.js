/* 3D Lab on/off switch.
   Admin panel (/admin -> "Lab" tab) writes Firestore doc settings/lab {enabled, message}.
   This script reads it (public read, via REST) and shows a "lab closed" screen when enabled == false.
   Missing doc / network error = lab stays ON. */
(function () {
  var PID = 'ruhulamin-c2bca', KEY = 'AIzaSyBMAWbgJlmrhvl_Lgej0DivTU4AlNw2uo8'; // same as firebase-config.js
  var URL = 'https://firestore.googleapis.com/v1/projects/' + PID + '/databases/(default)/documents/settings/lab?key=' + KEY;
  var ov = null;
  function show(msg) {
    if (ov) { ov.querySelector('p').textContent = msg; return; }
    ov = document.createElement('div');
    ov.id = 'labOff';
    ov.style.cssText = 'position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;background:#08121d;color:#e8eef5;font:16px/1.7 "Noto Sans Bengali","Nirmala UI",system-ui,sans-serif;text-align:center;padding:24px';
    ov.innerHTML = '<div style="max-width:440px"><div style="font-size:54px">🔒</div><h1 style="font-size:22px;margin:8px 0">ল্যাব এখন বন্ধ আছে</h1><p style="color:#8da0b5;margin:0 0 22px"></p><a href="/" style="display:inline-block;border:1.5px solid #45d3bd;color:#45d3bd;border-radius:8px;padding:9px 18px;text-decoration:none;font-weight:600">← হোমে ফিরুন</a></div>';
    ov.querySelector('p').textContent = msg;
    (document.body || document.documentElement).appendChild(ov);
  }
  function hide() { if (ov) { ov.remove(); ov = null; } }
  function check() {
    fetch(URL, { cache: 'no-store' })
      .then(function (r) { return r.status === 404 ? null : r.json(); })
      .then(function (d) {
        var f = d && d.fields;
        var on = !f || !f.enabled || f.enabled.booleanValue !== false;
        if (on) hide();
        else show((f.message && f.message.stringValue) || 'অনুগ্রহ করে একটু পরে আবার চেষ্টা করুন।');
      })
      .catch(function () {});
  }
  check();
  setInterval(check, 60000);
})();
