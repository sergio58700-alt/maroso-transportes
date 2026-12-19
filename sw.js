self.addEventListener('fetch',e=>{});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(lista=>{
    for(const c of lista){if('focus' in c)return c.focus();}
    if(clients.openWindow)return clients.openWindow('./');
  }));
});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(_){d={body:e.data?e.data.text():''}}e.waitUntil(self.registration.showNotification(d.title||'Maroso Transportes',{body:d.body||'Você tem uma atualização.',icon:'icon-maroso-192.png',badge:'icon-maroso-192.png',tag:'maroso-status',renotify:true,vibrate:[200,100,200]}))});
self.addEventListener('pushsubscriptionchange',e=>{e.waitUntil(clients.matchAll({type:'window'}).then(cs=>cs.forEach(c=>c.postMessage({tipo:'reinscrever-push'}))))});
