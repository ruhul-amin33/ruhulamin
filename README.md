# Ruhul Amin — Portfolio

Multi-page site: portfolio (`index.html`), typing practice (`/typing`) and a private admin panel (`/admin`).
Edit only `data.js` to change the portfolio content.

## Firebase setup
1. Create a Firestore database and publish the contents of `firestore.rules` in the Rules tab.
2. Authentication > Sign-in method: enable **Google** and **Email/Password**.
3. Authentication > Settings > Authorized domains: add your site domain (for example `ruhulamin-murex.vercel.app`).
4. Paste your web app config into `firebase-config.js`.
5. Open `https://YOUR-SITE/admin`, sign in with Google. Only `ruhulamineasy@gmail.com` can access it (enforced by the rules).

Admin panel: live message list, search, unread filter, mark read, reply, delete, CSV export.

## Typing practice (`/typing`)
- 500 levels in stages (Keys, Review, Words, Sentences, Numbers, Mixed, Bronze to Diamond), unlimited mode and sound.
- Log in to save progress in Firestore (`users/{uid}`) and continue from any device.

## Deploy
Import the GitHub repo in Vercel (Framework: Other, no build command).

## Learn Code (`/learn`)
- Tutorials for Python (71), JavaScript (22), CSS (13), HTML (12) and SQL (10), each from Beginner to Advanced, with a built-in editor and compiler.
- Add or edit lessons in `learn-data.js` and `learn-more.js` (`l` sets the level, `r:'html'` runs a JS lesson in the HTML preview). Python runs in the browser with Pyodide (loaded on first run).


## Cover Page Maker (`/cover`)
- Students fill in college, department, course code, teacher, name, reg no etc. and download an A4 cover page as PDF/PNG (or print).
- 8 designs (Classic = the Sylhet Engineering College demo, Modern, Elegant, Royal, Corporate, Heritage, Swiss, Aurora), custom colours, optional logo/watermark upload.
- Files: `cover.html`, `cover.css`, `cover.js`, logo in `assets/sec-logo.png`. Uses html2canvas + jsPDF from cdnjs; no server needed.
- Defaults (college, department, course code) are at the top of `cover.js` (`DEF`).

### Cover log (admin)
- Every PDF/PNG/Print from the cover page saves one entry to Firestore `covers` (name, reg no, template, type, course code, format, server time).
- View it at `/admin` → **Covers** tab (search, delete, CSV export). Publish the updated `firestore.rules` in Firebase Console first.
- Templates: 18 total (`TPL` in `cover.js`, styles `.t1`–`.t18` in `cover.css`).


## 3D Breadboard Lab (`/breadboard`) + on/off switch
- Files: `breadboard.html` (lab, includes the LFR guide, burn/replace, 2D mode), `breadboard-lab.html` (older page), `lab-gate.js` (on/off check).
- Turn the lab off/on from `/admin` → **Lab** tab. It writes Firestore `settings/lab` (`enabled`, `message`); visitors see a "lab closed" screen while it is off. Publish the updated `firestore.rules` first.
- If the document does not exist or the network fails, the lab stays on.


## 3D Labs hub (`/lab`): MACHINE LAB (`/energy-lab`) and Robotics World (`/breadboard`)
- `lab.html` is the hub page (cards for every lab); the home page has a matching "3D Labs" section and the nav link "3D Labs" points to `/lab`. Card styles are at the end of `style.css` (`.labgrid`, `.labcard`).
- `energy-lab.html`: EEE 0713-2228 virtual lab, 8 experiments (machine familiarization, DC motor speed control / back EMF / torque-speed, DC generator OCC and regulation, alternator OCC + load, synchronous motor V-curve). Students wire the circuit by hand on a 3D bench (banana-socket panels, 3-phase supply, digital meters), press "Check connections", then run it. Each experiment has a circuit diagram and a Bangla guide. Physics: `/* physics */` block; experiments: `EX` array; guides: `GUIDE`.
- `electronics-lab.html` (`/electronics-lab`): Electronics II Lab (3D bench: function generator, 2-channel scope, breadboard). Three.js from cdnjs; uses `lab-gate.js` + `lab-track.js`. It has its own on/off switch in `/admin` → **Lab** tab (Firestore `settings/lab.electronics`), exactly like Robotics World, and its visits are logged as `lab: 'electronics'`. Publish the updated `firestore.rules` first.
- It uses `lab-gate.js`, so the **Lab** on/off switch in `/admin` closes it too. To add another lab, copy a card in `lab.html` and `index.html`.
- MACHINE LAB connection modes: **Manual connection** (default: student wires every cable) and **Auto connection** (cables connect themselves one by one and the circuit is verified, for viewing only). Switch at the top of the right panel.
- Exp 6 (load / external characteristics of DC shunt generator) follows the handwritten report: circuit without a field rheostat (field coil across the armature), ammeter in the load line, voltmeter after the ammeter. Machine parameters (Ra = 26 Ω, field circuit 1450 Ω) are fitted to the report table: Vt 171 V at IL = 0 down to about 132 V at IL = 0.8 A.
- Exp 5 (OCC) now follows the handwritten sketch exactly: only the voltmeter across a–b (field coil across the armature, no field ammeter/rheostat wires). The field regulator is a built-in slider. Model constants (`OC`) are fitted to the report table (If 0.02–0.12 A → Eo 56–170 V); the table points are drawn as hollow circles on graph 1 (`REF`).

### BBQ Festival 2026 (registration + private admin)
- Public form: `bbq.html` (`/bbq`). Saves each registration to Firestore `bbqRegs` (always `pending`). Set the bKash/Nagad receiving numbers in the `CFG` line at the top of its script.
- Private admin: `bbq-admin.html` (`/bbq-admin`). Password-only login (no username, no email): the page signs the browser in anonymously and unlocks it only if the typed password matches the one written in `firestore.rules` (`bbqAdmins` block, replace `CHANGE_THIS_PASSWORD`). One-time setup: Firebase Console → Authentication → enable **Anonymous**. To change the password, edit it in the rules and publish. Shows who registered, with a tick box to mark each as **granted**, plus search, batch filter, counts, CSV export and delete. It is not linked from anywhere on the site and is `noindex` + disallowed in `robots.txt`; share the link only with the admin.
- Publish the updated `firestore.rules` in Firebase Console first (new `bbqRegs` block).

