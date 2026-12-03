/* MACHINE LAB + ROBOTICS LAB visit tracker.
   Each visit = one Firestore doc in "labVisits": { vid, device, lab ('machine'|'robotics'|'electronics'), dur (seconds on page), createdAt, lastAt }.
   Admin panel -> "Visits" tab reads them (filter: All / Machine Lab / Robotics Lab). No personal data (no IP, no name): only a random visitor id.
   Your own browser is skipped once you have opened /admin (localStorage "nocount"). */
(function () {
  try { if (localStorage.getItem('nocount')) return; } catch (e) {}
  var PID = 'ruhulamin-c2bca', KEY = 'AIzaSyBMAWbgJlmrhvl_Lgej0DivTU4AlNw2uo8';
  var DOC = 'projects/' + PID + '/databases/(default)/documents';
  var COMMIT = 'https://firestore.googleapis.com/v1/' + DOC + ':commit?key=' + KEY;
  function rnd(n) { var s = '', a = 'abcdefghijklmnopqrstuvwxyz0123456789'; for (var i = 0; i < n; i++) s += a[Math.floor(Math.random() * a.length)]; return s; }
  var vid; try { vid = localStorage.getItem('vid'); if (!vid) { vid = rnd(16); localStorage.setItem('vid', vid); } } catch (e) { vid = rnd(16); }
  var name = DOC + '/labVisits/' + rnd(20);
  var device = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? 'mobile' : 'desktop';
  var lab = /^\/breadboard/.test(location.pathname) ? 'robotics' : /^\/electronics-lab/.test(location.pathname) ? 'electronics' : 'machine';
  var dur = 0, sent = -1, created = false, last = Date.now();
  var T = [{ fieldPath: 'lastAt', setToServerValue: 'REQUEST_TIME' }];

  function post(w, keep) {
    try { fetch(COMMIT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ writes: [w] }), keepalive: !!keep }).catch(function () {}); } catch (e) {}
  }
  function create() {
    created = true;
    post({ update: { name: name, fields: { vid: { stringValue: vid }, device: { stringValue: device }, lab: { stringValue: lab }, dur: { integerValue: '0' } } },
      updateTransforms: T.concat([{ fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' }]), currentDocument: { exists: false } });
  }
  function save(keep) {
    if (!created || dur === sent || dur > 21600) return;
    sent = dur;
    post({ update: { name: name, fields: { dur: { integerValue: String(dur) } } }, updateMask: { fieldPaths: ['dur'] }, updateTransforms: T, currentDocument: { exists: true } }, keep);
  }
  function tick() {
    var now = Date.now();
    if (document.visibilityState === 'visible') {
      if (!created) create();
      else dur += Math.min(10, Math.round((now - last) / 1000));
    }
    last = now;
  }
  setInterval(tick, 5000);
  setInterval(function () { save(false); }, 30000);
  document.addEventListener('visibilitychange', function () { tick(); if (document.visibilityState === 'hidden') save(true); });
  addEventListener('pagehide', function () { tick(); save(true); });
  if (document.visibilityState === 'visible') create();
})();
