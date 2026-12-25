const pbKey=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
pbIntake=function(){const t=Service.dayTotals(state.selectedDate),g=state.profile.targets,left=Math.round(g.kcal-t.kcal);
const M=[['Protein','prot','#8ED8CF',44],['Carbs','carb','#8AC95A',33],['Fat','fat','#EE9400',22]],pc=k=>Math.min(100,t[k]/g[k]*100);
return `<div class="bg-white rounded-[28px] p-5 shadow-sm text-[#0E3124] "><div class="flex justify-between"><h2 class="font-display font-bold text-sm">Daily intake</h2><span class="text-[11px]">${new Date(state.selectedDate+'T12:00').toLocaleDateString('en-US',{month:'short',day:'numeric'})}</span></div>
<div class="flex items-center gap-4 mt-2"><svg class="pbr" viewBox="0 0 100 100" role="img" aria-label="Macro rings">${M.map(([n,k,c,r])=>`<circle cx="50" cy="50" r="${r}" stroke="#8882"/><circle class="v" cx="50" cy="50" r="${r}" stroke="${c}" pathLength="100" style="stroke-dasharray:${pc(k)} 100"/>`).join('')}</svg>
<div class="text-xs"><b class="font-display text-2xl">${Math.round(t.kcal)}</b> kcal<div>${left>=0?left+' left':-left+' over'} of ${g.kcal}</div>${M.map(([n,k,c])=>`<div><span style="color:${c}">●</span> ${n} ${Math.round(t[k])}/${g[k]} g</div>`).join('')}</div></div>
<button onclick="goView('nutrition')" class="mt-3 w-full py-2 rounded-full bg-[#0E3124] text-[#FFE39A] text-xs font-bold pb-on">Open my nutrition</button></div>`;};
function pbPick(k){state.selectedDate=k;saveState();renderApp();}
function pbShift(n){const d=new Date(state.selectedDate+'T12:00');d.setDate(d.getDate()+n);pbPick(pbKey(d));}
function pbWeek(){const s=new Date(state.selectedDate+'T12:00');s.setDate(s.getDate()-s.getDay());
const days=[...Array(7)].map((_,i)=>{const d=new Date(s);d.setDate(s.getDate()+i);const k=pbKey(d),kc=Math.round(Service.dayTotals(k).kcal);
return `<button class="pbd ${k===state.selectedDate?'sel':''}" onclick="pbPick('${k}')" aria-label="${d.toDateString()}, ${kc} kcal">${'SMTWTFS'[i]}<i><em style="height:${Math.min(100,kc/state.profile.targets.kcal*100)}%"></em></i><b>${d.getDate()}</b></button>`;}).join('');
return `<div class="flex justify-between items-center mb-2"><button class="px-3" onclick="pbShift(-7)" aria-label="Previous week">‹</button><b class="text-sm">${s.toLocaleString('en-US',{month:'long',year:'numeric'})}</b><button class="px-3" onclick="pbShift(7)" aria-label="Next week">›</button></div><div class="flex gap-1">${days}</div><button class="mt-2 text-xs font-bold" onclick="pbPick(pbKey(new Date()))">Go to today</button>`;}

fdTabs=function(){};
function pbViz(){const f=FOOD_MAP.get(activeFoodModalId),box=document.getElementById('ytIntakeBox');if(!f||!box||!box.nextElementSibling)return;
let v=document.getElementById('pbv');if(!v){v=document.createElement('div');v.id='pbv';v.className='pbv';box.nextElementSibling.prepend(v);}
const m=(+document.getElementById('mGrams').value||f.servG)/100,g=state.profile.targets;
v.innerHTML=[['Calories','kcal','#FFB52E'],['Protein','prot','#8ED8CF'],['Carbs','carb','#8AC95A'],['Fat','fat','#EE9400']].map(([n,k,c])=>{const p=Math.round(f[k]*m/g[k]*100);return `<div><div style="--p:${Math.min(100,p)};--c:${c}">${p}%</div>${n} of daily</div>`;}).join('');}
const _sync=syncIntakePreview;syncIntakePreview=(...a)=>{_sync(...a);pbViz();};
const _open=openFoodModal;openFoodModal=(...a)=>{_open(...a);pbViz();};

const MEAT='Meat & Poultry',_list=getFilteredFoods;
getFilteredFoods=()=>{const l=_list();if(state.explore.category==='All'&&state.explore.sort==='photo_first')l.sort((a,b)=>(b.group===MEAT)-(a.group===MEAT));return l;};
const _rndr=renderApp;renderApp=()=>{_rndr();
const cal=document.querySelector('#appRoot main .grid-cols-7');
if(state.activeView==='overview'&&cal){const c=document.createElement('div');c.className='bg-white rounded-[28px] p-4 shadow-sm text-[#0E3124] ';c.innerHTML=pbWeek();cal.parentElement.replaceWith(c);}
if(state.activeView==='explore'){const btns=[...document.querySelectorAll('#appRoot main button')],meat=btns.find(b=>b.textContent.trim()===MEAT);
if(meat){const row=meat.parentElement,all=[...row.children].find(b=>b.textContent.trim()==='All');row.classList.add('pb-wrap');if(all)all.after(meat);
const panel=row.closest('.card,[class*="rounded-"]')||row.parentElement;
panel.querySelectorAll('button').forEach(b=>{b.classList.add('pb-chip');const n=getComputedStyle(b).backgroundColor.match(/[\d.]+/g);if(n&&n[3]!=='0'&&+n[0]+ +n[1]+ +n[2]<200)b.classList.add('pb-on');});}}};
state.explore.category='All';state.explore.sort='photo_first';
renderApp();
