var C='elwarsha-v4';
var A=['./','index.html','manifest.webmanifest'];
var M=['elwarsha-16x9.mp4','elwarsha-poster.jpg'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(A).then(function(){return Promise.all(M.map(function(u){return c.add(u).catch(function(){})}))})}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){var had=k.some(function(n){return n!==C});return Promise.all(k.filter(function(n){return n!==C}).map(function(n){return caches.delete(n)})).then(function(){return self.clients.claim()}).then(function(){if(!had)return;return self.clients.matchAll({type:'window'}).then(function(l){return Promise.all(l.map(function(c){return c.navigate(c.url).catch(function(){})}))})})}))});
self.addEventListener('fetch',function(e){
 var r=e.request;if(r.method!=='GET')return;
 var u=new URL(r.url);
 if(u.origin===location.origin&&u.pathname.indexOf('/lo2ma/')===0)return;
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(function(x){var y=x.clone();caches.open(C).then(function(c){c.put('index.html',y)});return x}).catch(function(){return caches.match('index.html')}));return}
 var ok=u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
 if(!ok)return;
 if(u.origin===location.origin){e.respondWith(fetch(r,{cache:'no-cache'}).then(function(x){if(x&&x.ok){var y=x.clone();caches.open(C).then(function(c){c.put(r,y)})}return x}).catch(function(){return caches.match(r)}));return}
 e.respondWith(caches.match(r).then(function(h){return h||fetch(r).then(function(x){if(x&&(x.ok||x.type==='opaque')){var y=x.clone();caches.open(C).then(function(c){c.put(r,y)})}return x})}));
});
