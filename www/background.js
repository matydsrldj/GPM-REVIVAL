(()=>{
const B=window.Capacitor?.registerPlugin?.('BackgroundMode'),ms=navigator.mediaSession,safe=f=>{try{return f()}catch{}};let act=0;
const on=async a=>{const o={title:'Play Música',text:a.t.title+' · '+a.t.artist,disableWebViewOptimization:true};
 if(B){try{if(!act){await B.requestNotificationsPermission();await B.enable(o);act=1}else await B.updateNotification(o)}catch{}}
 if(ms)safe(()=>ms.metadata=new MediaMetadata({title:a.t.title,artist:a.t.artist,album:a.t.album,artwork:a.t.u?[{src:a.t.u}]:[]}))};
if(ms){const h=(k,f)=>safe(()=>ms.setActionHandler(k,f));h('play',()=>cur&&cur.play());h('pause',()=>cur&&cur.pause());h('nexttrack',()=>nxt());h('previoustrack',()=>prv());h('seekto',e=>{if(cur)cur.currentTime=e.seekTime})}
const op=window.play;
window.play=function(){op.apply(this,arguments);const a=cur;on(a);a.addEventListener('play',()=>cur===a&&on(a));a.addEventListener('pause',()=>cur===a&&safe(()=>B.disable().then(()=>act=0).catch(()=>{})))};
})();
// ---- Mixes instantáneos (como Play Música) + reproductor oficial de YouTube ----
(()=>{
window.mt='mis';
V.mixes=()=>{const by=new Map(L.map(x=>[x.id,x])),mine=(S.mx||[]).map(i=>by.get(i)).filter(Boolean);
 MS=window.mt=='mis'?mine:[...L].sort(()=>Math.random()-.5).slice(0,4);
 const tb=`<div class="tabs">${[['mis','Mis mixes'],['rec','Recomendados']].map(([k,n])=>`<button class="${k==window.mt?'on':''}" onclick="mt='${k}';go('mixes')">${n}</button>`).join('')}</div>`;
 const nw=window.mt=='mis'?`<div class="card" style="margin:12px"><button style="width:100%;padding:16px;font-size:18px;color:var(--a)" onclick="nuevoMix()">Crear nuevo mix instantáneo</button></div>`:'';
 return tb+nw+`<div class="grid">${MS.map((s,i)=>`<div class="card" onclick="mix(${i})"><div class="ph" style="background:linear-gradient(90deg,#ffb74d 25%,#f57c00 25% 50%,#e53935 50% 75%,#d81b60 75%)">🎲</div><p>Mix ${E(s.title)}</p><small>Mix instantáneo</small></div>`).join('')}</div>`};
window.nuevoMix=()=>{const d=document.createElement('div');d.className='dlg';
 d.innerHTML=`<div style="max-height:80vh;overflow:auto"><h3>Elige la canción base del mix</h3>${L.map((x,i)=>`<div class="row" data-i="${i}"><div><b>${E(x.title)}</b><small>${E(x.artist)}</small></div></div>`).join('')}</div>`;
 d.onclick=e=>{const r=e.target.closest('.row');d.remove();if(r){(S.mx=S.mx||[]).push(L[r.dataset.i].id);sv();go('mixes')}};document.body.append(d)};
const yt=id=>{cur&&cur.pause();let b=$('#ytb');if(!b){b=document.createElement('div');b.id='ytb';b.style.cssText='position:fixed;left:0;right:0;bottom:calc(64px + env(safe-area-inset-bottom));background:#000;z-index:7';document.body.append(b)}
 b.innerHTML=`<button onclick="this.parentNode.remove()" style="position:absolute;right:6px;top:0;z-index:1;font-size:22px;color:#fff">✕</button><iframe style="width:100%;height:210px;border:0" allow="autoplay;encrypted-media" allowfullscreen src="https://www.youtube.com/embed/${id}?autoplay=1&playsinline=1"></iframe>`};
window.sh=id=>{const u='https://music.youtube.com/watch?v='+id,d=document.createElement('div');d.className='dlg';
 d.innerHTML=`<div><h3>YT Music</h3><code>${u}</code><button class="btn" id="yp">Reproducir aquí</button> <button class="btn" id="cp">Copiar enlace</button> <button id="cn" style="margin-left:8px">Cancelar</button></div>`;
 document.body.append(d);$('#cn').onclick=()=>d.remove();$('#yp').onclick=()=>{d.remove();yt(id)};$('#cp').onclick=()=>{navigator.clipboard?.writeText(u);d.remove()}};
})();
