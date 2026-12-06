(()=>{
const B=window.Capacitor?.registerPlugin?.('BackgroundMode'),ms=navigator.mediaSession,safe=f=>{try{return f()}catch{}};
safe(()=>B.addListener('appInBackground',()=>B.disableWebViewOptimizations()));
const on=a=>{safe(()=>{B.setSettings({title:'Play Música',text:a.t.title+' · '+a.t.artist,silent:false});B.enable()});
 if(ms)safe(()=>ms.metadata=new MediaMetadata({title:a.t.title,artist:a.t.artist,album:a.t.album,artwork:a.t.u?[{src:a.t.u}]:[]}))};
if(ms){const h=(k,f)=>safe(()=>ms.setActionHandler(k,f));h('play',()=>cur&&cur.play());h('pause',()=>cur&&cur.pause());h('nexttrack',()=>nxt());h('previoustrack',()=>prv());h('seekto',e=>{if(cur)cur.currentTime=e.seekTime})}
const op=window.play;
window.play=function(){op.apply(this,arguments);const a=cur;on(a);a.addEventListener('play',()=>cur===a&&on(a));a.addEventListener('pause',()=>cur===a&&safe(()=>B.disable()))};
})();
