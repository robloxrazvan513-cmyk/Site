// Conectare cu Google: afișează numele și poza. Nu protejează pagini și nu dă drepturi de administrator.
document.addEventListener('DOMContentLoaded', () => {
  const id = String((window.CONTACT || {}).googleClientId || '').trim();
  const box = document.querySelector('[data-google-button]');
  const profile = document.querySelector('[data-profile]');
  const status = document.querySelector('[data-google-status]');
  if (!box || !profile) return;
  const KEY = 'site-user';
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };

  function show(user) {
    profile.hidden = !user;
    box.hidden = !!user;
    status.hidden = !!user;
    if (!user) return;
    profile.querySelector('img').src = user.picture || '../assets/logo.svg';
    profile.querySelector('h3').textContent = user.name || '';
    profile.querySelector('p').textContent = user.email || '';
  }

  profile.querySelector('button').onclick = () => {
    try { localStorage.removeItem(KEY); } catch {}
    window.google?.accounts.id.disableAutoSelect();
    show(null);
  };

  show(read());
  if (!id) { status.textContent = 'Conectarea cu Google va fi disponibilă în curând.'; return; }

  const s = document.createElement('script');
  s.src = 'https://accounts.google.com/gsi/client';
  s.onerror = () => status.textContent = 'Google nu a putut fi încărcat. Verifică internetul.';
  s.onload = () => {
    google.accounts.id.initialize({
      client_id: id,
      callback: r => {
        const b64 = r.credential.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
        const d = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(b64), c => c.charCodeAt(0))));
        const user = { name: d.name, email: d.email, picture: d.picture };
        try { localStorage.setItem(KEY, JSON.stringify(user)); } catch {}
        show(user);
      }
    });
    google.accounts.id.renderButton(box, { theme: 'filled_blue', size: 'large', shape: 'pill', text: 'continue_with', locale: 'ro', width: 280 });
    status.textContent = '';
  };
  document.head.appendChild(s);
});
