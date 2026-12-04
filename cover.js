(function () {
'use strict';
var KEY = 'cover.v2';
var LOGO = 'assets/sec-logo.png';
var W = 794, H = 1123;
var TPL = [null,
  { n: 'Classic (old)', c1: '#1b2a6b', c2: '#9a1b2e', off: true },
  { n: 'Modern',  c1: '#0d5561', c2: '#f2a93b' },
  { n: 'Elegant', c1: '#2b2b2b', c2: '#8a1c2b' },
  { n: 'Royal',   c1: '#12263f', c2: '#c9a227' },
  { n: 'Corporate', c1: '#0b3d91', c2: '#f26b1d' },
  { n: 'Heritage',  c1: '#6b1d2a', c2: '#b08d3c' },
  { n: 'Swiss',     c1: '#111111', c2: '#e63946' },
  { n: 'Aurora',    c1: '#5b2a86', c2: '#c2185b' },
  { n: 'Minimal',   c1: '#1f2937', c2: '#10b981' },
  { n: 'Twin Band', c1: '#14365d', c2: '#e0a82e' },
  { n: 'Emerald',   c1: '#0f5c4d', c2: '#e9b949' },
  { n: 'Geometric', c1: '#0f3d6e', c2: '#e4572e' },
  { n: 'Ribbon',    c1: '#7a1f3d', c2: '#f0a500' },
  { n: 'Blueprint', c1: '#1d4e89', c2: '#f28f3b' },
  { n: 'Sunset',    c1: '#c2185b', c2: '#f59e0b' },
  { n: 'Academic',  c1: '#2c3e50', c2: '#a67c37' },
  { n: 'Split',     c1: '#1b3a4b', c2: '#2ec4b6' },
  { n: 'Bold Block',c1: '#d62828', c2: '#003049' },
  { n: 'Typewriter',c1: '#222222', c2: '#e76f51' },
  { n: 'Halo',      c1: '#3a0ca3', c2: '#f72585' },
  { n: 'Stripes',   c1: '#0b6e4f', c2: '#f4b942' },
  { n: 'Soft Card', c1: '#3d5a80', c2: '#ee6c4d' },
  { n: 'Classic', c1: '#000000', c2: '#000000', pin: true }
];
var NEWCLASSIC = 23;
/* templates shown in the picker: disabled ones hidden, pinned ones first */
function vis() {
  var a = [], b = [];
  for (var i = 1; i < TPL.length; i++) { if (TPL[i].off) continue; (TPL[i].pin ? a : b).push(i); }
  return a.concat(b);
}
var DEF = {
  tpl: NEWCLASSIC, c1: TPL[NEWCLASSIC].c1, c2: TPL[NEWCLASSIC].c2,
  inst: 'Sylhet Engineering College, Sylhet',
  aff: '(Affiliated with Shahjalal University of Science and Technology)',
  dept: 'Department of Electrical & Electronic Engineering',
  type: 'Lab Report', code: 'EEE 0713-2228', ctitle: 'Energy Conversion II Lab',
  no: '', topic: '', rem: true,
  t1: 'Rahmot Ullah', t1d: 'Assistant Professor, Department of EEE', t1i: 'Sylhet Engineering College, Sylhet.', t2: '', t2d: '',
  name: '', reg: '', roll: '', sess: '2023-24', sem: '', sec: '',
  pdate: '', sdate: '',
  logo: LOGO, logoOn: true, wmOn: true
};

var $ = function (s) { return document.querySelector(s); };
var S = load();

function load() {
  var o = {}, k;
  for (k in DEF) o[k] = DEF[k];
  try {
    var s = JSON.parse(localStorage.getItem(KEY) || '{}');
    for (k in s) if (k in DEF && k !== 'logo') o[k] = s[k];
  } catch (e) {}
  if (!TPL[o.tpl] || TPL[o.tpl].off) { o.tpl = NEWCLASSIC; o.c1 = TPL[NEWCLASSIC].c1; o.c2 = TPL[NEWCLASSIC].c2; }
  return o;
}
function save() {
  try {
    var o = {}; for (var k in S) if (k !== 'logo') o[k] = S[k];
    localStorage.setItem(KEY, JSON.stringify(o));
  } catch (e) {}
}
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function fmt(v) {
  var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || '');
  return m ? m[3] + '/' + m[2] + '/' + m[1] : v || '';
}
function labs(t) {
  t = t || '';
  if (/lab/i.test(t)) return { no: 'Experiment No', nm: 'Experiment Name' };
  if (/assign/i.test(t)) return { no: 'Assignment No', nm: 'Assignment Topic' };
  if (/project/i.test(t)) return { no: 'Project No', nm: 'Project Title' };
  return { no: 'No', nm: 'Topic' };
}

/* ---------- the cover (returns an HTML string) ---------- */
function cover(d) {
  var L = labs(d.type), isLab = /lab/i.test(d.type || '');
  var nc = d.tpl === NEWCLASSIC;
  if (nc && L.no === 'No') L = { no: (d.type || 'Report') + ' No', nm: (d.type || 'Report') + ' Name' };
  var lg = d.logoOn && d.logo ? '<img class="lg" src="' + esc(d.logo) + '" alt="">' : '';
  var wm = d.wmOn && d.logo ? '<div class="wm"><img src="' + esc(d.logo) + '" alt=""></div>' : '';
  var row = function (l, v) { return v ? '<p><i>' + l + ':</i> <b>' + esc(v) + '</b></p>' : ''; };

  var exr = function (l, v) { return '<p><i>' + l + ':</i>' + (v ? ' <b>' + esc(v) + '</b>' : '') + '</p>'; };
  var ex = nc ? exr(L.no, d.no) + exr(L.nm, d.topic) : (d.no ? '<p><i>' + L.no + ':</i> <b>' + esc(d.no) + '</b></p>' : '') +
           (d.topic ? '<p><i>' + L.nm + ':</i> <b>' + esc(d.topic) + '</b></p>' : '');

  var t1d = nc ? esc(d.t1d).replace(/,\s+/, ',<br>') : esc(d.t1d);
  var to = '<p class="ctn">' + esc(d.t1) + '</p>' +
           (d.t1d ? '<p class="td">' + t1d + '</p>' : '') +
           (d.t1i ? '<p class="ti">' + esc(d.t1i) + '</p>' : '') +
           (d.t2 ? '<p class="ctn ct2n" style="margin-top:12px">' + esc(d.t2) + '</p>' : '') +
           (d.t2 && d.t2d ? '<p class="td">' + esc(d.t2d) + '</p>' : '');

  var by = row('Name', d.name) + row('Reg. No', d.reg) + row('Roll No', d.roll) +
           row('Session', d.sess) + row('Year/Semester', d.sem) + row('Section', d.sec);

  var rowb = function (l, v) { return '<p><i>' + l + ':</i>' + (v ? ' <b>' + esc(v) + '</b>' : '') + '</p>'; };
  if (nc) by = rowb('Name', d.name) + rowb('Reg. No', d.reg) + row('Roll No', d.roll) + row('Session', d.sess) +
    row('Year/Semester', d.sem) + row('Section', d.sec) + row('Course Code', d.code);
  var pd = d.pdate ? fmt(d.pdate) : '', sd = d.sdate ? fmt(d.sdate) : '';
  var dt = '';
  if (isLab || pd) dt += '<p><i>' + (isLab ? 'Date of Performance' : 'Date') + ':</i> ' + (pd ? '<b>' + esc(pd) + '</b>' : '<span class="cln"></span>') + '</p>';
  dt += '<p><i>Date of Submission:</i> ' + (sd ? '<b>' + esc(sd) + '</b>' : '<span class="cln"></span>') + '</p>';

  return '<div class="cvr t' + d.tpl + (d.rem ? '' : ' norm') + '" style="--c1:' + esc(d.c1) + ';--c2:' + esc(d.c2) + '">' +
    '<div class="deco"></div>' + wm +
    '<div class="cin">' +
      '<div class="hd">' + lg + '<div class="hdt"><div class="nm">' + (nc && d.inst ? '<span class="cap">' + esc(d.inst.charAt(0)) + '</span>' + esc(d.inst.slice(1)) : esc(d.inst)) + '</div>' +
        (d.aff ? '<div class="aff">' + esc(d.aff) + '</div>' : '') +
        (d.dept ? '<div class="dp">' + esc(d.dept) + '</div>' : '') + '</div></div>' +
      '<div class="rl"></div>' +
      '<div class="bdg">' + esc(d.type) + '</div>' +
      (d.code && !nc ? '<p class="cc">Course Code: ' + esc(d.code) + '</p>' : '') +
      (d.ctitle && !nc ? '<p class="ct">Course Title: ' + esc(d.ctitle) + '</p>' : '') +
      (nc && (d.code || d.ctitle) ? '<div class="cch">' + (d.code ? '<p>Course Code: ' + esc(d.code) + '</p>' : '') +
        (d.ctitle ? '<p>Course Name: ' + esc(d.ctitle) + '</p>' : '') + '</div>' : '') +
      (ex ? '<div class="ex">' + ex + '</div>' : '') +
      (d.rem ? '<div class="rm"><i>Remarks:</i></div>' : '') +
      '<div class="who"><div class="to"><div class="hd3">Submitted To:</div>' + to + '</div>' +
        '<div class="by"><div class="hd3">Submitted By:</div>' + by + '</div></div>' +
      '<div class="dt">' + dt + '</div>' +
    '</div></div>';
}

/* ---------- form ---------- */
var GROUPS = [
  { t: 'Design', open: 1, custom: 'design' },
  { t: 'College / Institute', f: [
    ['inst', 'College / University name'], ['aff', 'Affiliation line (optional)'],
    ['dept', 'Department', 'text', 'depts']] },
  { t: 'Report details', open: 1, f: [
    ['__kind'], ['type', 'Report type', 'text', 'types'], ['code', 'Course code'], ['ctitle', 'Course title (optional)'],
    ['no', 'Experiment / Assignment no.'], ['topic', 'Experiment name / Topic']], extra: 'rem' },
  { t: 'Submitted To', f: [
    ['t1', 'Teacher name'], ['t1d', 'Designation'], ['t1i', 'Institute line (optional)'],
    ['t2', 'Second teacher (optional)'], ['t2d', 'Second teacher designation']] },
  { t: 'Submitted By', open: 1, f: [
    ['name', 'Your name'], ['reg', 'Registration no.'], ['roll', 'Roll no. (optional)'],
    ['sess', 'Session'], ['sem', 'Year / Semester (optional)'], ['sec', 'Section / Group (optional)']] },
  { t: 'Dates', f: [
    ['pdate', 'Date of performance', 'date'], ['sdate', 'Date of submission (leave empty to write by hand)', 'date']] },
  { t: 'Logo & watermark', custom: 'logo' }
];
var LISTS = {
  depts: ['Electrical & Electronic Engineering', 'Computer Science & Engineering', 'Civil Engineering',
    'Mechanical Engineering', 'Information & Communication Technology', 'Textile Engineering'],
  types: ['Lab Report', 'Assignment', 'Project Report', 'Term Paper', 'Presentation', 'Case Study']
};

function field(f) {
  if (f[0] === '__kind') return '<div class="cv-f"><span class="cv-lb">Cover for</span><div class="cv-kinds" id="kinds">' +
    '<button type="button" class="cv-mini" data-kind="Lab Report">Lab Report</button>' +
    '<button type="button" class="cv-mini" data-kind="Assignment">Assignment</button>' +
    '<button type="button" class="cv-mini" data-kind="Project Report">Project</button></div></div>';
  var k = f[0], id = 'f_' + k, ty = f[2] || 'text';
  return '<div class="cv-f"><label for="' + id + '">' + f[1] + '</label>' +
    '<input id="' + id + '" data-k="' + k + '" type="' + ty + '" value="' + esc(S[k]) + '"' +
    (f[3] ? ' list="dl_' + f[3] + '"' : '') + '></div>';
}
function buildForm() {
  var h = '';
  GROUPS.forEach(function (g) {
    h += '<details' + (g.open ? ' open' : '') + '><summary>' + g.t + '</summary><div class="cv-body">';
    if (g.custom === 'design') {
      h += '<div class="cv-tpls" id="tpls">';
      vis().forEach(function (i) {
        h += '<button type="button" class="cv-tpl" data-t="' + i + '" aria-label="' + TPL[i].n + ' design"><div class="cv-th"></div>' + TPL[i].n + '</button>';
      });
      h += '</div><div class="cv-cols">' +
        '<div class="cv-f"><span class="cv-lb">Main colour</span><input type="color" data-k="c1" value="' + esc(S.c1) + '"></div>' +
        '<div class="cv-f"><span class="cv-lb">Accent colour</span><input type="color" data-k="c2" value="' + esc(S.c2) + '"></div>' +
        '<button type="button" class="cv-mini" id="rstCol">Reset colours</button></div>';
    } else if (g.custom === 'logo') {
      h += '<label class="cv-chk"><input type="checkbox" data-k="logoOn"' + (S.logoOn ? ' checked' : '') + '> Show logo at the top</label>' +
        '<label class="cv-chk"><input type="checkbox" data-k="wmOn"' + (S.wmOn ? ' checked' : '') + '> Show faint watermark in the background</label>' +
        '<div class="cv-f"><label for="logoFile">Use your own logo (PNG/JPG)</label><input id="logoFile" type="file" accept="image/*" style="font-size:14px;color:var(--muted)"></div>' +
        '<div><button type="button" class="cv-mini" id="rstLogo">Use college logo again</button></div>' +
        '<p class="cv-hint">Your uploaded logo stays only in this browser tab. It is not sent anywhere.</p>';
    } else {
      g.f.forEach(function (f) { h += field(f); });
      if (g.extra === 'rem') h += '<label class="cv-chk"><input type="checkbox" data-k="rem"' + (S.rem ? ' checked' : '') + '> Include the “Remarks” box for the teacher</label>';
    }
    h += '</div></details>';
  });
  h += '<div><button type="button" class="cv-mini" id="rstAll">Reset everything</button></div>';
  for (var l in LISTS)
    h += '<datalist id="dl_' + l + '">' + LISTS[l].map(function (x) { return '<option value="' + esc(x) + '">'; }).join('') + '</datalist>';
  $('#cvForm').innerHTML = h;
}

/* ---------- rendering ---------- */
var raf = 0;
function schedule() { if (!raf) raf = requestAnimationFrame(function () { raf = 0; render(); }); }
function fit() {
  var pv = $('#cvPv'); if (!pv) return;
  $('#cvPvi').style.transform = 'scale(' + (pv.clientWidth / W) + ')';
}
function render() {
  $('#cvPvi').innerHTML = cover(S);
  fit();
  document.querySelectorAll('.cv-tpl').forEach(function (b) {
    var i = +b.dataset.t, th = b.firstChild;
    var d = {}; for (var k in S) d[k] = S[k];
    d.tpl = i; if (i !== S.tpl) { d.c1 = TPL[i].c1; d.c2 = TPL[i].c2; }
    th.innerHTML = cover(d);
    th.firstChild.style.transform = 'scale(' + (th.clientWidth / W) + ')';
    b.classList.toggle('on', i === S.tpl);
  });
}

function onInput(e) {
  var el = e.target, k = el.dataset && el.dataset.k;
  if (!k) return;
  S[k] = el.type === 'checkbox' ? el.checked : el.value;
  save(); schedule();
}
function setTpl(i) {
  S.tpl = i; S.c1 = TPL[i].c1; S.c2 = TPL[i].c2;
  document.querySelector('[data-k=c1]').value = S.c1;
  document.querySelector('[data-k=c2]').value = S.c2;
  save(); render();
}
function pickLogo(file) {
  if (!file) return;
  var r = new FileReader();
  r.onload = function () {
    var im = new Image();
    im.onload = function () {
      var m = 700, sc = Math.min(1, m / Math.max(im.width, im.height));
      var c = document.createElement('canvas');
      c.width = Math.round(im.width * sc); c.height = Math.round(im.height * sc);
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
      S.logo = c.toDataURL('image/png'); S.logoOn = true;
      var cb = document.querySelector('[data-k=logoOn]'); if (cb) cb.checked = true;
      render();
    };
    im.src = r.result;
  };
  r.readAsDataURL(file);
}

/* ---------- export ---------- */
function msg(t) { $('#cvMsg').textContent = t || ''; }
function fname(ext) {
  var base = ['Cover', S.code, S.no ? 'No' + S.no : '', S.name].filter(Boolean).join('_')
    .replace(/[^\w\-]+/g, '_').replace(/_+/g, '_').replace(/^_|_$/g, '');
  return (base || 'Cover') + '.' + ext;
}
function busy(on) { document.querySelectorAll('.cv-btn').forEach(function (b) { b.disabled = on; }); }
function snap(scale) {
  if (typeof html2canvas === 'undefined') {
    return Promise.reject(new Error('The PDF library did not load. Check your internet and reload, or use “Print / Save as PDF”.'));
  }
  var ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  return ready.then(function () {
    var h = document.createElement('div');
    h.style.cssText = 'position:fixed;left:-10000px;top:0;width:' + W + 'px;height:' + H + 'px;background:#fff';
    h.innerHTML = cover(S);
    document.body.appendChild(h);
    var imgs = Array.prototype.slice.call(h.querySelectorAll('img')).map(function (i) {
      return i.complete ? 0 : new Promise(function (r) { i.onload = i.onerror = r; });
    });
    return Promise.all(imgs).then(function () {
      return html2canvas(h.firstElementChild, { scale: scale, useCORS: true, backgroundColor: '#ffffff', logging: false, width: W, height: H, scrollX: 0, scrollY: 0 });
    }).then(function (c) { h.remove(); return c; }, function (e) { h.remove(); throw e; });
  });
}
/* ---------- log who made a cover (name, reg no, template, time) ---------- */
function logCover(format) {
  try {
    var name = String(S.name || '').trim(), reg = String(S.reg || '').trim();
    if (!name) return;
    var rec = {
      name: name.slice(0, 100), reg: reg.slice(0, 40),
      tpl: S.tpl, tplName: TPL[S.tpl] ? TPL[S.tpl].n : '',
      type: String(S.type || '').slice(0, 60), code: String(S.code || '').slice(0, 60),
      format: format
    };
    import('./firebase-config.js').then(function (m) {
      var cfg = m.default, V = '10.14.1', B = 'https://www.gstatic.com/firebasejs/' + V + '/';
      return Promise.all([import(B + 'firebase-app.js'), import(B + 'firebase-firestore.js')]).then(function (x) {
        var app = x[0].getApps().length ? x[0].getApp() : x[0].initializeApp(cfg);
        var db = x[1].getFirestore(app);
        rec.createdAt = x[1].serverTimestamp();
        return x[1].addDoc(x[1].collection(db, 'covers'), rec);
      });
    }).catch(function () {});
  } catch (e) {}
}
function run(label, fn, format) {
  busy(true); msg(label);
  fn().then(function () { logCover(format); msg('Done ✓'); setTimeout(function () { msg(''); }, 3000); })
    .catch(function (e) { msg(e && e.message ? e.message : 'Something went wrong. Try “Print / Save as PDF”.'); })
    .then(function () { busy(false); });
}
function dlPdf() {
  return snap(2.5).then(function (c) {
    if (!window.jspdf) throw new Error('The PDF library did not load. Check your internet and reload, or use “Print / Save as PDF”.');
    var pdf = new window.jspdf.jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });
    pdf.addImage(c.toDataURL('image/jpeg', 0.96), 'JPEG', 0, 0, 210, 297);
    pdf.save(fname('pdf'));
  });
}
function dlPng() {
  return snap(2.5).then(function (c) {
    return new Promise(function (res) {
      c.toBlob(function (b) {
        var a = document.createElement('a');
        a.href = URL.createObjectURL(b); a.download = fname('png');
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000); res();
      }, 'image/png');
    });
  });
}
function doPrint() {
  logCover('print');
  $('#printRoot').innerHTML = cover(S);
  document.body.classList.add('cv-printing');
  setTimeout(function () { window.print(); }, 80);
}

/* ---------- start ---------- */
function init() {
  buildForm(); render();
  var f = $('#cvForm');
  f.addEventListener('input', onInput);
  f.addEventListener('change', onInput);
  f.addEventListener('click', function (e) {
    var kb = e.target.closest && e.target.closest('[data-kind]');
    if (kb) {
      S.type = kb.dataset.kind; S.rem = /lab/i.test(S.type);
      if (/lab/i.test(S.type)) { if (!S.no) S.no = '01'; } else { if (S.topic === DEF.topic) S.topic = 'Your assignment topic'; if (S.no === '01') S.no = '01'; }
      document.querySelector('[data-k=type]').value = S.type;
      document.querySelector('[data-k=topic]').value = S.topic;
      document.querySelector('[data-k=rem]').checked = S.rem;
      save(); return render();
    }
    var t = e.target.closest && e.target.closest('.cv-tpl');
    if (t) return setTpl(+t.dataset.t);
    if (e.target.id === 'rstCol') { S.c1 = TPL[S.tpl].c1; S.c2 = TPL[S.tpl].c2; document.querySelector('[data-k=c1]').value = S.c1; document.querySelector('[data-k=c2]').value = S.c2; save(); render(); }
    if (e.target.id === 'rstLogo') { S.logo = LOGO; S.logoOn = true; var cb = document.querySelector('[data-k=logoOn]'); if (cb) cb.checked = true; $('#logoFile').value = ''; render(); }
    if (e.target.id === 'rstAll') { if (confirm('Reset all fields to the sample values?')) { try { localStorage.removeItem(KEY); } catch (x) {} S = load(); buildForm(); render(); } }
  });
  f.addEventListener('change', function (e) { if (e.target.id === 'logoFile') pickLogo(e.target.files[0]); });
  $('#bPdf').onclick = function () { run('Making your PDF…', dlPdf, 'pdf'); };
  $('#bPng').onclick = function () { run('Making your image…', dlPng, 'png'); };
  $('#bPrint').onclick = doPrint;
  window.addEventListener('afterprint', function () { document.body.classList.remove('cv-printing'); });
  window.addEventListener('resize', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(render);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
