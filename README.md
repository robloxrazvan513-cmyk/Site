# Platformă — design premium + PWA

## Ce conține
- Homepage premium dark-blue cu artă originală Minecraft-inspired generată special pentru proiect.
- Logo SVG propriu, ușor de înlocuit.
- Pagini separate: Scripturi, Anunțuri, Voturi, Recenzii, Contact, Cont, Categorii, Căutare și Admin.
- Design responsive desktop/mobil, navigație de jos pe telefon și meniu mobil.
- Manifest și service worker pentru instalare PWA și shell offline.

## Publicare
Încarcă toate fișierele în rădăcina repository-ului GitHub Pages și activează Pages pe branch-ul main / root.

## Funcții încă neconectate
Google OAuth, Discord OAuth2, stocarea persistentă, încărcarea media, moderarea conturilor, ștergerea conturilor, voturile antifraudă, notificările push, Turnstile și administrarea reală necesită backend securizat. Butoanele de autentificare și admin sunt intenționat dezactivate până la configurare. Nu pune secrete OAuth sau chei private în codul public.


## Intră în direct și cont Google
Totul se completează în `js/contact-config.js`: `linkDiscord`, `linkZoom`, `googleClientId`.

Client ID: console.cloud.google.com → proiect nou → Google Auth Platform (ecranul de consimțământ) → Clients → Create client → Web application → Authorized JavaScript origins: `https://robloxrazvan513-cmyk.github.io`
Conectarea afișează doar numele și poza. Nu protejează pagini și nu dă drepturi de administrator.
