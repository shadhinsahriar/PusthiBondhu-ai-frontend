function pbIntake(){const t=Service.dayTotals(state.selectedDate),g=state.profile.targets,left=Math.round(g.kcal-t.kcal);
return `<div class="rounded-[28px] bg-white  border border-[#F2E9D3]  p-5 shadow-sm">
<div class="flex items-center justify-between"><h2 class="font-display font-bold text-sm text-[#0E3124] ">Daily intake</h2><span class="text-[11px] text-[#6E7A82]">${new Date(state.selectedDate+'T12:00').toLocaleDateString('en-US',{month:'short',day:'numeric'})}</span></div>
<div class="mt-2 text-[#0E3124] "><b class="font-display text-2xl">${Math.round(t.kcal)}</b> <span class="text-xs">of ${g.kcal} kcal, ${left>=0?left+' left':-left+' over'}</span></div>
<div class="grid grid-cols-3 gap-3 mt-2 text-[11px] text-[#0E3124] ">${[['Protein','prot','#8ED8CF'],['Carbs','carb','#8AC95A'],['Fat','fat','#EE9400']].map(([n,k,c])=>`<div>${n}<br><b>${Math.round(t[k])} g</b><div class="pbi-bar"><i style="width:${Math.min(100,t[k]/g[k]*100)}%;background:${c}"></i></div></div>`).join('')}</div>
<button onclick="goView('nutrition')" class="mt-3 w-full py-2 rounded-full bg-[#0E3124] text-[#FFE39A] text-xs font-bold">Open my nutrition</button></div>`;}
renderApp();
