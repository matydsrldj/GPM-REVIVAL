(()=>{
const B=window.Capacitor?.registerPlugin?.('BackgroundMode'),ms=navigator.mediaSession,safe=f=>{try{return f()}catch{}};let act=0;
const on=async a=>{const o={title:'Play Música',text:a.t.title+' · '+a.t.artist,disableWebViewOptimization:true};
 if(B){try{if(!act){await B.requestNotificationsPermission();await B.enable(o);act=1}else await B.updateNotification(o)}catch{}}
 if(ms)safe(()=>ms.metadata=new MediaMetadata({title:a.t.title,artist:a.t.artist,album:a.t.album,artwork:a.t.u?[{src:a.t.u}]:[]}))};
if(ms){const h=(k,f)=>safe(()=>ms.setActionHandler(k,f));h('play',()=>cur&&cur.play());h('pause',()=>cur&&cur.pause());h('nexttrack',()=>nxt());h('previoustrack',()=>prv());h('seekto',e=>{if(cur)cur.currentTime=e.seekTime})}
const op=window.play;
window.play=function(){op.apply(this,arguments);const a=cur;on(a);a.addEventListener('play',()=>cur===a&&on(a));a.addEventListener('pause',()=>cur===a&&safe(()=>B.disable().then(()=>act=0).catch(()=>{})))};
})();
