const $=id=>document.getElementById(id),KEY='dyra2',now=()=>performance.now()/1000,rnd=(a,b)=>a+Math.random()*(b-a);
let S,M={},act=[],fl=[],tab='b',lastKey='',combo=0,lastCl=0,nextEv=[],nextPl=0;
function fresh(){return{s:0,tot:0,all:0,b:B.map(()=>0),u:{},a:{},dm:0,cl:0,ev:0,pl:0,rb:0,vet:0,t:Date.now()}}
function load(){try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S){S=fresh();try{if(localStorage.length>0){S.vet=1;S.dm=10}}catch(e){}}
S=Object.assign(fresh(),S);while(S.b.length<B.length)S.b.push(0)}
function save(){S.t=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function calc(){const bm=B.map(()=>1),k={click:1,cp:0,all:1,ef:1,ed:1,ep:1,pf:0,pp:1,co:1,of:.5};
for(const u of U)if(S.u[u.id]){const f=u.fx;if(f.b!=null){bm[f.b]*=2;continue}for(const p in f){if(p=='cp'||p=='pf'||p=='of')k[p]+=f[p];else k[p]*=f[p]}}
k.all*=(1+Object.keys(S.a).length*.02)*(1+S.dm*.05);let r=0;B.forEach((b,i)=>r+=S.b[i]*b[3]*bm[i]);M=k;M.bm=bm;M.base=r*k.all}
function earn(g){S.s+=g;S.tot+=g;S.all+=g}
function mults(){let p=1,c=1;for(const a of act){if(a.click)c*=a.m;else p*=a.m}return[p,c]}
const bCost=i=>Math.ceil(B[i][2]*Math.pow(1.15,S.b[i]));
const dmGain=()=>S.tot>=1e12?Math.floor(10*Math.sqrt(S.tot/1e12)):0;
function flash(c,o){const f=$('flash');f.style.background=c;f.style.opacity=o;setTimeout(()=>f.style.opacity=0,150)}
let tt;function toast(m){const e=$('toast');e.textContent=m;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2800)}
load();calc();
{const sec=Math.min((Date.now()-S.t)/1000,8*3600);if(sec>60){const g=M.base*sec*Math.min(M.of,1);earn(g);setTimeout(()=>toast('Пока тебя не было: +'+fmt(g)),800)}}
if(S.vet&&!S.a.vet)setTimeout(()=>toast('Ветеран! Старт с 10 тёмной материи (+50% к доходу)'),3500);
EV.forEach((e,i)=>nextEv[i]=now()+rnd(e.f[0],e.f[1])*M.ef*.5);nextPl=now()+30;
function activate(e,m){const mm=m||e.m*M.ep,d=e.d*M.ed;act.push({n:e.n,e:e.e,m:mm,c:e.c,click:e.click,end:now()+d});
flash(e.c,mm>=100?.6:.3);toast(`${e.e} ${e.n}: x${fmt(mm)}${e.click?' к кликам':''} на ${Math.round(d)} сек`)}
function kill(o){o.dead=1;o.d.remove()}
function spawn(e,hold){const d=document.createElement('div');d.className='fo'+(hold?' hold':'');d.textContent=e.e;
const o={d,e,hold,x:-70,y:innerHeight*rnd(.1,.42),vx:rnd(1,1.8)*(hold?.35:1),vy:rnd(-.3,.3),h:0,holding:false,born:now()};
if(Math.random()<.5){o.x=innerWidth+10;o.vx*=-1}
d.addEventListener('pointerdown',ev=>{ev.preventDefault();if(hold){o.holding=true;d.setPointerCapture(ev.pointerId)}else{kill(o);S.ev++;activate(e);FX.boom(o.x+25,o.y+25,e.c,70);Music.blip(30)}});
if(hold)['pointerup','pointercancel','lostpointercapture'].forEach(n=>d.addEventListener(n,()=>o.holding=false));
$('fl').appendChild(d);fl.push(o)}
$('c').addEventListener('pointerdown',e=>{if(!FX.hit(e.clientX,e.clientY))return;const t=now();combo=t-lastCl<.4?combo+1:1;lastCl=t;
const cm=1+Math.min(Math.floor(combo*M.co/10),20),[pm,cmul]=mults(),g=(M.click*M.all+M.base*M.cp)*pm*cmul*cm;
earn(g);S.cl++;FX.pulse();const col=act.length?act[act.length-1].c:'#a78bff';
FX.boom(e.clientX,e.clientY,col,12+Math.min(combo,40));FX.text(e.clientX,e.clientY-20,'+'+fmt(g),cm>1?'#ffd166':'#fff');
$('combo').textContent=cm>1?'КОМБО x'+cm:'';Music.blip(combo)});
function items(){if(tab=='b')return B.map((b,i)=>{const c=bCost(i);return{id:'B'+i,e:b[1],n:`${b[0]} · ${S.b[i]} шт.`,
d:`Каждая даёт +${fmt(b[3]*M.bm[i]*M.all)} / сек`,p:fmt(c),ok:S.s>=c}}).filter((x,i)=>i==0||S.b[i-1]>0||S.all>=B[i][2]*.5);
if(tab=='u'){const n=Object.keys(S.u).length;return U.filter(u=>!S.u[u.id]&&(!u.req||u.req(S))).slice(0,30).map(u=>({id:'U'+u.id,e:u.e,n:u.n,d:u.d,p:fmt(u.c),ok:S.s>=u.c}))
.concat([{id:'X',e:'📊',n:`Куплено ${n} из ${U.length}`,d:'Новые усиления открываются по мере покупки построек',p:'',ok:false}])}
if(tab=='a'){const n=Object.keys(S.a).length;return[{id:'X',e:'🏆',n:`Получено ${n} из ${A.length}`,d:`Сейчас награды дают +${n*2}% ко всему доходу`,p:'',done:true}]
.concat(A.map(a=>({id:'A'+a.id,e:S.a[a.id]?'🏆':'🔒',n:a.n,d:'Награда: весь доход +2%',p:'',done:!!S.a[a.id]})).sort((x,y)=>y.done-x.done))}
const g=dmGain();return[{id:'P',e:'🕳️',n:'Переродиться',d:`Сбрасывает материю, постройки и усиления (награды остаются). Даст ${g} тёмной материи, каждая навсегда +5% к доходу. Доступно после 1 трлн за забег. Сейчас за забег: ${fmt(S.tot)}`,p:g?'+'+g:'',ok:g>0},
{id:'X',e:'🌑',n:`Тёмная материя: ${S.dm}`,d:`Даёт +${S.dm*5}% ко всему доходу навсегда. Перерождений: ${S.rb}`,p:'',done:true}]}
function render(){const l=items(),key=tab+l.map(i=>i.id).join(),el=$('list');
if(key!=lastKey){lastKey=key;el.innerHTML=l.map(i=>`<div class="it" data-id="${i.id}"><i></i><div class="t"><div class="n"></div><div class="d"></div></div><div class="p"></div></div>`).join('')}
l.forEach((i,k)=>{const d=el.children[k];d.className='it'+(i.ok?' ok':i.done?' done':' no');d.querySelector('i').textContent=i.e;
d.querySelector('.n').textContent=i.n;d.querySelector('.d').textContent=i.d;d.querySelector('.p').textContent=i.p})}
$('list').addEventListener('click',e=>{const d=e.target.closest('.it');if(!d)return;const id=d.dataset.id,t=id[0],v=id.slice(1);let ok=false;
if(t=='B'){const i=+v,c=bCost(i);if(S.s>=c){S.s-=c;S.b[i]++;ok=true}}
else if(t=='U'){const u=U.find(u=>u.id==v);if(u&&S.s>=u.c){S.s-=u.c;S.u[u.id]=1;ok=true}}
else if(t=='P'){const g=dmGain();if(g&&confirm(`Переродиться и получить ${g} тёмной материи?`)){Object.assign(S,{s:0,tot:0,b:B.map(()=>0),u:{},dm:S.dm+g,rb:S.rb+1});act=[];ok=true;flash('#ffffff',.9);save()}}
if(ok){Music.blip(20);FX.pulse();calc();render()}});
document.querySelectorAll('#tabs b').forEach(b=>b.onclick=()=>{tab=b.dataset.t;document.querySelectorAll('#tabs b').forEach(x=>x.classList.toggle('on',x==b));render()});
function checkA(){for(const a of A)if(!S.a[a.id]&&a.q(S)){S.a[a.id]=1;toast('🏆 '+a.n+' (+2% к доходу)');calc()}}
function hudEv(){const t=now();$('evs').innerHTML=act.map(a=>`<span class="ev" style="color:${a.c};border-color:${a.c};box-shadow:0 0 14px ${a.c}">${a.e} x${fmt(a.m)}${a.click?' клик':''} ${Math.ceil(a.end-t)}с</span>`).join('')}
$('mus').onclick=e=>{e.stopPropagation();$('mus').textContent=Music.toggle()?'🎵':'🔇'};
document.addEventListener('pointerdown',()=>{if(!Music.started)$('mus').textContent=Music.toggle()?'🎵':'🔇'},{once:true});
let lt=now(),acc=0;
function loop(){const t=now(),dt=Math.min(t-lt,1);lt=t;act=act.filter(a=>a.end>t);Music.hype=act.length?1:0;
const[pm]=mults();earn(M.base*pm*dt);
EV.forEach((e,i)=>{if(t>nextEv[i]){spawn(e);nextEv[i]=t+rnd(e.f[0],e.f[1])*M.ef}});
if(t>nextPl){spawn(PLANET,1);nextPl=t+Math.max(60-M.pf,20)}
for(const o of fl){if(o.hold&&o.holding){o.h+=dt/2}else{o.x+=o.vx;o.y+=o.vy;if(o.hold)o.h=Math.max(0,o.h-dt)}
if(o.hold){o.d.style.setProperty('--p',o.h*360+'deg');if(o.h>=1){kill(o);S.pl++;activate(PLANET,50*M.pp);FX.boom(o.x+35,o.y+35,PLANET.c,120);Music.blip(36)}}
if(o.x<-120||o.x>innerWidth+120||t-o.born>(o.hold?25:14))kill(o);else o.d.style.transform=`translate(${o.x}px,${o.y}px)`}
fl=fl.filter(o=>!o.dead);if(t-lastCl>.6&&combo){combo=0;$('combo').textContent=''}
FX.draw(act.length?act[act.length-1].c:null,act.length,1+Math.min(Math.log10(S.all+1)/60,.3));
$('score').textContent=fmt(S.s);$('rate').textContent='+'+fmt(M.base*pm)+' / сек';
acc+=dt;if(acc>.4){acc=0;hudEv();render();checkA()}requestAnimationFrame(loop)}
render();loop();setInterval(save,5000);document.addEventListener('visibilitychange',save);addEventListener('pagehide',save);
