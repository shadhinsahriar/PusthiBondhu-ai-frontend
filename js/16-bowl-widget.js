pbBowl=function(){const f=FOOD_MAP.get(activeFoodModalId),box=document.getElementById('ytIntakeBox');if(!f||!box)return;
const m=(+document.getElementById('mGrams').value||f.servG)/100,g=state.profile.targets;
let w=document.getElementById('pbW');
const macros=[['Protein','prot','g',g.prot,'#8ED8CF'],['Carbs','carb','g',g.carb,'#8AC95A'],['Fat','fat','g',g.fat,'#EE9400']];
const top=[['Fibre','fiber','g',28],['Iron','iron','mg',18],['Calcium','cal','mg',1000],['Zinc','zinc','mg',11],['Magnesium','mag','mg',400],['Potassium','pot','mg',3500],['Vitamin C','vitC','mg',90],['Vitamin A','vitA','µg',900],['Folate','folate','µg',400],['Vitamin B12','vitB12','µg',2.4]]
.filter(n=>f[n[1]]>0).sort((a,b)=>f[b[1]]/b[3]-f[a[1]]/a[3]).slice(0,3).map(n=>[...n,'#FFB52E']);
const list=[...macros,...top];
if(!w||w.dataset.id!==f.id){w?.remove();box.children[0].insertAdjacentHTML('afterend',`<div id="pbW" data-id="${escapeHtml(f.id)}">${list.map((n,i)=>`<div class="pbn" style="--c:${n[4]};animation-delay:${-i*.5}s"><span>${n[0]}</span><b></b><i><em style="width:0"></em></i><span></span></div>`).join('')}</div>`);w=document.getElementById('pbW');w.offsetWidth;}
list.forEach(([n,k,u,t],i)=>{const c=w.children[i],v=(f[k]||0)*m,p=Math.round(v/t*100);c.querySelector('b').textContent=(v<10?v.toFixed(1):Math.round(v))+' '+u;c.querySelector('em').style.width=Math.min(100,p)+'%';c.lastElementChild.textContent=p+'% of daily';});};
renderApp();
