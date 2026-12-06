(()=>{
const st=document.createElement('style');st.textContent=`
:root{--a:#f0852c;--bg:#e6e6e6}body{font-weight:300}
header h1{font-weight:300;font-size:21px}#logo{display:flex;width:30px}
.tabs{background:var(--bg);border-bottom:1px solid #0002}.tabs button{color:var(--t);font-weight:400;text-transform:uppercase;font-size:14px;opacity:.9;border-bottom:4px solid transparent}.tabs .on{border-color:var(--a)}
.card{border-radius:0;box-shadow:0 1px 2px #0003}.card p{font-weight:300;font-size:18px}.card small+small{padding-top:0}.ph{color:#fff8}
.row{background:none;border-bottom:1px solid #0002}.row b{font-weight:300;font-size:17px}.mix{margin:12px 12px 0}
#dw{background:#fafafa}#dw .top{height:150px;display:flex;align-items:center;gap:12px;background:linear-gradient(120deg,#3b8a86,#2a6e78 50%,#b23b4b)}
#dw>button{font-weight:300;font-size:20px;padding:18px 20px}#dw>.sm{font-size:14px;text-transform:uppercase;border-top:1px solid #0002;padding:16px 20px}
#mp{box-shadow:none;border-top:1px solid #0003}.st2 h4{color:#777;font-weight:400;text-transform:uppercase;font-size:13px;border-bottom:2px solid #0003;padding-bottom:6px}
#fp{padding:0;background:#000}#fp .hd{position:relative;z-index:1;background:#fffc;padding:calc(8px + env(safe-area-inset-top)) 12px 8px}
#fi2{position:absolute;inset:0;width:100%;max-width:none;height:100%;aspect-ratio:auto;margin:0;box-shadow:none}
#ly,#sk,.ctl{position:relative;z-index:1}#ly{color:#000;text-shadow:0 0 6px #fff,0 0 6px #fff}#ly .on{color:#000}.ctl{background:#fffd;margin-top:8px}`;document.head.append(st);
const lg=document.createElement('span');lg.id='logo';lg.innerHTML='<svg viewBox="0 0 24 24"><path fill="#fff" d="M12 3a9 9 0 0 0-9 9v7a2 2 0 0 0 2 2h2v-8H5v-1a7 7 0 0 1 14 0v1h-2v8h2a2 2 0 0 0 2-2v-7a9 9 0 0 0-9-9z"/></svg>';$('#t').before(lg);
$('#dw').innerHTML=`<div class="top"><div style="width:56px;height:56px;margin-left:16px;border-radius:50%;background:#4285f4;display:grid;place-items:center;font-size:28px">👤</div><div style="flex:1">Sin cuenta conectada</div><span style="padding-right:16px">⌄</span></div>
<button onclick="go('home')">Escuchar ahora</button><button onclick="go('lib')">Mi música</button><button onclick="go('mixes')">Mixes instantáneos</button><button onclick="go('wrap')">Tu Wrapped</button><button onclick="go('yt')">YT Music</button>
<button class="sm" onclick="go('set')">⚙ Configuración</button><button class="sm" onclick="scanDev()">⟳ Buscar música en el teléfono</button>`;
const co=URL.createObjectURL.bind(URL);URL.createObjectURL=b=>b&&b.src?b.src:co(b);
V.home=()=>{const lp=P.length&&L.find(x=>x.id==P[P.length-1].id)||null,r=[...L].sort((a,b)=>b.added-a.added).filter(x=>x!==lp).slice(0,30);LS=lp?[lp,...r]:r;
 const w=LS[0]?`<div class="card" onclick="pl(0)" style="grid-column:1/-1;display:flex"><div style="width:50%;flex:none">${img(LS[0])}</div><div style="padding:12px;display:flex;flex-direction:column;min-width:0"><b style="font-weight:300;font-size:20px">${E(LS[0].title)}</b><small style="padding:0">${E(LS[0].artist)}</small><i style="margin-top:auto;color:var(--s)">${lp?'Reproducido recientemente':'Agregada recientemente a Mi música'}</i></div></div>`:'';
 return mixCard()+`<div class="grid">${w}${LS.slice(1).map((x,i)=>`<div class="card" onclick="pl(${i+1})">${img(x)}<p>${E(x.title)}</p><small>${E(x.artist)}</small><small><i>Agregada recientemente a Mi música</i></small></div>`).join('')}</div>`};
window.det=i=>{const[k,a]=G[i];dt=true;$('#nb').textContent='‹';$('#t').textContent=k;
 $('#m').innerHTML=`<div style="height:170px;background:#bdbdbd;display:grid;place-items:center;font-size:90px;color:#fff6">🎧</div><div style="display:flex;gap:12px;margin:-60px 12px 10px;align-items:flex-end"><div class="card" style="width:46%;flex:none;border:3px solid #fff">${img(a[0])}</div><div style="min-width:0;padding-bottom:6px"><div style="font-size:24px;line-height:1.1">${E(k)}</div><small style="padding:4px 0">${E(tab=='albums'?a[0].artist:'')}</small><small style="padding:0;text-transform:uppercase">${a.length} canciones</small></div></div>`+list(a)};
const os=V.set;V.set=()=>os()+`<div class="st2"><h4>Música en el teléfono</h4><label>Buscar canciones de nuevo<button class="btn" style="margin:0" onclick="scanDev()">Buscar</button></label></div>`;
if(!S.v14){S.v14=1;S.a='#f0852c';tab='albums';ap()}
const MSc=window.Capacitor?.registerPlugin?.('MusicScanner'),fx=s=>s&&s!='<unknown>'?s:null;
window.scanDev=async()=>{try{const r=await MSc.scan();
 L=r.songs.map(s=>({id:'m'+s.id,mid:s.id,aid:s.aid,title:s.title||'Sin título',artist:fx(s.artist)||'Artista desconocido',album:fx(s.album)||'Álbum desconocido',year:+s.year||0,added:(s.added||0)*1000,u:'',blob:{src:Capacitor.convertFileSrc('file://'+s.path)}}));
 go(view);art()}catch(e){$('#m').innerHTML='<div class="em">Permite el acceso a tu música para verla aquí.<br><button onclick="scanDev()">Reintentar</button></div>'}};
async function art(){const m=new Map();L.forEach(x=>{m.has(x.aid)||m.set(x.aid,[]);m.get(x.aid).push(x)});let n=0;
 for(const[,xs]of m){try{const r=await MSc.art({id:xs[0].mid});if(r.data)xs.forEach(x=>x.u=r.data)}catch{}if(++n==12&&!dt)go(view)}if(!dt)go(view)}
if(window.Capacitor?.isNativePlatform?.())scanDev();
})();
