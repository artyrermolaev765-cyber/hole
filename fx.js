const FX=(()=>{const c=document.getElementById('c'),x=c.getContext('2d');let W,H,D=devicePixelRatio||1,parts=[],texts=[],pulse=0,t=0;
function rs(){W=innerWidth;H=innerHeight;c.width=W*D;c.height=H*D;x.setTransform(D,0,0,D,0,0)}rs();addEventListener('resize',rs);
const stars=[...Array(150)].map(()=>({a:Math.random()*6.28,r:Math.random()*900,s:Math.random()*1.8+.3,v:Math.random()*.002+.0005}));
const cx=()=>W/2,cy=()=>H*.3,R=()=>Math.min(W,H)*.16;
return{hit:(px,py)=>Math.hypot(px-cx(),py-cy())<R()*1.8&&py<H*.55,pulse(){pulse=1},
boom(px,py,col,n){for(let i=0;i<n;i++){const a=Math.random()*6.28,s=Math.random()*7+2;parts.push({x:px,y:py,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,col})}if(parts.length>600)parts=parts.slice(-600)},
text(px,py,s,col){texts.push({x:px,y:py,s,col,l:1});if(texts.length>40)texts.shift()},
draw(col,ne,size){t++;const X=cx(),Y=cy(),r=R()*size*(1+pulse*.08);pulse*=.88;
const g=x.createRadialGradient(X,Y,0,X,Y,Math.max(W,H));g.addColorStop(0,col?col+'44':'#1a0f3a');g.addColorStop(.45,'#090616');g.addColorStop(1,'#020106');x.fillStyle=g;x.fillRect(0,0,W,H);
for(const s of stars){s.a+=s.v*(1+ne*3);s.r-=.3+ne*1.2;if(s.r<r)s.r=Math.max(W,H)*.8;x.fillStyle='rgba(255,255,255,'+Math.min(1,s.r/200)+')';x.fillRect(X+Math.cos(s.a)*s.r,Y+Math.sin(s.a)*s.r*.9,s.s,s.s)}
x.save();x.translate(X,Y);x.scale(1,.38);x.lineWidth=10;
for(let i=0;i<60;i++){const a=t*(.02+ne*.01)+i*.105,cl=col||(i%2?'#ff9f1c':'#a24bff');x.strokeStyle=cl;x.globalAlpha=.28;x.shadowColor=cl;x.shadowBlur=25;
x.beginPath();x.arc(0,0,r*1.4+Math.sin(i+t*.05)*6,a,a+.08);x.stroke()}x.restore();x.globalAlpha=1;
x.shadowColor=col||'#8a6bff';x.shadowBlur=60;x.fillStyle='#000';x.beginPath();x.arc(X,Y,r,0,6.28);x.fill();
x.shadowBlur=0;x.strokeStyle=col||'#ffcf7a';x.lineWidth=3;x.beginPath();x.arc(X,Y,r+2,0,6.28);x.stroke();
parts=parts.filter(p=>p.l>0);for(const p of parts){p.x+=p.vx;p.y+=p.vy;p.vx+=(X-p.x)*.002;p.vy+=(Y-p.y)*.002;p.l-=.02;x.globalAlpha=p.l;x.fillStyle=p.col;x.fillRect(p.x,p.y,3,3)}
texts=texts.filter(q=>q.l>0);x.font='800 20px system-ui';x.textAlign='center';for(const q of texts){q.y-=1.4;q.l-=.015;x.globalAlpha=q.l;x.fillStyle=q.col;x.fillText(q.s,q.x,q.y)}
x.globalAlpha=1}}})();
