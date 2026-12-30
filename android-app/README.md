# Comunitate Premium — Android

Aplicație Android nativă de tip WebView pentru site-ul:
https://throbbing-grass-8621.razvannb2.workers.dev/

## Construire APK
1. Deschide folderul `android-app` în Android Studio.
2. Lasă Android Studio să descarce componentele Gradle necesare.
3. Alege Build → Build Bundle(s) / APK(s) → Build APK(s).
4. APK-ul de debug apare în `app/build/outputs/apk/debug/app-debug.apk`.

Pachet: `com.comunitate.premium`  
Versiune: 1.0.0  
Minim: Android 7.0 (API 24)

Aplicația încarcă site-ul live, păstrează cookie-urile și stocarea locală WebView, permite navigarea înapoi și deschide linkurile externe în browserul telefonului.

Notă: funcțiile de autentificare, vot, notificări push și administrare depind de implementarea și configurarea lor pe site/backend. Această aplicație nu creează singură aceste servicii.
