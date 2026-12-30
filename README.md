# Platformă — site + PWA

Primul schelet vizual al platformei, construit pentru repository-ul GitHub Pages.

## Structură
- `index.html` — pagina principală
- `css/style.css` — stiluri responsive și temă întunecată
- `js/app.js` — interacțiuni de bază
- `assets/logo.svg` — logo temporar, ușor de înlocuit
- `manifest.webmanifest` + `sw.js` — bază instalabilă PWA/offline shell

## Pagini planificate
Anunțuri, Scripturi, Voturi, Recenzii, Contact, Cont și Administrator vor fi pagini separate. Scripturile și recenziile nu sunt amestecate în pagina principală.

## Important — funcții care cer configurare server
Acest prim commit este interfața și baza PWA, nu un sistem de producție complet. Google OAuth, Discord OAuth2, stocarea persistentă, încărcarea fișierelor mari, moderarea conturilor, ștergerea conturilor, voturile antifraudă, notificările push și verificarea Turnstile trebuie legate de un backend securizat. Nu păstra secrete OAuth, chei de service sau tokenuri în JavaScript public ori în GitHub Pages.

Pentru Google este necesar un OAuth Client ID și URI-uri autorizate. Pentru Discord sunt necesare Application ID/secret și redirect URI. Turnstile trebuie validat pe server; doar afișarea widgetului în browser nu protejează formularele.

## Publicare
Activează GitHub Pages pentru branch-ul `main`, folderul `/ (root)`. Domeniul GitHub Pages trebuie apoi adăugat în origin-urile autorizate OAuth și în lista de domenii Turnstile.
