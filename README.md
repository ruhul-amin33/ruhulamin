# Ruhul Amin — Portfolio

Static portfolio (HTML/CSS/JS) + contact form (Firebase Firestore) + private admin panel (`/admin.html`).
Content edit korte hobe shudhu `data.js`.

## Firebase setup
1. Firestore Database create korun, `firestore.rules` er content Rules tab e Publish korun.
2. Build > Authentication > Get started > Sign-in method > **Google** > Enable.
3. Authentication > Settings > Authorized domains e site er domain jog korun (jemon `ruhulamin-murex.vercel.app`).
4. Web app config `firebase-config.js` e boshan.
5. `https://YOUR-SITE/admin.html` e giye Google login korun. Shudhu `ruhulamineasy@gmail.com` access pabe (rules diye enforce kora).

Admin e: message list (realtime), search, unread filter, mark read, reply, delete, CSV export.

## Typing practice (/typing)
- 500 level + unlimited mode + sound. Login korle progress Firestore `users/{uid}` e save hoy.
- Authentication > Sign-in method e **Email/Password** ar **Google**, dutoi Enable korun.
