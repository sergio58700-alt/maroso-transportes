self.addEventListener('fetch',e=>{});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(lista=>{
    for(const c of lista){if('focus' in c)return c.focus();}
    if(clients.openWindow)return clients.openWindow('./');
  }));
});
