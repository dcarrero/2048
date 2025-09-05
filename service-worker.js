const CACHE_NAME = '2048-minimal-v1';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './script.js',
  './manifest.json',
  './icons/icon.svg',
  './icons/maskable.svg'
  ,'./favicon.ico'
  ,'./icons/icon-64.png'
];

self.addEventListener('install', (e)=>{
  e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(ASSETS)));
});

self.addEventListener('activate', (e)=>{
  e.waitUntil(
    caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE_NAME).map(k=>caches.delete(k))))
  );
});

self.addEventListener('fetch', (e)=>{
  const url = new URL(e.request.url);
  if(url.pathname.endsWith('/favicon.ico')){
    // Serve SVG icon as favicon fallback
    e.respondWith(fetch('./icons/icon.svg').then(res=>res.ok?res:new Response('',{status:404})));
    return;
  }
  e.respondWith(caches.match(e.request).then(r=> r || fetch(e.request)));
});
