var C='elwarsha-v1';
var A=['./','index.html','manifest.webmanifest'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(A)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
 var r=e.request;if(r.method!=='GET')return;
 var u=new URL(r.url);
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(function(x){var y=x.clone();caches.open(C).then(function(c){c.put('index.html',y)});return x}).catch(function(){return caches.match('index.html')}));return}
 var ok=u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
 if(!ok)return;
 e.respondWith(caches.match(r).then(function(h){return h||fetch(r).then(function(x){if(x&&(x.ok||x.type==='opaque')){var y=x.clone();caches.open(C).then(function(c){c.put(r,y)})}return x})}));
});
