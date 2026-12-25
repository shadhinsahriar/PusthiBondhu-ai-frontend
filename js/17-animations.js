function pbCount(el,v,unit){const from=+el.dataset.v||0,start=performance.now();el.dataset.v=v;
el.classList.remove('pb-flip');void el.offsetWidth;el.classList.add('pb-flip');
const run=now=>{if(+el.dataset.v!==v)return;const p=Math.min(1,(now-start)/600),n=from+(v-from)*(1-Math.pow(1-p,3));el.textContent=(v<10?n.toFixed(1):Math.round(n))+' '+unit;if(p<1)requestAnimationFrame(run);};requestAnimationFrame(run);}
pbBowl=function(){const f=FOOD_MAP.get(activeFoodModalId),box=document.getElementById('ytIntakeBox');if(!f||!box)return;
const m=(+document.getElementById('mGrams').value||f.servG)/100,g=state.profile.targets;
const macros=[['Protein','prot','g',g.prot,'#8ED8CF'],['Carbs','carb','g',g.carb,'#8AC95A'],['Fat','fat','g',g.fat,'#EE9400']];
const top=[['Fibre','fiber','g',28],['Iron','iron','mg',18],['Calcium','cal','mg',1000],['Zinc','zinc','mg',11],['Magnesium','mag','mg',400],['Potassium','pot','mg',3500],['Vitamin C','vitC','mg',90],['Vitamin A','vitA','µg',900],['Folate','folate','µg',400],['Vitamin B12','vitB12','µg',2.4]]
.filter(n=>f[n[1]]>0).sort((a,b)=>f[b[1]]/b[3]-f[a[1]]/a[3]).slice(0,3).map(n=>[...n,'#FFB52E']);
let w=document.getElementById('pbW');
if(!w||w.dataset.id!==f.id){w?.remove();box.children[0].insertAdjacentHTML('afterend',`<div id="pbW" data-id="${escapeHtml(f.id)}"><div class="pbm">${macros.map(n=>`<div style="--c:${n[4]}"><span>${n[0]}</span><b></b><i><em style="width:0"></em></i><span class="pc"></span></div>`).join('')}</div>${top.map(n=>`<div class="pbl" style="--c:${n[4]}"><span>${n[0]}</span><i><em style="width:0"></em></i><b></b><span class="pc"></span></div>`).join('')}</div>`);w=document.getElementById('pbW');w.offsetWidth;}
const cells=[...w.querySelectorAll('.pbm>div,.pbl')];
[...macros,...top].forEach(([n,k,u,t],i)=>{const c=cells[i],v=(f[k]||0)*m,p=Math.round(v/t*100);pbCount(c.querySelector('b'),v,u);c.querySelector('em').style.width=Math.min(100,p)+'%';c.querySelector('.pc').textContent=p+'% of daily';});};
const _om=openFoodModal;openFoodModal=(...a)=>{_om(...a);const col=document.querySelector('#foodModal .fd-layout>div'),more=document.querySelector('#foodModal .fd-more');};
