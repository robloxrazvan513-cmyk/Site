document.addEventListener('DOMContentLoaded', () => {
  const c = window.CONTACT || {};
  let nr = String(c.telefon || '').replace(/[^\d+]/g, '');
  if (nr.startsWith('00')) nr = '+' + nr.slice(2);
  else if (nr.startsWith('0')) nr = '+40' + nr.slice(1);
  else if (nr && !nr.startsWith('+')) nr = '+' + nr;
  const valid = /^\+\d{8,15}$/.test(nr);
  const link = String(c.linkApel || '').trim();
  const ok = (v, re) => re.test(String(v || '').trim()) ? String(v).trim() : '';
  const discord = ok(c.linkDiscord, /^https:\/\/(discord\.gg|(www\.)?discord\.com)\/.+/);
  const zoom = ok(c.linkZoom, /^https:\/\/([\w-]+\.)?zoom\.us\/.+/);
  const links = {
    discord, zoom,
    apel: discord || zoom || ok(link, /^https:\/\/(call\.whatsapp\.com|meet\.jit\.si)\/.+/),
    telefon: valid ? 'tel:' + nr : '',
    mesaj: valid ? 'https://wa.me/' + nr.slice(1) + '?text=' + encodeURIComponent(c.mesaj || '') : ''
  };

  document.querySelectorAll('[data-contact]').forEach(a => {
    const url = links[a.dataset.contact];
    if (url) {
      a.href = url;
      if (url.startsWith('https')) { a.target = '_blank'; a.rel = 'noopener'; }
    } else {
      a.hidden = true;
    }
  });

});
