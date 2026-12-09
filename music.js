const Music=(()=>{let ac,master,on=false,step=0,next=0,timer;
const ch=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],sc=[69,72,74,76,79,81,84];
const mf=n=>440*Math.pow(2,(n-69)/12);
function tone(f,t,d,type,v,cut){const o=ac.createOscillator(),g=ac.createGain(),fl=ac.createBiquadFilter();o.type=type;o.frequency.value=f;
fl.type='lowpass';fl.frequency.value=cut;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+d);
o.connect(fl);fl.connect(g);g.connect(master);o.start(t);o.stop(t+d+.05)}
function kick(t){const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(40,t+.15);
g.gain.setValueAtTime(.9,t);g.gain.exponentialRampToValueAtTime(.001,t+.3);o.connect(g);g.connect(master);o.start(t);o.stop(t+.3)}
let nb;function hat(t,v){if(!nb){nb=ac.createBuffer(1,2205,44100);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nb;f.type='highpass';f.frequency.value=7000;
g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.05);s.connect(f);f.connect(g);g.connect(master);s.start(t)}
function sched(){const sp=60/112/4;while(next<ac.currentTime+.15){const bar=Math.floor(step/16)%4,s=step%16,c=ch[bar],h=M.hype;
if(s%4==0)kick(next);if(s%2==1||h)hat(next,s%2?.14:.06);if(s==4||s==12)hat(next,.3);
tone(mf(c[0]-24),next,sp*.9,'sawtooth',.2,400+h*300);
if(s%2==0)tone(mf(c[(s/2)%3]+12),next,sp*1.6,'square',.05,2200+h*800);
if(s==0)c.forEach(n=>tone(mf(n),next,sp*16,'sawtooth',.035,1100));
if(h&&s%4==2)tone(mf(sc[Math.floor(Math.random()*sc.length)]),next,sp*3,'triangle',.12,4000);
next+=sp;step++}}
const M={hype:0,started:false,toggle(){if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=.32;
const dl=ac.createDelay(),fb=ac.createGain();dl.delayTime.value=.32;fb.gain.value=.3;master.connect(ac.destination);master.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(ac.destination)}
M.started=true;on=!on;if(on){ac.resume();next=ac.currentTime+.05;timer=setInterval(sched,40)}else clearInterval(timer);return on},
blip(k){if(!on)return;tone(mf(72+Math.min(k,24)),ac.currentTime,.12,'square',.06,3000)}};return M})();
