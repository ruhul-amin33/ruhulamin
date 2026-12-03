/* 3D Lab switches.
   Admin panel (/admin -> "Lab" tab) writes Firestore doc settings/lab:
     { enabled: bool, robotics: bool, electronics: bool, message: string }
   enabled  == false -> every lab page shows the "lab closed" screen.
   robotics == false -> Robotics World is hidden from the home page and /lab,
                        and /breadboard shows a "closed" screen.
   electronics == false -> Electronics II Lab is hidden from the home page and /lab,
                        and /electronics-lab shows a "closed" screen.
   Missing doc / network error = everything stays ON. */
(function () {
  var PID = 'ruhulamin-c2bca', KEY = 'AIzaSyBMAWbgJlmrhvl_Lgej0DivTU4AlNw2uo8'; // same as firebase-config.js
  var URL = 'https://firestore.googleapis.com/v1/projects/' + PID + '/databases/(default)/documents/settings/lab?key=' + KEY;
  var P = location.pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/';
  var isHome = P === '/' || P === '/index';
  var isRobotics = /^\/breadboard/.test(P);
  var isElectronics = /^\/electronics-lab/.test(P);
  var ov = null;

  function show(title, msg) {
    if (ov) { ov.querySelector('h1').textContent = title; ov.querySelector('p').textContent = msg; return; }
    ov = document.createElement('div');
    ov.id = 'labOff';
    ov.style.cssText = 'position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;background:#08121d;color:#e8eef5;font:16px/1.7 "Noto Sans Bengali","Nirmala UI",system-ui,sans-serif;text-align:center;padding:24px';
    ov.innerHTML = '<div style="max-width:440px"><div style="font-size:54px">🔒</div><h1 style="font-size:22px;margin:8px 0"></h1><p style="color:#8da0b5;margin:0 0 22px"></p><a href="/" style="display:inline-block;border:1.5px solid #45d3bd;color:#45d3bd;border-radius:8px;padding:9px 18px;text-decoration:none;font-weight:600">← হোমে ফিরুন</a></div>';
    ov.querySelector('h1').textContent = title;
    ov.querySelector('p').textContent = msg;
    (document.body || document.documentElement).appendChild(ov);
  }
  function hide() { if (ov) { ov.remove(); ov = null; } }

  function apply(cfg) {
    var msg = cfg.message || 'অনুগ্রহ করে একটু পরে আবার চেষ্টা করুন।';
    // 1) hide / show the optional lab cards on hub pages
    ['robotics', 'electronics'].forEach(function (k) {
      document.querySelectorAll('[data-lab="' + k + '"]').forEach(function (c) {
        c.hidden = cfg[k] === false;
        c.style.display = cfg[k] === false ? 'none' : '';
      });
    });
    // fix the grid layout for 1 / 2 / 3 visible cards
    document.querySelectorAll('.labgrid').forEach(function (g) {
      var n = 0;
      g.querySelectorAll('.labcard').forEach(function (c) { if (c.style.display !== 'none') n++; });
      g.classList.toggle('one', n === 1);
      g.classList.toggle('three', n === 3);
    });
    // 2) closed screens (never on the home page)
    if (isHome) return;
    if (!cfg.enabled) show('ল্যাব এখন বন্ধ আছে', msg);
    else if (isRobotics && cfg.robotics === false) show('Robotics World এখন বন্ধ আছে', msg);
    else if (isElectronics && cfg.electronics === false) show('Electronics II Lab এখন বন্ধ আছে', msg);
    else hide();
  }

  // apply the last known state instantly, so a hidden card never flashes
  try { var c0 = JSON.parse(localStorage.getItem('labcfg') || 'null'); if (c0) apply(c0); } catch (e) {}

  function check() {
    fetch(URL, { cache: 'no-store' })
      .then(function (r) { return r.status === 404 ? null : r.json(); })
      .then(function (d) {
        var f = (d && d.fields) || {};
        var cfg = {
          enabled: !f.enabled || f.enabled.booleanValue !== false,
          robotics: !f.robotics || f.robotics.booleanValue !== false,
          electronics: !f.electronics || f.electronics.booleanValue !== false,
          message: (f.message && f.message.stringValue) || ''
        };
        try { localStorage.setItem('labcfg', JSON.stringify(cfg)); } catch (e) {}
        apply(cfg);
      })
      .catch(function () {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', check); else check();
  setInterval(check, 60000);
})();
