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
