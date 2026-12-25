(()=>{const c=document.getElementById('pbBgC'),x=c.getContext('2d'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;let W,H,mx=-999,my=-999;
const fit=()=>{W=c.width=innerWidth;H=c.height=innerHeight;};fit();addEventListener('resize',()=>{fit();if(still)draw(0);});
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;});
const P=[...Array(innerWidth<700?18:38)].map((_,i)=>({x:Math.random()*W,y:Math.random()*H,r:12+Math.random()*22,v:.2+Math.random()*.6,a:Math.random()*6,t:i%4,ox:0,oy:0}));
const shape=[
r=>{x.fillStyle='#8ac95a';x.beginPath();x.moveTo(-r,0);x.quadraticCurveTo(0,-r,r,0);x.quadraticCurveTo(0,r,-r,0);x.fill();x.strokeStyle='#0e312466';x.beginPath();x.moveTo(-r,0);x.lineTo(r,0);x.stroke();},
r=>{x.fillStyle='#ee9400';x.beginPath();x.arc(0,0,r,0,7);x.fill();x.strokeStyle='#ffe39a';x.lineWidth=2;for(let k=0;k<6;k++){x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(k*1.05)*r*.82,Math.sin(k*1.05)*r*.82);x.stroke();}},
r=>{x.fillStyle='#ffd35c';for(let k=-2;k<3;k++){x.beginPath();x.ellipse(k*r*.35,(k%2)*r*.2,r*.3,r*.14,.6,0,7);x.fill();}},
r=>{x.fillStyle='#8ed8cf';x.beginPath();x.moveTo(0,-r);x.bezierCurveTo(r,0,r*.7,r*.8,0,r*.8);x.bezierCurveTo(-r*.7,r*.8,-r,0,0,-r);x.fill();}];
function draw(ms){x.clearRect(0,0,W,H);
[['#ee9400',.15,.2],['#8ac95a',.85,.35],['#ffe39a',.5,.9]].forEach(([col,px,py],i)=>{const cx=W*px+Math.sin(ms/4000+i*2)*120,cy=H*py+Math.cos(ms/5000+i)*90,g=x.createRadialGradient(cx,cy,0,cx,cy,Math.max(W,H)*.4);g.addColorStop(0,col+'55');g.addColorStop(1,col+'00');x.fillStyle=g;x.fillRect(0,0,W,H);});
P.forEach(p=>{if(!still){p.y-=p.v;p.a+=.006*p.v;if(p.y<-40){p.y=H+40;p.x=Math.random()*W;}const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy);if(d<130&&d){p.ox+=dx/d*2.5;p.oy+=dy/d*2.5;}p.ox*=.95;p.oy*=.95;}
x.save();x.globalAlpha=.34;x.translate(p.x+p.ox+Math.sin(p.a*3)*18,p.y+p.oy);x.rotate(p.a);shape[p.t](p.r);x.restore();});
if(!still)requestAnimationFrame(draw);}
draw(0);})();

function pbBowl(){const box=document.getElementById('ytIntakeBox');if(!box)return;let b=document.getElementById('pbBowl');
if(!b){box.children[0].insertAdjacentHTML('afterend','<div id="pbBowl" role="img" aria-label="Portion size bowl"><i></i><i></i><b></b></div>');b=document.getElementById('pbBowl');}
const g=+document.getElementById('mGrams').value||100,y=100-Math.min(95,g/400*100);b.children[0].style.setProperty('--y',y+'%');b.children[1].style.setProperty('--y',(y+7)+'%');b.children[2].textContent=g+' g';}
function pbPop(text){const box=document.getElementById('ytIntakeBox');if(!box)return;[0,1,2].forEach(i=>{const n=document.createElement('span');n.className='pbf';n.textContent=i?'●':text;n.style.cssText=`left:${35+i*15}%;top:45%;--x:${(i-1)*40}px`;box.append(n);setTimeout(()=>n.remove(),900);});}
const _s=syncIntakePreview;syncIntakePreview=(...a)=>{const old=+document.getElementById('mGrams')?.value;_s(...a);pbBowl();const d=+document.getElementById('mGrams').value-old;if(Math.abs(d)>=10)pbPop((d>0?'+':'')+d+' g');};
const _o=openFoodModal;openFoodModal=(...a)=>{_o(...a);pbBowl();};
