// Abre sem internet. Com internet, atualiza a cópia guardada em segundo plano.
const CACHE = 'plano-de-vida-8';
const BIBLIA = 'biblia-figueiredo-0.9.0'; // mude o nome se o texto for atualizado
const ARQ = ['./', 'estilo.css', 'manifest.webmanifest', 'js/app.js', 'js/dados.js', 'js/liturgia.js', 'js/santos.js', 'js/oracoes.js', 'js/biblia.js', 'js/livros.js', 'icons/logo.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQ.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== BIBLIA && /^(plano-de-vida|biblia)-/.test(k)).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname.includes('/biblia/')) { // o texto não muda: guardou, não busca de novo
    e.respondWith(caches.open(BIBLIA).then(async c => await c.match(e.request) || fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; })));
    return;
  }
  const chave = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(CACHE).then(async c => {
    const salvo = await c.match(chave, { ignoreSearch: true });
    const rede = fetch(chave, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(chave, r.clone()); return r; });
    if (salvo) { e.waitUntil(rede.catch(() => {})); return salvo; }
    return rede;
  }));
});
