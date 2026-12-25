let foodModalChart = null;
let foodModalSideFilter = 'same';
let activeFoodModalId = null;

function setFoodModalSideFilter(flt) {
  foodModalSideFilter = flt;
  if (activeFoodModalId) openFoodModal(activeFoodModalId, true);
}

function getRelatedFoodsForWatch(currentFood) {
  const others = FOODS.filter(x => x.id !== currentFood.id);
  let pool = [];
  if (foodModalSideFilter === 'same') {
    pool = others.filter(x => x.group === currentFood.group);
    if (pool.length < 8) pool = [...pool, ...others.filter(x => x.group !== currentFood.group)];
  } else if (foodModalSideFilter === 'suitable') {
    pool = others.filter(x => evaluateSuitability(x, state.profile).status === 'suitable');
  } else if (foodModalSideFilter === 'protein') {
    pool = [...others].sort((a, b) => (b.prot || 0) - (a.prot || 0));
  } else {
    pool = others;
  }
  return pool
    .sort((a, b) => {
      if (foodModalSideFilter === 'protein') return (b.prot || 0) - (a.prot || 0);
      return (FOOD_IMAGES[b.id] ? 1 : 0) - (FOOD_IMAGES[a.id] ? 1 : 0);
    })
    .slice(0, 18);
}

function openFoodModal(id, keepScroll) {
  const f = FOOD_MAP.get(id); if (!f) return;
  activeFoodModalId = id;
  clearTimeout(_foodCloseTimer);
  if (!FOOD_IMAGES[f.id] && !pixabayFailed.has(f.id)) {
    fetchPixabayForFood(f).then(ok => {
      if (ok && activeFoodModalId === id && !document.getElementById('foodModal').classList.contains('hidden')) openFoodModal(id, true);
      if (ok && state.activeView === 'explore') { updateExploreGrid(); updatePhotoStatsUI(); }
    });
  }

  const ai = generateAiSuggestion(f, state.profile);
  const hs = computeHealthScore ? computeHealthScore(f, state.profile) : 8;
  const imgEntry = FOOD_IMAGES[f.id];
  const related = getRelatedFoodsForWatch(f);

  const dvRef = {
    'Fiber': [f.fiber, 'g', 28, 'bg-[#8AC95A]'],
    'Calcium': [f.cal, 'mg', 1000, 'bg-[#5BC0F8]'],
    'Iron': [f.iron, 'mg', 18, 'bg-rose-500'],
    'Zinc': [f.zinc, 'mg', 11, 'bg-[#7465E8]'],
    'Magnesium': [f.mag, 'mg', 400, 'bg-[#8AC95A]'],
    'Potassium': [f.pot, 'mg', 3500, 'bg-blue-500'],
    'Sodium': [f.sod, 'mg', 2300, 'bg-amber-500'],
    'Vitamin C': [f.vitC, 'mg', 90, 'bg-orange-400'],
    'Vitamin D': [f.vitD, 'µg', 20, 'bg-[#C05AF7]'],
    'Vitamin B12': [f.vitB12, 'µg', 2.4, 'bg-[#EE9400]'],
    'Folate': [f.folate, 'µg', 400, 'bg-[#8AC95A]'],
    'Vitamin A': [f.vitA, 'µg', 900, 'bg-yellow-500'],
  };
  const dvList = Object.entries(dvRef)
    .filter(([, arr]) => arr[0] !== null && arr[0] !== undefined)
    .map(([name, [val, unit, dv, bar]]) => ({ name, val, unit, pct: Math.min(100, Math.round((val / dv) * 100)), rawPct: Math.round((val / dv) * 100), bar }))
    .sort((a, b) => b.rawPct - a.rawPct);

  const pCal = (f.prot || 0) * 4;
  const cCal = (f.carb || 0) * 4;
  const fatCal = (f.fat || 0) * 9;
  const sumCal = Math.max(1, pCal + cCal + fatCal);
  const pShare = Math.round(pCal / sumCal * 100);
  const cShare = Math.round(cCal / sumCal * 100);
  const fatShare = Math.max(0, 100 - pShare - cShare);

  document.getElementById('foodModalBody').innerHTML = `

    <div class="flex items-center justify-between gap-3 mb-4">
      <button onclick="closeFoodModal()" class="px-4 py-2 rounded-full bg-white  border border-stone-200/80  text-xs font-bold flex items-center gap-2 hover:border-[#8AC95A] shadow-sm transition-colors">
        <i data-lucide="arrow-left" class="w-4 h-4"></i>Back to Pushtibondhu
      </button>
      <div class="hidden sm:flex items-center gap-2 text-xs text-stone-500 font-semibold">
        <span>${escapeHtml(f.group)}</span>
        <span>•</span>
        <span>ID ${escapeHtml(f.id)}</span>
      </div>
      <button onclick="closeFoodModal()" title="Close" class="w-9 h-9 rounded-full bg-white  border border-stone-200/80  flex items-center justify-center hover:bg-rose-50 hover:text-rose-600 transition-colors">
        <i data-lucide="x" class="w-4 h-4"></i>
      </button>
    </div>

    <div class="fd-layout">

      <div class="space-y-4 min-w-0">

        <div class="relative rounded-3xl overflow-hidden bg-stone-900 shadow-float aspect-[16/9] w-full">
          ${renderFoodMedia(f, 'w-full h-full', 'w-14 h-14')}
          <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-4 sm:p-6 flex flex-wrap items-end justify-between gap-3">
            <div class="text-white">
              <div class="flex flex-wrap items-center gap-2 mb-1.5">
                <span class="px-2.5 py-0.5 rounded-full bg-[#0E3124] text-white text-[10px] font-bold uppercase tracking-wide">${escapeHtml(f.group)}</span>

              </div>
              <div class="font-display text-lg sm:text-2xl font-extrabold leading-tight drop-shadow">${escapeHtml(f.name)}</div>
            </div>
            ${imgEntry ? `<a href="${escapeHtml(imgEntry.originalPageUrl)}" target="_blank" rel="noopener" class="px-3 py-1 rounded-full bg-black/55 backdrop-blur text-white text-[10px] hover:underline">${imgEntry.photographer ? 'Photo: ' + escapeHtml(imgEntry.photographer) + ' · ' : ''}${escapeHtml(imgEntry.source || 'Verified')}</a>` : ''}
          </div>
        </div>

        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
          <div>
            <h2 class="font-display text-xl sm:text-2xl font-extrabold text-[#141413] ">${escapeHtml(f.name)}</h2>
            <p class="text-xs text-stone-500 mt-0.5">${escapeHtml(f.local || 'Typical serving ' + f.servG + 'g')} · ${Math.round(f.kcal)} kcal / 100g · Allergens: ${escapeHtml(f.allergens)}</p>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button onclick="document.getElementById('ytIntakeBox').scrollIntoView({behavior:'smooth',block:'center'})" class="px-4 py-2 rounded-full coral-hero text-white text-xs font-bold hover:opacity-95 transition-opacity">+ Log Meal</button>
          </div>
        </div>

        <div class="card fd-ai rounded-3xl p-5 space-y-3">
          <h3 class="font-extrabold text-base"><span class="ai-orb">${LP_MASCOT}</span> AI Suggestion</h3>
          ${aiSlot([ai.verdict + '. ' + ai.headline, ai.summary, ...ai.reasons.map(r => '• ' + r), ...ai.tips.map(t => '• ' + t), `Today's fit (${f.servG}g): ${ai.dailyFit}`].join('\n'), 'food')}
          <div class="flex flex-wrap gap-2">${[['swap','Healthier swaps'],['portion','Portion guide'],['time','Best time to eat'],['nutri','Nutrient breakdown'],['pair','Pair it with']].map(([k,l]) => `<button onclick="foodAsk('${escapeHtml(f.id)}','${k}')" class="px-3 py-1.5 rounded-full border text-xs font-bold">${l}</button>`).join('')}</div>
          <div id="foodAnswer"></div>
          <span class="text-[10px]">Informational only — not medical advice</span>
        </div>

        <div id="ytIntakeBox" class="card rounded-3xl p-5 sm:p-6 bg-white  border border-[#8AC95A]/30 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="text-[10px] font-bold uppercase tracking-wider text-stone-400">Intake Portion Studio</div>
              <div class="flex items-baseline gap-2.5 mt-0.5">
                <span id="intakeGramDisplay" class="font-display text-3xl font-extrabold tabular-nums text-[#141413] ">${f.servG}g</span>
                <span id="intakeKcalLive" class="text-sm font-bold text-[#8AC95A] tabular-nums">${Math.round(f.kcal * f.servG / 100)} kcal</span>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <button type="button" onclick="stepIntakeAmount(-10, ${f.kcal}, ${f.prot}, ${f.carb}, ${f.fat})" class="w-10 h-10 rounded-full bg-[#F3F0EC]  border border-stone-200  font-extrabold text-lg hover:bg-[#FFE4D8] transition-colors active:scale-90">−</button>
              <input id="mGrams" type="number" min="10" max="1000" value="${f.servG}" oninput="syncIntakePreview(this.value, ${f.kcal}, ${f.prot}, ${f.carb}, ${f.fat})" class="w-16 py-2 rounded-xl border border-stone-200  bg-[#F3F0EC]  text-xs font-extrabold text-center tabular-nums">
              <button type="button" onclick="stepIntakeAmount(10, ${f.kcal}, ${f.prot}, ${f.carb}, ${f.fat})" class="w-10 h-10 rounded-full coral-hero text-white font-extrabold text-lg hover:opacity-90 transition-opacity active:scale-90">+</button>
            </div>
          </div>

          <input id="mGramsSlider" type="range" min="10" max="500" step="5" value="${Math.min(500, f.servG)}" oninput="syncIntakePreview(this.value, ${f.kcal}, ${f.prot}, ${f.carb}, ${f.fat})" class="w-full intake-slider">

          <div class="flex flex-wrap gap-1.5">
            ${[[50,'Taste'],[100,'Standard'],[150,'Bowl'],[200,'Large'],[250,'Extra'],[300,'Feast']].map(([g,lbl]) =>
              `<button type="button" onclick="syncIntakePreview(${g}, ${f.kcal}, ${f.prot}, ${f.carb}, ${f.fat})" class="px-3.5 py-1.5 rounded-full text-[11px] font-bold bg-[#F3F0EC]  hover:bg-[#8AC95A] hover:text-white transition-all active:scale-95">${g}g · ${lbl}</button>`
            ).join('')}
          </div>

          <div class="grid grid-cols-3 gap-2.5 text-center text-xs tabular-nums">
            <div class="p-2.5 rounded-2xl bg-[#FFE4D8]/80 text-[#9A3412]"><div id="liveCarbVal" class="font-display font-extrabold text-sm">${(f.carb * f.servG / 100).toFixed(1)}g</div><div class="text-[9px] font-bold uppercase opacity-75">Carbs</div></div>
            <div class="p-2.5 rounded-2xl bg-sky-100/80 text-sky-900"><div id="liveProtVal" class="font-display font-extrabold text-sm">${(f.prot * f.servG / 100).toFixed(1)}g</div><div class="text-[9px] font-bold uppercase opacity-75">Protein</div></div>
            <div class="p-2.5 rounded-2xl bg-[#FFF4D6]/80 text-[#0E3124]"><div id="liveFatVal" class="font-display font-extrabold text-sm">${(f.fat * f.servG / 100).toFixed(1)}g</div><div class="text-[9px] font-bold uppercase opacity-75">Fat</div></div>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div class="flex flex-wrap gap-1.5" id="mMealPills">
              ${['Breakfast','Lunch','Dinner','Snacks'].map((ml, i) =>
                `<button type="button" data-meal="${ml}" onclick="selectModalMeal('${ml}')" class="px-3.5 py-1.5 rounded-full text-[11px] font-bold transition-all ${i===2?'coral-hero text-white':'bg-[#F3F0EC]  text-stone-600 '}">${ml}</button>`
              ).join('')}
            </div>
            <input id="mMeal" type="hidden" value="Dinner">
            <button onclick="Service.addLog('${escapeHtml(f.id)}', document.getElementById('mMeal').value, document.getElementById('mGrams').value); closeFoodModal();" class="px-6 py-2.5 rounded-full coral-hero text-white text-xs font-extrabold hover:scale-105 active:scale-95 transition-transform shadow-sm">Add to Meal ✓</button>
          </div>
        </div>

        <div class="card rounded-3xl p-5 sm:p-6 space-y-5">
          <div class="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
            <div class="sm:col-span-5 relative h-44 flex items-center justify-center">
              <canvas id="foodMacroChart"></canvas>
              <div class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span class="font-display text-xl font-extrabold tabular-nums">${Math.round(f.kcal)}</span>
                <span class="text-[9px] font-bold uppercase text-stone-400">kcal / 100g</span>
              </div>
            </div>
            <div class="sm:col-span-7 space-y-3 text-xs tabular-nums">
              <div class="text-[11px] font-bold uppercase tracking-wider text-stone-400">Macronutrient Breakdown</div>
              <div class="flex items-center justify-between"><span class="flex items-center gap-2 font-semibold"><span class="w-3 h-3 rounded-full bg-[#8AC95A]"></span>Carbohydrates</span><span><strong>${f.carb}g</strong> <span class="text-stone-400">(${cShare}%)</span></span></div>
              <div class="flex items-center justify-between"><span class="flex items-center gap-2 font-semibold"><span class="w-3 h-3 rounded-full bg-[#5BC0F8]"></span>Protein</span><span><strong>${f.prot}g</strong> <span class="text-stone-400">(${pShare}%)</span></span></div>
              <div class="flex items-center justify-between"><span class="flex items-center gap-2 font-semibold"><span class="w-3 h-3 rounded-full bg-[#C05AF7]"></span>Total Fat</span><span><strong>${f.fat}g</strong> <span class="text-stone-400">(${fatShare}%)</span></span></div>
            </div>
          </div>

          ${dvList.length ? `<div class="pt-4 border-t border-stone-200/70  space-y-3">
            <div class="text-[11px] font-bold uppercase tracking-wider text-stone-400">Micronutrient Profile (% Daily Value per 100g)</div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
              ${dvList.map(m => `<div class="space-y-1">
                <div class="flex items-center justify-between text-[11px] tabular-nums">
                  <span class="font-semibold text-stone-700 ">${m.name}</span>
                  <span class="text-stone-500"><strong>${m.val}${m.unit}</strong> · ${m.rawPct}% DV</span>
                </div>
                <div class="h-2 rounded-full bg-stone-200/70  overflow-hidden"><div class="h-full ${m.bar} rounded-full anim-bar" style="width:${m.pct}%"></div></div>
              </div>`).join('')}
            </div>
          </div>` : ''}
        </div>
      </div>

      <aside class="fd-more min-w-0">
        <div class="card rounded-3xl p-4 space-y-3">
          <div class="flex items-center justify-between">
            <h3 class="font-display font-bold text-sm"><span class="ai-orb">${LP_MASCOT}</span> More to explore</h3>
            <span class="text-[10px] font-bold text-stone-400">${related.length} shown</span>
          </div>

          <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            ${[['same','Similar'],['suitable','Suitable'],['protein','High Protein'],['all','All']].map(([k,lbl]) =>
              `<button type="button" onclick="setFoodModalSideFilter('${k}')" class="px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap transition-colors ${foodModalSideFilter===k?'coral-hero text-white':'bg-[#F3F0EC]  text-stone-600  hover:bg-[#FFE4D8]'}">${lbl}</button>`
            ).join('')}
          </div>

          <div class="fd-row">
            ${related.map(item => {
              const sItem = evaluateSuitability(item, state.profile);
              return `<button type="button" onclick="openFoodModal('${escapeHtml(item.id)}')" class="w-full text-left flex gap-3 p-1.5 rounded-2xl hover:bg-white  transition-colors group">
                <div class="relative w-32 sm:w-36 aspect-[16/10] rounded-xl overflow-hidden shrink-0 bg-stone-200 ">
                  ${renderFoodMedia(item, 'w-full h-full', 'w-5 h-5')}
                  <span class="absolute bottom-1 right-1 px-1.5 py-0.5 rounded-md bg-black/70 text-white text-[9px] font-bold tabular-nums">${Math.round(item.kcal)} kcal</span>
                </div>
                <div class="min-w-0 flex-1 py-0.5 flex flex-col justify-between">
                  <div>
                    <div class="text-xs font-bold text-[#141413]  line-clamp-2 leading-snug group-hover:text-[#8AC95A] transition-colors">${escapeHtml(item.name)}</div>
                    <div class="text-[10px] text-stone-400 truncate mt-0.5">${escapeHtml(item.group)}</div>
                  </div>
                  <div class="flex items-center gap-1.5 mt-1">
                    <span class="text-[9px] font-bold px-1.5 py-0.5 rounded-full ${sItem.badge}">${sItem.label}</span>
                    <span class="text-[10px] font-semibold text-stone-500 tabular-nums">P ${item.prot}g</span>
                  </div>
                </div>
              </button>`;
            }).join('')}
          </div>
        </div>
      </aside>
    </div>`;

  const modal = document.getElementById('foodModal');
  const _fmb = document.getElementById('foodModalBody');
  const _cap = document.getElementById('capsuleNavInner');
  const _it = document.getElementById('islandFoodTitle');
  if (_it) _it.textContent = f.name;
  if (_cap) _cap.classList.add('island-compact');
  if (typeof toggleSettingsMenu === 'function') toggleSettingsMenu(false);
  modal.classList.remove('hidden');
  if (_fmb && !keepScroll) {
    _fmb.classList.remove('app-launch-out', 'app-launch-in');
    void _fmb.offsetWidth;
    _fmb.classList.add('app-launch-in');
  }
  if (!keepScroll) modal.scrollTop = 0;

  if (foodModalChart) { try { foodModalChart.destroy(); } catch (e) {} foodModalChart = null; }
  const chartCtx = document.getElementById('foodMacroChart');
  if (chartCtx && typeof Chart !== 'undefined') {
    foodModalChart = new Chart(chartCtx, {
      type: 'doughnut',
      data: {
        labels: ['Carbs (kcal)', 'Protein (kcal)', 'Fat (kcal)'],
        datasets: [{
          data: [Math.max(0.1, cCal), Math.max(0.1, pCal), Math.max(0.1, fatCal)],
          backgroundColor: ['#8AC95A', '#5BC0F8', '#C05AF7'],
          borderWidth: 0,
          hoverOffset: 5
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '72%',
        animation: { duration: 650, easing: 'easeOutQuart' },
        plugins: { legend: { display: false }, tooltip: { enabled: true } }
      }
    });
  }
  lucide.createIcons();
}

function syncIntakePreview(rawVal, kcal100, prot100, carb100, fat100) {
  const g = Math.max(10, Math.min(1000, parseInt(rawVal, 10) || 100));
  const m = g / 100;
  const gIn = document.getElementById('mGrams'); if (gIn) gIn.value = g;
  const sl = document.getElementById('mGramsSlider'); if (sl) sl.value = Math.min(500, g);
  const bump = (id, txt) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = txt;
    el.classList.remove('pop-bump');
    void el.offsetWidth;
    el.classList.add('pop-bump');
  };
  bump('intakeGramDisplay', g + 'g');
  bump('intakeKcalLive', Math.round(kcal100 * m) + ' kcal');
  bump('liveProtVal', (prot100 * m).toFixed(1) + 'g');
  bump('liveCarbVal', (carb100 * m).toFixed(1) + 'g');
  bump('liveFatVal', (fat100 * m).toFixed(1) + 'g');
}

function stepIntakeAmount(delta, kcal100, prot100, carb100, fat100) {
  const gIn = document.getElementById('mGrams');
  const next = Math.max(10, Math.min(1000, (parseInt(gIn?.value, 10) || 100) + delta));
  syncIntakePreview(next, kcal100, prot100, carb100, fat100);
}

function selectModalMeal(ml) {
  const h = document.getElementById('mMeal'); if (h) h.value = ml;
  document.querySelectorAll('#mMealPills button').forEach(b => {
    const act = b.getAttribute('data-meal') === ml;
    b.className = act
      ? 'px-3 py-1.5 rounded-full text-[11px] font-bold transition-all bg-[#141413] text-white'
      : 'px-3 py-1.5 rounded-full text-[11px] font-bold transition-all bg-white  border border-stone-200  text-stone-600 ';
  });
}
let _foodCloseTimer = null;
function closeFoodModal() {
  if (foodModalChart) { try { foodModalChart.destroy(); } catch (e) {} foodModalChart = null; }
  const _fm = document.getElementById('foodModal');
  const _fmb = document.getElementById('foodModalBody');
  const _cap = document.getElementById('capsuleNavInner');
  if (_cap) _cap.classList.remove('island-compact');
  if (!_fm || _fm.classList.contains('hidden')) return;
  if (_fmb) {
    _fmb.classList.remove('app-launch-in');
    _fmb.classList.add('app-launch-out');
  }
  if (_foodCloseTimer) clearTimeout(_foodCloseTimer);
  _foodCloseTimer = setTimeout(() => {
    _fm.classList.add('hidden');
    if (_fmb) _fmb.classList.remove('app-launch-out');
  }, 250);
}

let activeMealPick = 'Dinner';
function openAddMealModal(meal) {
  activeMealPick = meal;
  document.getElementById('addMealModalBody').innerHTML = `
    <div class="p-4 border-b border-slate-200  flex items-center justify-between"><div class="font-display font-bold">Add Food to ${meal}</div><button onclick="closeAddMealModal()" class="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center"><i data-lucide="x" class="w-4 h-4"></i></button></div>
    <div class="p-4 pb-2"><input oninput="renderQuickPick(this.value)" placeholder="Search foods (rice, egg, chicken, dal)..." class="w-full px-4 py-2.5 rounded-xl border border-slate-200  bg-slate-50  text-xs outline-none"></div>
    <div id="qpList" class="p-4 pt-2 overflow-y-auto space-y-2 flex-1"></div>`;
  document.getElementById('addMealModal').classList.remove('hidden');
  renderQuickPick(''); lucide.createIcons();
}
function renderQuickPick(q) {
  const ql = (q||'').toLowerCase().trim();
  const list = FOODS.filter(f => !ql || f.name.toLowerCase().includes(ql) || f.local.toLowerCase().includes(ql))
    .sort((a,b) => (FOOD_IMAGES[b.id]?1:0) - (FOOD_IMAGES[a.id]?1:0)).slice(0, 20);
  autoPhotos(list, q || '');
  document.getElementById('qpList').innerHTML = list.map(f => `<div class="flex items-center gap-3 p-2 rounded-2xl bg-slate-50 ">
    <div class="w-11 h-11 rounded-xl overflow-hidden shrink-0">${renderFoodMedia(f,'w-full h-full','w-4 h-4')}</div>
    <div class="min-w-0 flex-1"><div class="text-xs font-bold truncate">${escapeHtml(f.name)}</div><div class="text-[10px] text-slate-400">${Math.round(f.kcal)} kcal · P:${f.prot}g C:${f.carb}g F:${f.fat}g</div></div>
    <button onclick="Service.addLog('${f.id}','${activeMealPick}',${f.servG});closeAddMealModal();" class="px-3 py-1.5 rounded-lg coral-hero text-white text-[11px] font-bold shrink-0">+ ${f.servG}g</button>
  </div>`).join('');
  lucide.createIcons();
}
function autoPhotos(list, q) {
  const miss = list.filter(f => !FOOD_IMAGES[f.id] && !pixabayFailed.has(f.id) && !pixabayInFlight.has(f.id)).slice(0, 8);
  if (!miss.length) return;
  Promise.all(miss.map(fetchPixabayForFood)).then(r => {
    const box = document.querySelector('#addMealModalBody input');
    if (r.some(Boolean) && box && box.value === q && !document.getElementById('addMealModal').classList.contains('hidden')) renderQuickPick(q);
  });
}
function closeAddMealModal() { document.getElementById('addMealModal').classList.add('hidden'); }

function openLifestyleModal(key) {
  const l = Service.dayLife(state.selectedDate);
  const defs = {
    water: { t: 'Update Water (mL)', v: l.waterMl, s: '50' },
    steps: { t: 'Update Daily Steps', v: l.steps, s: '100' },
    sleep: { t: 'Update Sleep (hours)', v: l.sleepH, s: '0.1' },
    weight: { t: `Update Weight (${state.profile.units.weight})`, v: state.profile.units.weight==='lb'?(l.weightKg*2.20462).toFixed(1):l.weightKg, s: '0.1' },
  }[key];
  document.getElementById('lifestyleModalBody').innerHTML = `
    <h3 class="font-display font-bold text-base mb-3">${defs.t}</h3>
    <input id="lfVal" type="number" step="${defs.s}" value="${defs.v}" class="w-full px-4 py-2.5 rounded-xl border border-slate-200  bg-slate-50  text-sm font-bold mb-4">
    <div class="flex justify-end gap-2"><button onclick="closeLifestyleModal()" class="px-4 py-2 rounded-xl text-xs font-semibold text-slate-500">Cancel</button><button onclick="saveLife('${key}')" class="px-4 py-2 rounded-xl coral-hero text-white text-xs font-bold">Save</button></div>`;
  document.getElementById('lifestyleModal').classList.remove('hidden');
}
function saveLife(k) {
  const v = parseFloat(document.getElementById('lfVal').value); if (isNaN(v) || v < 0) return;
  const d = state.selectedDate; if (!state.lifestyle[d]) state.lifestyle[d] = { ...Service.dayLife(d) };
  if (k==='water') state.lifestyle[d].waterMl = v;
  if (k==='steps') state.lifestyle[d].steps = Math.round(v);
  if (k==='sleep') state.lifestyle[d].sleepH = Math.min(24, v);
  if (k==='weight') { const kg = Units.toKg(v, state.profile.units.weight); state.lifestyle[d].weightKg = kg; state.profile.weightKg = kg; }
  saveState(); closeLifestyleModal(); toast('Updated lifestyle metric'); renderApp();
}
function closeLifestyleModal() { document.getElementById('lifestyleModal').classList.add('hidden'); }

loadState();
state.ui3d = true; document.documentElement.classList.add('ui-3d');
document.documentElement.classList.remove('dark');
const _openFood = openFoodModal;
openFoodModal = (...args) => { _openFood(...args); islandTools(); fdTabs(); };
renderApp();
