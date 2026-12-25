const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: 'layout-dashboard' },
  { id: 'explore', label: 'Food Explorer', icon: 'search' },
  { id: 'exercises', label: 'Exercises', icon: 'dumbbell' },
  { id: 'nutrition', label: 'My Nutrition', icon: 'utensils' },
  { id: 'reports', label: 'Medical', icon: 'file-heart' },
  { id: 'assistant', label: 'AI Chat', icon: 'sparkles' },
  { id: 'insights', label: 'Analytics', icon: 'trending-up' },
  { id: 'profile', label: 'Profile', icon: 'user-cog' },
];

function toggleSidebar(force) {
  state.sidebarOpen = typeof force === 'boolean' ? force : !state.sidebarOpen;
  renderApp();
}

let settingsMenuOpen = false;
function toggleSettingsMenu(force) {
  settingsMenuOpen = typeof force === 'boolean' ? force : !settingsMenuOpen;
  const el = document.getElementById('settingsDropdown');
  if (el) el.classList.toggle('hidden', !settingsMenuOpen);
}
document.addEventListener('click', (e) => {
  if (!settingsMenuOpen) return;
  const wrap = document.getElementById('settingsMenuWrap');
  if (wrap && !wrap.contains(e.target)) toggleSettingsMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (settingsMenuOpen) toggleSettingsMenu(false);
    const fm = document.getElementById('foodModal');
    if (fm && !fm.classList.contains('hidden')) closeFoodModal();
  }
});

function renderMainShell() {
  const navShort = { overview:'Home', explore:'Foods', exercises:'Exercise', nutrition:'Nutrition', reports:'Medical', assistant:'AI Chat', insights:'Analytics', profile:'Profile' };
  const mainLinks = NAV_ITEMS.filter(n => n.id !== 'profile');
  return `
  <div class="min-h-screen w-full flex flex-col">

    <div id="topCapsuleNav" class="fixed top-0 left-0 right-0 z-[95] px-3 sm:px-6 pt-3 pb-2 pointer-events-none flex justify-center">
      <nav id="capsuleNavInner" aria-label="Main Navigation" class="pointer-events-auto w-full rounded-full bg-white/95  backdrop-blur-md border border-[#EDE2C8]  shadow-[0_10px_30px_-10px_rgba(14,49,36,0.16)] px-2.5 sm:px-3.5 py-1.5 flex items-center justify-between gap-2 min-w-0 relative">

        <div class="nav-full-part flex items-center justify-between gap-2 w-full min-w-0">

          <button onclick="goView('overview')" class="flex items-center gap-2 pl-1 pr-2 py-0.5 rounded-full hover:bg-[#F6ECCF]  transition-colors shrink-0">
            <span class="w-8 h-8 rounded-full bg-[#0E3124] text-[#FFE39A] flex items-center justify-center shrink-0">
              <i data-lucide="sprout" class="w-4 h-4"></i>
            </span>
            <span class="font-display font-extrabold text-[15px] sm:text-[17px] text-[#0E3124] hidden sm:inline whitespace-nowrap">Pushtibondhu AI</span>
          </button>

          <div class="flex-1 min-w-0 flex items-center justify-start sm:justify-center gap-1 overflow-x-auto no-scrollbar px-1">
            ${mainLinks.map(n => {
              const active = state.activeView === n.id;
              return `<button onclick="goView('${n.id}')" class="px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-all ${active ? 'bg-[#0E3124] text-[#FFE39A] shadow-sm  ' : 'text-[#5A666E]  hover:bg-[#F5EDD9]  hover:text-[#0E3124] '}">
                <i data-lucide="${n.icon}" class="w-3.5 h-3.5 shrink-0"></i>
                <span>${navShort[n.id] || n.label}</span>
              </button>`;
            }).join('')}
          </div>

          <div id="settingsMenuWrap" class="relative flex items-center gap-1.5 shrink-0">
            <button onclick="toggleSettingsMenu()" aria-label="Settings" title="Settings & Profile" class="flex items-center gap-2 pl-2 pr-1 py-0.5 rounded-full bg-[#F6ECCF]  hover:bg-[#F1E7CC]  transition-colors border border-[#EDE2C8] ">
              <i data-lucide="settings" class="w-4 h-4 text-[#0E3124] "></i>
              <span class=\"hidden lg:inline max-w-[160px] truncate text-xs font-extrabold text-[#0E3124]\">${escapeHtml(state.profile.name || 'Mr Orion')}</span>${avatarHtml(state.profile, 'w-7 h-7 text-[10px]')}
            </button>

            <div id="settingsDropdown" class="${settingsMenuOpen ? '' : 'hidden'} absolute right-0 top-[calc(100%+10px)] w-64 rounded-3xl bg-white  border border-[#EDE2C8]  shadow-2xl p-2 z-[100] modal-in">
              <div class="px-3 py-2.5 border-b border-[#F2E9D3]  mb-1.5 flex items-center gap-2.5">
                ${avatarHtml(state.profile, 'w-9 h-9 text-xs shrink-0')}
                <div class="min-w-0">
                  <div class="text-xs font-extrabold text-[#0E3124]  truncate">${escapeHtml(state.profile.name || 'Mr Orion')}</div>
                  <div class="text-[10px] text-[#6E7A82] truncate">${escapeHtml(state.profile.email || 'orion.demo@pushtibondhu.ai')}</div>
                </div>
              </div>
              <button onclick="toggleSettingsMenu(false);goView('profile');" class="w-full px-3 py-2 rounded-2xl text-xs font-semibold text-[#0E3124]  hover:bg-[#F8F0DC]  flex items-center gap-2.5 transition-colors">
                <i data-lucide="user-cog" class="w-4 h-4 text-[#5A666E] "></i>
                <span>Profile Update</span>
              </button>
              <button onclick="toggleSettingsMenu(false);if(typeof closeFoodModal==='function')closeFoodModal();state.stage='onboarding';state.onboardingStep=1;saveState();renderApp();" class="w-full px-3 py-2 rounded-2xl text-xs font-semibold text-[#0E3124]  hover:bg-[#F8F0DC]  flex items-center gap-2.5 transition-colors">
                <i data-lucide="sliders-horizontal" class="w-4 h-4 text-[#5A666E] "></i>
                <span>Profile Setup Wizard</span>
              </button>

              <div class="my-1.5 border-t border-[#F2E9D3] "></div>
              <button onclick="toggleSettingsMenu(false);if(typeof closeFoodModal==='function')closeFoodModal();state.stage='login';saveState();renderApp();" class="w-full px-3 py-2 rounded-2xl text-xs font-bold text-[#A83824]  hover:bg-[#FDEEEC]  flex items-center gap-2.5 transition-colors">
                <i data-lucide="log-out" class="w-4 h-4"></i>
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>

        <div class="nav-compact-part text-white">
          <button onclick="closeFoodModal()" class="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0 transition-colors" title="Back">
            <i data-lucide="arrow-left" class="w-4 h-4 text-[#FFE39A]"></i>
          </button>
          <div class="min-w-0 flex items-center gap-2 flex-1 justify-center">
            <span class="w-2 h-2 rounded-full bg-[#FFE39A] animate-pulse shrink-0"></span>
            <span id="islandFoodTitle" class="font-display font-bold text-xs text-white truncate">Food Details</span>
          </div>
          <button onclick="closeFoodModal()" class="w-8 h-8 rounded-full bg-white/15 hover:bg-[#EF4444]/80 flex items-center justify-center shrink-0 transition-colors" title="Close">
            <i data-lucide="x" class="w-4 h-4 text-white"></i>
          </button>
        </div>

      </nav>
    </div>

    <main class="flex-1 w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 min-w-0 view-in">
      ${renderActiveView()}
    </main>
  </div>

  <button id="floatingAiOrb" onclick="toggleFloatingAi()" aria-label="Open AI Health Assistant" class="fixed bottom-5 right-5 z-[60] ai-orb-btn rounded-full h-13 px-5 py-3 flex items-center gap-2 font-display font-bold text-xs hover:scale-105 active:scale-95 transition-transform">
    <span class="ai-orb">${LP_MASCOT}</span>
    <span class="hidden sm:inline tracking-wide">Ask AI</span>
  </button>

  <div id="floatingAiOverlay" class="${aiDrawerOpen ? '' : 'hidden'} fixed inset-0 z-[110] bg-[#0E3124]/45 backdrop-blur-[2px] flex items-end sm:items-center justify-end sm:p-5" onclick="if(event.target===this) toggleFloatingAi(false)">
    <div id="floatingAiPanel" class="${aiThinking ? 'ai-glow-thinking' : ''} ${aiExpanded ? 'w-full h-[94vh] max-w-6xl mx-auto' : 'w-full sm:w-[min(94vw,900px)] h-[90vh] sm:h-[min(86vh,680px)]'} bg-white  border border-[#EFE5CE]  rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col modal-in">
      ${renderFloatingAiInner()}
    </div>
  </div>`;
}

function renderActiveView() {
  switch (state.activeView) {
    case 'overview': return renderOverview();
    case 'explore': return renderExplore();
    case 'exercises': return renderExercises();
    case 'nutrition': return renderNutrition();
    case 'reports': return renderReports();
    case 'insights': return renderInsights();
    case 'assistant': return renderAssistant();
    case 'goals': return renderGoals();
    case 'profile': return renderProfilePage();
    default: return renderOverview();
  }
}

function mountViewCharts() {
  if (state.activeView === 'explore') { updatePhotoStatsUI(); setTimeout(fetchVisibleExplorePhotos, 80); }
  if (state.activeView === 'exercises') { initExerciseChart(); if (!_exAutoFetchDone && !_exFetchingInFlight) setTimeout(() => fetchVisibleExercisePhotos(false), 180); }
  if (state.activeView === 'nutrition') initNutritionChart();
  if (state.activeView === 'reports') initReportChart();
  if (state.activeView === 'insights') initAnalyticsCharts();
}

function launchAiWithPrompt(q) {
  aiDrawerOpen = true;
  refreshFloatingAi();
  const ov = document.getElementById('floatingAiOverlay');
  if (ov) ov.classList.remove('hidden');
  setTimeout(() => sendChat(q), 80);
}

function toggleMedTaken(medId) {
  if (!state.medsTaken) state.medsTaken = {};
  const d = state.selectedDate;
  if (!state.medsTaken[d]) state.medsTaken[d] = {};
  state.medsTaken[d][medId] = !state.medsTaken[d][medId];
  saveState();
  renderApp();
}

function renderWatchSection() {
  const tiles = [['heart-pulse','Heart rate','74','bpm'],['footprints','Steps','6,482','of 8,000'],['moon','Sleep','7h 10m','last night'],['activity','Blood oxygen','98','% SpO2'],['flame','Active energy','312','kcal']];
  return `<section class="watch" aria-label="Smartwatch integration">
    <div class="watch-head"><div><h2>Smartwatch integration</h2><p>Sample values only. No watch is connected.</p></div><span class="watch-tag">Under development</span></div>
    <div class="watch-grid">${tiles.map(t => `<div class="watch-tile"><i data-lucide="${t[0]}"></i><span>${t[1]}</span><strong>${t[2]}</strong><small>${t[3]}</small></div>`).join('')}</div>
    <button onclick="toast('Watch pairing is still under development.')">Connect watch</button>
  </section>`;
}
function renderOverview() {
  const p = state.profile;
  const firstName = escapeHtml((p.name || 'there').replace(/^(mr|mrs|ms|dr)\.?\s+/i,'').split(' ')[0]);
  const t = Service.dayTotals(state.selectedDate);
  const tgt = p.targets;
  const l = Service.dayLife(state.selectedDate);
  const burned = typeof getTodayBurnedKcal === 'function' ? Math.round(getTodayBurnedKcal()) : 0;
  const remKcal = Math.max(0, Math.round(tgt.kcal - t.kcal));
  const logs = Service.dayLogs(state.selectedDate);

  const sumMeal = (mealName) => {
    const mLogs = logs.filter(x => (x.meal || '').toLowerCase() === mealName.toLowerCase());
    const kcal = Math.round(mLogs.reduce((acc, x) => {
      const f = FOOD_MAP.get(x.foodId);
      return acc + (f ? (f.kcal * (x.grams || 100) / 100) : 0);
    }, 0));
    const names = mLogs.map(x => (FOOD_MAP.get(x.foodId)?.name || '')).filter(Boolean);
    return { kcal, desc: names.length ? names.slice(0, 2).join(', ') : `Tap to add ${mealName.toLowerCase()}` };
  };
  const bFast = sumMeal('Breakfast');
  const lunch = sumMeal('Lunch');

  const carbPct = Math.min(100, Math.round(t.carb / Math.max(tgt.carb, 1) * 100));
  const protPct = Math.min(100, Math.round(t.prot / Math.max(tgt.prot, 1) * 100));
  const fatPct  = Math.min(100, Math.round(t.fat  / Math.max(tgt.fat, 1) * 100));
  const budgetPct = Math.min(100, Math.round((t.kcal / Math.max(tgt.kcal, 1)) * 100));
  const actPct = Math.min(100, Math.max(12, Math.round(((burned || 180) / 600) * 100)));

  const cupsGoal = 10;
  const cupsDone = Math.min(cupsGoal, Math.round((l.waterMl || 0) / 250));
  const waterPct = Math.min(100, Math.round((cupsDone / cupsGoal) * 100));

  const ringR = 76;
  const ringCirc = 2 * Math.PI * ringR;
  const ringOffset = (ringCirc * (1 - Math.max(0.15, Math.min(0.95, (burned || 380) / 1000)))).toFixed(1);
  const waterR = 22;
  const waterCirc = 2 * Math.PI * waterR;
  const waterOff = (waterCirc * (1 - Math.max(0.05, waterPct / 100))).toFixed(1);

  const now = new Date();
  const monthName = now.toLocaleString('en-US', { month: 'long' });
  const dayNames = ['Su','Mo','Tu','We','Th','Fr','Sa'];
  const startDay = new Date(now);
  startDay.setDate(now.getDate() - 4);
  const calDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(startDay);
    d.setDate(startDay.getDate() + i);
    return { label: dayNames[d.getDay()], num: d.getDate(), isToday: d.toDateString() === now.toDateString() };
  });

  const curatedIds = ['M00347','M00400','M00578','M00493','M00221','M00255','M00450','M00509'];
  let pickFoods = curatedIds.map(id => FOOD_MAP.get(id)).filter(Boolean);
  if (pickFoods.length < 8) {
    const used = new Set(pickFoods.map(f => f.id));
    const extras = FOODS.filter(f => !used.has(f.id) && evaluateSuitability(f, p).status === 'suitable')
      .sort((a, b) => (FOOD_IMAGES[b.id] ? 1 : 0) - (FOOD_IMAGES[a.id] ? 1 : 0))
      .slice(0, 8 - pickFoods.length);
    pickFoods = [...pickFoods, ...extras];
  }

  return `
  <div class="space-y-6 pb-8">

    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
      <div>
        <h1 class="font-display text-3xl sm:text-[34px] font-extrabold tracking-tight text-[#0E3124]  flex items-center gap-2">
          Hello ${firstName}, <i data-lucide="sprout" class="w-7 h-7 text-[#77C647]"></i>
        </h1>
        <p class="text-sm text-[#6E7A82]  mt-1">Let's start living healthy from now on</p>
      </div>
      <div class="flex items-center gap-2.5">
        <button onclick="goView('explore')" class="px-4 py-2.5 rounded-full bg-white  border border-[#EFE5CE]  text-xs font-semibold text-[#0E3124]  shadow-sm hover:shadow transition-all flex items-center gap-2">
          <i data-lucide="search" class="w-3.5 h-3.5 text-[#6E7A82]"></i>
          <span>Explore ${FOODS.length} Foods</span>
        </button>
        <button onclick="openAddMealModal('Dinner')" title="Quick Log Meal" class="h-11 px-4 gap-2 text-xs font-bold rounded-2xl bg-[#0E3124] hover:bg-[#164A36] text-white flex items-center justify-center shadow-md transition-all">
          <i data-lucide="plus" class="w-4 h-4"></i><span>Log meal</span>
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">

      <div class="lg:col-span-8 space-y-5">

        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">

          <div class="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#FFE39A] via-[#CFEFAD] to-[#C2EA9D] p-6 min-h-[250px] flex flex-col justify-between shadow-sm group card-hover">
            <svg class="absolute inset-0 w-full h-full pointer-events-none opacity-45" viewBox="0 0 400 260" fill="none">
              <path d="M-20 40 C60 120, 140 -10, 210 90 C280 190, 350 110, 420 180" stroke="#FFFFFF" stroke-width="2" fill="none"/>
              <path d="M20 260 C90 160, 170 230, 240 150 C310 70, 370 110, 420 40" stroke="#FFFFFF" stroke-width="1.5" fill="none"/>
            </svg>
            <div class="relative z-10 flex items-start justify-between gap-4">
              <div class="w-24 h-24 rounded-full bg-white/85 backdrop-blur-sm shadow-lg flex items-center justify-center border-4 border-white shrink-0">
                <div class="w-16 h-16 rounded-full bg-gradient-to-br from-[#8CE05E] to-[#4DAE34] flex items-center justify-center text-white">
                  <i data-lucide="salad" class="w-8 h-8"></i>
                </div>
              </div>
              <div class="flex flex-col items-end gap-1.5">
                <span class="px-3 py-1 rounded-full bg-white/80 text-[10px] font-bold text-[#0E3124] shadow-sm">Daily Goal ＋ Add</span>
                <span class="px-2.5 py-0.5 rounded-full bg-[#EE9400] text-[10px] font-extrabold text-[#0E3124]">+5 Foods</span>
              </div>
            </div>

            <div class="relative z-10 flex items-end justify-between gap-3 mt-5">
              <div>
                <h2 class="font-display text-2xl font-extrabold text-[#0E3124] leading-tight">The 5 a day<br>challenge <span class="text-lg">🔥</span></h2>
                <div class="flex items-center -space-x-2 mt-3">
                  <span class="w-7 h-7 rounded-full bg-[#8ED8CF] border-2 border-white flex items-center justify-center text-[10px] font-bold text-[#0E3124]">M</span>
                  <span class="w-7 h-7 rounded-full bg-[#EE9400] border-2 border-white flex items-center justify-center text-[10px] font-bold text-[#0E3124]">O</span>
                  <span class="w-7 h-7 rounded-full bg-[#FFAB8E] border-2 border-white flex items-center justify-center text-[10px] font-bold text-[#0E3124]">A</span>
                  <span class="w-8 h-7 rounded-full bg-white border-2 border-white flex items-center justify-center text-[10px] font-extrabold text-[#0E3124]">+5K</span>
                </div>
              </div>
              <button onclick="goView('explore')" title="Open Food Explorer" class="w-12 h-12 rounded-full bg-white text-[#0E3124] border-2 border-[#A7E668] shadow-md flex items-center justify-center hover:scale-105 transition-transform shrink-0">
                <i data-lucide="arrow-right" class="w-5 h-5"></i>
              </button>
            </div>
          </div>

          <div class="relative overflow-hidden rounded-[28px] bg-[#0E3124] text-white p-6 min-h-[250px] flex flex-col justify-between shadow-lg card-hover">
            <div class="flex items-start justify-between">
              <div>
                <h2 class="font-display text-xl font-bold text-white">Daily activity</h2>
                <div class="text-sm text-[#A9B4BC] font-medium mt-1 tabular-nums">${burned || 625} Kcal</div>
              </div>
              <div class="bg-white text-[#0E3124] rounded-2xl px-3.5 py-2 text-center shadow-lg">
                <i data-lucide="activity" class="w-4 h-4 mx-auto text-[#0E3124]"></i>
                <div class="text-xs font-extrabold mt-0.5 tabular-nums">${actPct}%</div>
              </div>
            </div>

            <div class="relative mt-4">
              <svg viewBox="0 0 360 110" class="w-full h-24 overflow-visible" fill="none">
                <path d="M0 78 C30 58, 52 92, 86 64 C120 36, 152 46, 186 68 C220 90, 248 48, 286 58 C318 66, 338 52, 360 44" stroke="#FFE39A" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M0 64 C32 82, 64 56, 98 72 C132 88, 166 24, 206 52 C246 80, 272 60, 306 70 C330 76, 346 66, 360 60" stroke="#EE9400" stroke-width="2" stroke-linecap="round" opacity="0.9"/>
                <line x1="255" y1="22" x2="255" y2="108" stroke="rgba(255,255,255,0.32)" stroke-width="1.2" stroke-dasharray="3 3"/>
                <circle cx="255" cy="56" r="6" fill="#FFFFFF" stroke="#B7E47D" stroke-width="3"/>
              </svg>
              <div class="flex items-center justify-between text-[11px] text-[#9AA6AF] mt-1">
                <span>08:00 am</span>
                <button onclick="goView('exercises')" class="text-[#FFE39A] font-semibold hover:underline">Log Exercise →</button>
                <span>07:00 pm</span>
              </div>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-12 gap-5">

          <div class="md:col-span-5 rounded-[28px] bg-white  border border-[#F2E9D3]  p-6 shadow-sm card-hover">
            <div class="flex items-center justify-between mb-5">
              <h2 class="font-display text-lg font-extrabold text-[#0E3124] ">Daily Recap</h2>
              <span class="text-[11px] font-semibold text-[#6E7A82]">${Math.round(t.kcal)} kcal</span>
            </div>
            <div class="space-y-4">

              <div class="flex items-center gap-3.5">
                <div class="w-12 h-12 rounded-2xl bg-[#8ED8CF] text-[#0E3124] flex items-center justify-center font-display font-extrabold text-xs shrink-0 tabular-nums">${Math.round(t.carb)} g</div>
                <div class="flex-1 min-w-0">
                  <div class="flex items-center justify-between text-xs mb-1.5">
                    <span class="font-medium text-[#6E7A82] ">Carbohydrate</span>
                    <span class="font-bold text-[#0E3124]  tabular-nums">${carbPct}%</span>
                  </div>
                  <div class="h-1.5 rounded-full bg-[#EFF3F1]  overflow-hidden">
                    <div class="h-full rounded-full bg-[#0E3124]  anim-bar" style="width:${carbPct}%"></div>
                  </div>
                </div>
              </div>

              <div class="flex items-center gap-3.5">
                <div class="w-12 h-12 rounded-2xl bg-[#EE9400] text-[#0E3124] flex items-center justify-center font-display font-extrabold text-xs shrink-0 tabular-nums">${Math.round(t.prot)} g</div>
                <div class="flex-1 min-w-0">
                  <div class="flex items-center justify-between text-xs mb-1.5">
                    <span class="font-medium text-[#6E7A82] ">Protein</span>
                    <span class="font-bold text-[#0E3124]  tabular-nums">${protPct}%</span>
                  </div>
                  <div class="h-1.5 rounded-full bg-[#EFF3F1]  overflow-hidden">
                    <div class="h-full rounded-full bg-[#0E3124]  anim-bar" style="width:${protPct}%"></div>
                  </div>
                </div>
              </div>

              <div class="flex items-center gap-3.5">
                <div class="w-12 h-12 rounded-2xl bg-[#FFE39A] text-[#0E3124] flex items-center justify-center font-display font-extrabold text-xs shrink-0 tabular-nums">${Math.round(t.fat)} g</div>
                <div class="flex-1 min-w-0">
                  <div class="flex items-center justify-between text-xs mb-1.5">
                    <span class="font-medium text-[#6E7A82] ">Fats</span>
                    <span class="font-bold text-[#0E3124]  tabular-nums">${fatPct}%</span>
                  </div>
                  <div class="h-1.5 rounded-full bg-[#EFF3F1]  overflow-hidden">
                    <div class="h-full rounded-full bg-[#0E3124]  anim-bar" style="width:${fatPct}%"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="md:col-span-7 rounded-[28px] bg-white  border border-[#F2E9D3]  p-6 shadow-sm card-hover flex flex-col justify-between">
            <div>
              <h2 class="font-display text-lg font-extrabold text-[#0E3124]  mb-4">Daily Calories</h2>
              <div class="space-y-3">
                <button onclick="openAddMealModal('Breakfast')" class="w-full text-left rounded-2xl bg-[#DCF0FA] hover:bg-[#CDE8F6] px-4 py-3.5 flex items-center justify-between gap-3 transition-colors group">
                  <div class="min-w-0">
                    <div class="flex items-center justify-between gap-3">
                      <span class="font-display font-bold text-sm text-[#0E3124]">Breakfast</span>
                      <span class="text-xs font-extrabold text-[#0E3124] tabular-nums">${bFast.kcal || 240} Kcal</span>
                    </div>
                    <p class="text-xs text-[#4C6470] mt-0.5 truncate">${escapeHtml(bFast.desc)}</p>
                  </div>
                  <i data-lucide="arrow-right" class="w-4 h-4 text-[#0E3124] shrink-0 group-hover:translate-x-0.5 transition-transform"></i>
                </button>

                <button onclick="openAddMealModal('Lunch')" class="w-full text-left rounded-2xl bg-[#FFF0C2] hover:bg-[#DCF3BE] px-4 py-3.5 flex items-center justify-between gap-3 transition-colors group">
                  <div class="min-w-0">
                    <div class="flex items-center justify-between gap-3">
                      <span class="font-display font-bold text-sm text-[#0E3124]">Lunch</span>
                      <span class="text-xs font-extrabold text-[#0E3124] tabular-nums">${lunch.kcal || 240} Kcal</span>
                    </div>
                    <p class="text-xs text-[#4D633B] mt-0.5 truncate">${escapeHtml(lunch.desc)}</p>
                  </div>
                  <i data-lucide="arrow-right" class="w-4 h-4 text-[#0E3124] shrink-0 group-hover:translate-x-0.5 transition-transform"></i>
                </button>
              </div>
            </div>

            <div class="flex items-center justify-between gap-3 pt-4 mt-4">
              <div class="flex items-center gap-3 flex-1 min-w-0">
                <span class="text-xs font-semibold text-[#6E7A82] shrink-0">Remaining</span>
                <div class="flex-1 h-1.5 rounded-full bg-[#EFF3F1] overflow-hidden flex">
                  <div class="h-full bg-[#EE9400]" style="width:${Math.min(45, Math.round(protPct * 0.45))}%"></div>
                  <div class="h-full bg-[#8ED8CF]" style="width:${Math.min(45, Math.round(carbPct * 0.45))}%"></div>
                </div>
                <span class="text-xs font-extrabold text-[#0E3124]  shrink-0 tabular-nums">${remKcal} Kcal</span>
              </div>
              <button onclick="openAddMealModal('Dinner')" title="Log Meal" class="w-10 h-10 rounded-xl bg-[#0E3124] hover:bg-[#184F3A] text-white flex items-center justify-center shadow-md shrink-0 transition-transform hover:scale-105">
                <i data-lucide="plus" class="w-4 h-4"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="lg:col-span-4 space-y-5">

        ${pbIntake()}

        <div class="rounded-[28px] bg-white  border border-[#F2E9D3]  p-5 shadow-sm">
          <div class="flex items-center justify-between mb-4">
            <span class="font-display font-bold text-sm text-[#0E3124] ">${monthName}</span>
            <div class="flex items-center gap-1 text-[#0E3124] ">
              <button onclick="goView('nutrition')" class="w-7 h-7 rounded-full hover:bg-[#F8F0DC] flex items-center justify-center"><i data-lucide="chevron-left" class="w-4 h-4"></i></button>
              <button onclick="goView('nutrition')" class="w-7 h-7 rounded-full hover:bg-[#F8F0DC] flex items-center justify-center"><i data-lucide="chevron-right" class="w-4 h-4"></i></button>
            </div>
          </div>
          <div class="grid grid-cols-7 gap-1 text-center">
            ${calDays.map(d => `
              <div class="flex flex-col items-center gap-1.5">
                <span class="text-[11px] font-medium text-[#8B979F]">${d.label}</span>
                <div class="w-9 h-11 rounded-2xl flex flex-col items-center justify-center gap-0.5 text-xs font-bold tabular-nums transition-all ${d.isToday ? 'bg-[#0E3124] text-white shadow-md' : 'text-[#0E3124]  hover:bg-[#F8F0DC] '}">
                  <span>${d.num}</span>
                  ${d.isToday ? `<span class="flex gap-0.5"><span class="w-1 h-1 rounded-full bg-[#FFE39A]"></span><span class="w-1 h-1 rounded-full bg-[#EE9400]"></span><span class="w-1 h-1 rounded-full bg-[#8ED8CF]"></span></span>` : ''}
                </div>
              </div>`).join('')}
          </div>
        </div>

        <div class="rounded-[28px] bg-white  border border-[#F2E9D3]  p-6 shadow-sm card-hover">
          <h2 class="font-display text-lg font-extrabold text-center text-[#0E3124]  mb-2">Calories Budget</h2>
          <div class="relative w-48 h-48 mx-auto flex items-center justify-center">
            <svg viewBox="0 0 180 180" class="w-full h-full -rotate-90">
              <defs>
                <linearGradient id="dietBudgetGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#FFE39A"/>
                  <stop offset="50%" stop-color="#B9E89C"/>
                  <stop offset="100%" stop-color="#8FD3C8"/>
                </linearGradient>
              </defs>
              <circle cx="90" cy="90" r="${ringR}" fill="none" stroke="#F0F5F2" stroke-width="18"/>
              <circle cx="90" cy="90" r="${ringR}" fill="none" stroke="url(#dietBudgetGrad)" stroke-width="18" stroke-linecap="round"
                stroke-dasharray="${ringCirc.toFixed(1)}" stroke-dashoffset="${ringOffset}" class="ring-stroke"/>
            </svg>
            <div class="absolute inset-0 flex flex-col items-center justify-center">
              <div class="w-28 h-28 rounded-full bg-[#F5F9F4]  border border-[#E5EFE4]  flex flex-col items-center justify-center shadow-inner">
                <div class="text-xs font-extrabold text-[#0E3124]  tabular-nums">🔥 ${burned || 750} Kcal</div>
                <div class="text-[11px] font-medium text-[#6E7A82] mt-0.5">${budgetPct}% used</div>
              </div>
            </div>

            <div class="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white shadow-md flex items-center justify-center border border-[#E5EFE4]">
              <span class="w-2.5 h-2.5 rounded-full bg-[#0E3124]"></span>
            </div>
          </div>
          <div class="flex items-center justify-between pt-2">
            <button onclick="goView('insights')" class="text-xs font-semibold text-[#0E3124]  hover:underline flex items-center gap-1">
              <span>My Analytics</span>
              <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
            </button>
            <span class="text-[11px] text-[#6E7A82] tabular-nums">Goal: ${tgt.kcal} kcal</span>
          </div>
        </div>

        <div class="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#2B3B45] via-[#3A515E] to-[#566F7A] text-white p-5 shadow-md card-hover">
          <div class="flex items-center justify-between gap-3 relative z-10">
            <div>
              <h3 class="font-display font-extrabold text-base leading-snug">Drink 10<br>Cups Water</h3>
              <p class="text-[11px] text-[#D4E2EA] mt-1">06:00am–06:00pm · ${cupsDone}/${cupsGoal} cups</p>
              <button onclick="const d=state.selectedDate;if(!state.lifestyle[d])state.lifestyle[d]={...Service.dayLife(d)};state.lifestyle[d].waterMl=Math.min(4000,(state.lifestyle[d].waterMl||0)+250);saveState();renderApp();" class="mt-2.5 px-3 py-1 rounded-full bg-[#FFE39A] hover:bg-[#FFD66B] text-[#0E3124] text-[10px] font-extrabold transition-colors">+1 Cup</button>
            </div>
            <div class="relative w-16 h-16 shrink-0 flex items-center justify-center">
              <svg viewBox="0 0 56 56" class="w-full h-full -rotate-90">
                <circle cx="28" cy="28" r="${waterR}" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.28)" stroke-width="5"/>
                <circle cx="28" cy="28" r="${waterR}" fill="none" stroke="#FFE39A" stroke-width="5" stroke-linecap="round"
                  stroke-dasharray="${waterCirc.toFixed(1)}" stroke-dashoffset="${waterOff}" class="ring-stroke"/>
              </svg>
              <span class="absolute text-xs font-extrabold text-white tabular-nums">${waterPct}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">

      <div class="lg:col-span-7 rounded-[28px] bg-white  border border-[#F2E9D3]  p-6 shadow-sm flex flex-col justify-between card-hover">
        <div>
          <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div class="flex items-center gap-3">
              <div class="w-11 h-11 rounded-2xl bg-[#DCF0FA] text-[#1D5F7F] flex items-center justify-center shrink-0">
                <i data-lucide="pill" class="w-5 h-5"></i>
              </div>
              <div>
                <h2 class="font-display text-lg font-extrabold text-[#0E3124]  leading-tight">Prescribed Medications</h2>
                <p class="text-[11px] text-[#6E7A82]">Daily checklist &amp; nutrient timing notes</p>
              </div>
            </div>
            ${(() => {
              const meds = p.medications || [];
              const takenMap = (state.medsTaken && state.medsTaken[state.selectedDate]) || {};
              const takenCnt = meds.filter(m => takenMap[m.id]).length;
              const pct = meds.length ? Math.round((takenCnt / meds.length) * 100) : 0;
              return `<div class="flex items-center gap-2">
                <span class="px-3 py-1 rounded-full bg-[#FFF0C2] text-[#2B4610] text-xs font-extrabold tabular-nums">${takenCnt}/${meds.length} Taken · ${pct}%</span>
                <button onclick="state.stage='onboarding';state.onboardingStep=3;saveState();renderApp();" title="Edit Medications" class="w-8 h-8 rounded-full bg-[#F6ECCF]  hover:bg-[#DCF0FA] flex items-center justify-center text-[#0E3124]  transition-colors">
                  <i data-lucide="pencil" class="w-3.5 h-3.5"></i>
                </button>
              </div>`;
            })()}
          </div>

          <div class="space-y-3">
            ${(p.medications || []).length === 0 ? `
              <div class="p-4 rounded-2xl border border-dashed border-[#DCE8EE] text-center text-xs text-[#6E7A82]">No prescribed medications listed yet. Click the pencil icon to add yours.</div>
            ` : (p.medications || []).map(m => {
              const taken = !!((state.medsTaken && state.medsTaken[state.selectedDate]) || {})[m.id];
              return `<div class="p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${taken ? 'bg-[#FFF0C2]/60 border-[#B8E38B]  ' : 'bg-[#FEFAF0]  border-[#E5EEF2] '}">
                <div class="flex items-start gap-3 min-w-0">
                  <div class="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${taken ? 'bg-[#0E3124] text-[#FFE39A]' : 'bg-white  text-[#1D5F7F]  border border-[#DCE8EE] '}">
                    <i data-lucide="${taken ? 'check' : 'clock'}" class="w-4 h-4"></i>
                  </div>
                  <div class="min-w-0">
                    <div class="flex flex-wrap items-center gap-2">
                      <span class="font-display font-extrabold text-sm text-[#0E3124]  ${taken ? 'line-through opacity-75' : ''}">${escapeHtml(m.name)}</span>
                      <span class="px-2 py-0.5 rounded-full bg-white  border border-[#EDE2C8]  text-[10px] font-bold text-[#0E3124] ">${escapeHtml(m.dosage)}</span>
                      <span class="px-2 py-0.5 rounded-full bg-[#DCF0FA] text-[#1D5F7F] text-[10px] font-bold">${escapeHtml(m.freq || 'Daily')}</span>
                    </div>
                    <div class="text-[11px] text-[#5A666E]  mt-1">
                      <span class="font-semibold">${escapeHtml(m.time || 'As prescribed')}</span>${m.notes ? ` · ${escapeHtml(m.notes)}` : ''}
                    </div>
                  </div>
                </div>
                <button onclick="toggleMedTaken('${escapeHtml(m.id)}')" class="px-3.5 py-1.5 rounded-full text-[11px] font-bold shrink-0 transition-all ${taken ? 'bg-[#0E3124] text-[#FFE39A]' : 'bg-[#FFE39A] hover:bg-[#FFD66B] text-[#0E3124]'}">
                  ${taken ? 'Taken ✓' : 'Mark Taken'}
                </button>
              </div>`;
            }).join('')}
          </div>
        </div>
        <p class="text-[10px] text-[#6E7A82] mt-4 pt-3 border-t border-[#F2E9D3] ">Informational tracker only — always follow your prescribing clinician's dosage and timing instructions.</p>
      </div>

      <div class="lg:col-span-5 rounded-[28px] bg-[#0E3124] text-white p-6 shadow-lg flex flex-col justify-between card-hover">
        <div class="flex items-center justify-between mb-4">
          <div>
            <h2 class="font-display text-lg font-extrabold text-white">Wellness Pulse</h2>
            <p class="text-[11px] text-[#9AA6AF]">Live daily progress across 6 sectors</p>
          </div>
          <span class="w-9 h-9 rounded-xl bg-white/10 text-[#FFE39A] flex items-center justify-center">
            <i data-lucide="activity" class="w-4 h-4"></i>
          </span>
        </div>
        <div class="space-y-3">
          ${[
            { label: 'Steps', val: `${(l.steps||0).toLocaleString()}`, pct: Math.min(100, Math.round(((l.steps||0)/(tgt.steps||8000))*100)), color: '#FFE39A' },
            { label: 'Sleep', val: `${(l.sleepH||0).toFixed(1)} h`, pct: Math.min(100, Math.round(((l.sleepH||0)/(tgt.sleepH||8))*100)), color: '#8ED8CF' },
            { label: 'Hydration', val: `${(l.waterMl/1000).toFixed(1)} L`, pct: waterPct, color: '#5BC0F8' },
            { label: 'Protein', val: `${Math.round(t.prot)} g`, pct: protPct, color: '#EE9400' },
            { label: 'Carbs', val: `${Math.round(t.carb)} g`, pct: carbPct, color: '#A8DCF7' },
            { label: 'Active Burn', val: `${burned} kcal`, pct: Math.min(100, Math.round((burned/600)*100)), color: '#FFAD70' },
          ].map(m => `
            <div>
              <div class="flex items-center justify-between text-[11px] mb-1">
                <span class="text-[#C8D3DA] font-medium">${m.label}</span>
                <span class="font-bold text-white tabular-nums">${m.val} <span class="text-[#8E9CA5] font-normal">(${m.pct}%)</span></span>
              </div>
              <div class="h-2 rounded-full bg-white/10 overflow-hidden">
                <div class="h-full rounded-full anim-bar" style="width:${Math.max(4, m.pct)}%; background:${m.color};"></div>
              </div>
            </div>`).join('')}
        </div>
        <button onclick="goView('insights')" class="mt-4 w-full py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-[#FFE39A] text-xs font-bold transition-colors flex items-center justify-center gap-1.5">
          <span>Open Full Analytics</span><i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
        </button>
      </div>
    </div>

    <div class="rounded-[28px] bg-white  border border-[#F2E9D3]  p-6 shadow-sm">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
        <div>
          <h2 class="font-display text-lg font-extrabold text-[#0E3124] ">Recommended Foods for You</h2>
          <p class="text-xs text-[#6E7A82] mt-0.5">Personalized AI verdicts based on your profile, conditions &amp; remaining macros</p>
        </div>
        <button onclick="goView('explore')" class="px-4 py-2 rounded-full bg-[#0E3124] hover:bg-[#184F3A] text-white text-xs font-bold flex items-center gap-1.5 self-start sm:self-auto transition-colors">
          <span>View All Foods</span>
          <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
        </button>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        ${pickFoods.map(f => {
          const ai = generateAiSuggestion(f, p);
          return `<div onclick="openFoodModal('${escapeHtml(f.id)}')" class="bg-[#FEFAF0]  border border-[#EFE5CE]  hover:border-[#9AD865] rounded-3xl overflow-hidden cursor-pointer group flex flex-col transition-all hover:-translate-y-1 hover:shadow-md">
            <div class="relative">
              ${renderFoodMedia(f, 'aspect-[4/3]', 'w-7 h-7')}

            </div>
            <div class="p-3.5 flex-1 flex flex-col justify-between gap-2">
              <div>
                <div class="text-[10px] font-semibold uppercase tracking-wider text-[#8B979F]">${escapeHtml(f.group)}</div>
                <h3 class="font-display font-bold text-sm leading-snug text-[#0E3124]  line-clamp-1 mt-0.5">${escapeHtml(f.name)}</h3>
                ${aiSlot(ai.label + ': ' + ai.verdict, 'food')}
              </div>
              <div class="flex items-center justify-between pt-2 border-t border-[#EFE5CE]  text-[11px]">
                <span class="font-bold text-[#0E3124]  tabular-nums">${Math.round(f.kcal)} kcal · ${f.prot}g P</span>
                <span class="font-bold text-[#0E3124]  group-hover:translate-x-0.5 transition-transform">Details →</span>
              </div>
            </div>
          </div>`;
        }).join('')}
      </div>
    </div>
    ${renderWatchSection()}
  </div>`;
}

let _fluidToastTimer = null;
function showFluidToast(opts) {
  const { title = 'Updated!', subtitle = '', image = '', icon = 'check-circle-2' } = (typeof opts === 'string' ? { title: opts } : (opts || {}));
  let root = document.getElementById('fluidToastRoot');
  if (!root) {
    root = document.createElement('div');
    root.id = 'fluidToastRoot';
    root.className = 'fixed top-20 right-4 sm:right-6 z-[130] pointer-events-none max-w-sm w-[calc(100vw-2rem)]';
    document.body.appendChild(root);
  }
  const thumb = image
    ? `<img src="${escapeHtml(image)}" alt="" class="w-12 h-12 rounded-2xl object-cover border-2 border-[#FFE39A] shadow-sm shrink-0">`
    : `<div class="w-12 h-12 rounded-2xl bg-[#FFE39A] text-[#0E3124] flex items-center justify-center shrink-0 shadow-sm"><i data-lucide="${icon}" class="w-6 h-6"></i></div>`;
  root.innerHTML = `<div class="pointer-events-auto fluid-toast-in rounded-3xl bg-[#0E3124] text-white border border-[#FFE39A]/35 shadow-2xl overflow-hidden">
    <div class="p-3.5 flex items-center gap-3">
      ${thumb}
      <div class="min-w-0 flex-1">
        <div class="font-display font-extrabold text-sm text-white leading-snug truncate">${escapeHtml(title)}</div>
        ${subtitle ? `<div class="text-[11px] text-[#C8D6DE] mt-0.5 line-clamp-2">${escapeHtml(subtitle)}</div>` : ''}
      </div>
      <button onclick="document.getElementById('fluidToastRoot').innerHTML=''" class="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0"><i data-lucide="x" class="w-3.5 h-3.5"></i></button>
    </div>
    <div class="h-1 w-full bg-white/10"><div class="h-full bg-gradient-to-r from-[#FFE39A] via-[#8ED8CF] to-[#EE9400] toast-bar"></div></div>
  </div>`;
  if (typeof lucide !== 'undefined') lucide.createIcons();
  if (_fluidToastTimer) clearTimeout(_fluidToastTimer);
  _fluidToastTimer = setTimeout(() => {
    const card = root.firstElementChild;
    if (card) { card.classList.remove('fluid-toast-in'); card.classList.add('fluid-toast-out'); }
    setTimeout(() => { root.innerHTML = ''; }, 280);
  }, 3400);
}

const EXERCISE_IMAGES = (() => {
  try {
    const saved = JSON.parse(localStorage.getItem('pushtibondhu_ex_imgs_v1') || '{}');
    const fresh = Date.now() - Number(localStorage.getItem('pushtibondhu_ex_time') || 0) < 20 * 3600 * 1000;
    if (!fresh) {
      Object.keys(saved).forEach(k => { if (!saved[k].startsWith('data:')) delete saved[k]; });
      localStorage.setItem('pushtibondhu_ex_time', Date.now());
    }
    return saved;
  } catch (e) { return {}; }
})();
const _exImgFailed = new Set();
let _exFetchingInFlight = false;
let _exAutoFetchDone = false;
function saveExImages() {
  try { localStorage.setItem('pushtibondhu_ex_imgs_v1', JSON.stringify(EXERCISE_IMAGES)); } catch (e) {}
}

const EX_PHOTO = {
  ex_jump:['jump rope','rope|skipping','Skipping rope'], ex_stair:['running stairs','stair','Stair climbing'],
  ex_run:['runner running','run|jog','Running'], ex_tennis:['tennis player','tennis','Tennis'],
  ex_hiit:['crossfit training','crossfit|workout|training','Circuit training'], ex_jog:['jogging','jog|run','Jogging'],
  ex_row:['rowing machine','rowing','Indoor rower'], ex_cycle:['cyclist road bike','cycl|bike|bicycle','Cycling'],
  ex_dance:['zumba aerobics','zumba|aerobic|dance','Aerobics'], ex_hike:['hiking','hik','Hiking'],
  ex_swim:['swimmer pool','swim','Freestyle swimming'], ex_badm:['badminton','badminton','Badminton'],
  ex_ellip:['elliptical trainer','elliptical|crosstrainer|gym','Elliptical trainer'], ex_walk:['walking exercise','walk','Walking'],
  ex_bw:['push ups','push|fitness|workout','Calisthenics'], ex_band:['resistance band exercise','band|dumbbell|weight','Strength training'],
  ex_pil:['pilates','pilates','Pilates'], ex_yoga:['yoga pose','yoga','Yoga']
};
async function fetchExercisePhoto(ex) {
  if (!ex || EXERCISE_IMAGES[ex.id] || _exImgFailed.has(ex.id)) return false;
  const [q, tags, wiki] = EX_PHOTO[ex.id];
  let url = '';
  try {
    const res = await fetch(`https://pixabay.com/api/?key=${APP_CONFIG.PIXABAY_API_KEY}&q=${encodeURIComponent(q)}&image_type=photo&orientation=horizontal&per_page=20&safesearch=true`);
    const hits = res.ok ? (await res.json()).hits || [] : [];
    url = hits.find(h => new RegExp(tags, 'i').test(h.tags))?.webformatURL || '';
  } catch (e) {}
  if (!url) {
    try {
      const res = await fetch('https://en.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(wiki));
      if (res.ok) url = (await res.json()).thumbnail?.source || '';
    } catch (e) {}
  }
  if (!url) { _exImgFailed.add(ex.id); return false; }
  EXERCISE_IMAGES[ex.id] = url;
  saveExImages();
  return true;
}
function exPhoto(ex, cls) {
  const src = EXERCISE_IMAGES[ex.id];
  return `<div class="relative ${cls} rounded-2xl overflow-hidden ${ex.bg} flex items-center justify-center shrink-0">
    <i data-lucide="${ex.icon}" class="w-8 h-8 opacity-50"></i>
    ${src ? `<img src="${escapeHtml(src)}" alt="${escapeHtml(ex.name)}" loading="lazy" decoding="async" class="absolute inset-0 w-full h-full object-cover" onerror="this.remove()">` : ''}
  </div>`;
}
function fetchVisibleExercisePhotos(forceAll) {
  if (_exFetchingInFlight) return;
  if (!forceAll && _exAutoFetchDone) return;
  if (forceAll) _exImgFailed.clear();
  const list = EXERCISES_DB.filter(ex => !EXERCISE_IMAGES[ex.id] && (forceAll || !_exImgFailed.has(ex.id)));
  if (!list.length) {
    _exAutoFetchDone = true;
    if (forceAll) showFluidToast({ title: 'All Exercise Photos Loaded', subtitle: `${Object.keys(EXERCISE_IMAGES).length}/${EXERCISES_DB.length} images ready.`, icon: 'check-circle-2' });
    return;
  }
  _exFetchingInFlight = true;
  if (!forceAll) _exAutoFetchDone = true;
  if (forceAll) {
    showFluidToast({ title: 'Fetching Exercise Photos...', subtitle: `Loading ${list.length} workout images live from Pixabay.`, icon: 'loader-2' });
  }
  Promise.all(list.map(ex => fetchExercisePhoto(ex))).then(results => {
    const added = results.filter(Boolean).length;
    if (added > 0 && state.activeView === 'exercises') renderApp();
    if (forceAll && added > 0) showFluidToast({ title: `${added} Exercise Photos Added!`, subtitle: 'Images saved locally for instant loading.', icon: 'image-plus' });
    else if (forceAll && added === 0) showFluidToast({ title: 'No New Photos Available', subtitle: 'Pixabay returned no matches or key is rate-limited.', icon: 'image-off' });
  }).finally(() => {
    _exFetchingInFlight = false;
  });
}
function handleExerciseImageUpload(exId, input) {
  const file = input && input.files && input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    const dataUrl = ev.target.result;
    const ex = EXERCISES_DB.find(x => x.id === exId);
    EXERCISE_IMAGES[exId] = dataUrl;
    saveExImages();
    renderApp();
    showFluidToast({
      title: 'Image Added!',
      subtitle: ex ? `${ex.name} photo updated with smooth preview.` : 'Your custom image is now active.',
      image: dataUrl,
      icon: 'image-plus'
    });
  };
  reader.readAsDataURL(file);
}

const EXERCISES_DB = [
  { id: 'ex_jump',   name: 'Jump Rope (moderate)',      cat: 'Cardio',      met: 11.8, intensity: 'Vigorous', icon: 'zap',         bg: 'bg-[#FFAD70]/35', query: 'jump rope fitness workout', desc: 'Fastest calorie burn per minute; boosts cardio stamina.' },
  { id: 'ex_stair',  name: 'Stair Climbing',            cat: 'Cardio',      met: 9.0,  intensity: 'Vigorous', icon: 'trending-up', bg: 'bg-[#EE9400]/35', query: 'stair climbing running workout', desc: 'Builds leg power while elevating heart rate quickly.' },
  { id: 'ex_run',    name: 'Running (8 km/h)',          cat: 'Cardio',      met: 8.5,  intensity: 'Vigorous', icon: 'flame',       bg: 'bg-[#FFAD70]/35', query: 'running jogger park fitness', desc: 'Steady aerobic pace ideal for endurance and energy burn.' },
  { id: 'ex_tennis', name: 'Tennis (singles)',          cat: 'Sports',      met: 8.0,  intensity: 'Vigorous', icon: 'trophy',      bg: 'bg-[#FFE39A]/60', query: 'tennis player court sport', desc: 'High-agility court sport for bursts of cardio power.' },
  { id: 'ex_hiit',   name: 'HIIT / Circuit Training',   cat: 'Strength',    met: 7.5,  intensity: 'Vigorous', icon: 'activity',    bg: 'bg-[#FFE39A]/60', query: 'hiit workout gym training', desc: 'High-effort intervals with short recovery windows.' },
  { id: 'ex_jog',    name: 'Jogging (general)',         cat: 'Cardio',      met: 7.0,  intensity: 'Vigorous', icon: 'footprints',  bg: 'bg-[#DCF0FA]',    query: 'jogging outdoor morning exercise', desc: 'Accessible outdoor or treadmill aerobic session.' },
  { id: 'ex_row',    name: 'Rowing Machine (moderate)', cat: 'Strength',    met: 7.0,  intensity: 'Moderate', icon: 'waves',       bg: 'bg-[#DCF0FA]',    query: 'rowing machine gym fitness', desc: 'Full-body back, leg, and cardio conditioning.' },
  { id: 'ex_cycle',  name: 'Cycling (16–19 km/h)',      cat: 'Cardio',      met: 6.8,  intensity: 'Vigorous', icon: 'bike',        bg: 'bg-[#DCF0FA]',    query: 'cycling road bike fitness', desc: 'Joint-friendly cardio that strengthens lower body.' },
  { id: 'ex_dance',  name: 'Aerobic Dance / Zumba',     cat: 'Sports',      met: 6.5,  intensity: 'Moderate', icon: 'music',       bg: 'bg-[#FFF4D6]',    query: 'dance fitness aerobics class', desc: 'Rhythmic full-body cardio session that boosts mood.' },
  { id: 'ex_hike',   name: 'Hiking (cross-country)',    cat: 'Cardio',      met: 6.0,  intensity: 'Moderate', icon: 'mountain',    bg: 'bg-[#FFE39A]/60', query: 'hiking trail mountain fitness', desc: 'Endurance trek combining incline work and fresh air.' },
  { id: 'ex_swim',   name: 'Swimming (freestyle laps)', cat: 'Cardio',      met: 5.8,  intensity: 'Moderate', icon: 'waves',       bg: 'bg-[#DCF0FA]',    query: 'swimming pool lap fitness', desc: 'Full-body low-impact aerobic exercise.' },
  { id: 'ex_badm',   name: 'Badminton (doubles)',       cat: 'Sports',      met: 5.5,  intensity: 'Moderate', icon: 'trophy',      bg: 'bg-[#FFF4D6]',    query: 'badminton player court sport', desc: 'Fun racquet sport improving agility and reaction time.' },
  { id: 'ex_ellip',  name: 'Elliptical Trainer',        cat: 'Cardio',      met: 5.0,  intensity: 'Moderate', icon: 'activity',    bg: 'bg-[#DCF0FA]',    query: 'elliptical machine gym workout', desc: 'Smooth low-impact cardio ideal for sensitive joints.' },
  { id: 'ex_walk',   name: 'Brisk Walking (5.6 km/h)',  cat: 'Cardio',      met: 4.8,  intensity: 'Moderate', icon: 'footprints',  bg: 'bg-[#FFE39A]/60', query: 'brisk walking park exercise', desc: 'Gentle, sustainable daily movement for most people.' },
  { id: 'ex_bw',     name: 'Bodyweight Training',       cat: 'Strength',    met: 3.8,  intensity: 'Moderate', icon: 'dumbbell',    bg: 'bg-[#FFE39A]/60', query: 'bodyweight pushups home workout', desc: 'Squats, push-ups, and lunges using body weight.' },
  { id: 'ex_band',   name: 'Resistance Bands / Weights',cat: 'Strength',    met: 3.5,  intensity: 'Light',    icon: 'dumbbell',    bg: 'bg-[#FFF4D6]',    query: 'resistance band strength training', desc: 'Targeted muscle toning with progressive tension.' },
  { id: 'ex_pil',    name: 'Pilates (general)',         cat: 'Flexibility', met: 2.8,  intensity: 'Light',    icon: 'sparkles',    bg: 'bg-[#E9E2FF]/60', query: 'pilates mat studio workout', desc: 'Core stability, posture, and controlled breathing.' },
  { id: 'ex_yoga',   name: 'Yoga (Hatha)',              cat: 'Flexibility', met: 2.3,  intensity: 'Light',    icon: 'flower-2',    bg: 'bg-[#E9E2FF]/60', query: 'yoga mat stretching morning', desc: 'Restorative stretching and mindful mobility.' },
];

let exerciseCategory = 'All';
let exerciseMinutes = 30;
let selectedExerciseId = 'ex_walk';

function calcExerciseBurn(met, weightKg, mins) {
  return Math.round(met * Math.max(weightKg || 70, 30) * (Math.max(mins, 1) / 60));
}

function getTodayWorkouts() {
  if (!state.workoutsByDate) state.workoutsByDate = {};
  return state.workoutsByDate[state.selectedDate] || [];
}

function getTodayBurnedKcal() {
  return getTodayWorkouts().reduce((sum, w) => sum + (w.kcal || 0), 0);
}

function logWorkout(exId, mins) {
  const ex = EXERCISES_DB.find(x => x.id === exId);
  if (!ex) return;
  const kcal = calcExerciseBurn(ex.met, state.profile.weightKg, mins);
  if (!state.workoutsByDate) state.workoutsByDate = {};
  if (!state.workoutsByDate[state.selectedDate]) state.workoutsByDate[state.selectedDate] = [];
  state.workoutsByDate[state.selectedDate].push({
    id: 'wk_' + Date.now(),
    exId: ex.id,
    name: ex.name,
    mins: parseInt(mins, 10),
    met: ex.met,
    kcal,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  });
  saveState();
  renderApp();
  showFluidToast({ title: `Workout Logged! +${kcal} kcal`, subtitle: `${ex.name} (${mins} min)`, image: EXERCISE_IMAGES[ex.id] || '', icon: 'flame' });
}

function deleteWorkout(id) {
  if (!state.workoutsByDate || !state.workoutsByDate[state.selectedDate]) return;
  state.workoutsByDate[state.selectedDate] = state.workoutsByDate[state.selectedDate].filter(w => w.id !== id);
  saveState();
  renderApp();
  toast('Workout removed');
}

function setExerciseMinutes(val) {
  exerciseMinutes = Math.max(5, Math.min(180, parseInt(val, 10) || 30));
  const out = document.getElementById('exMinReadout');
  if (out) { out.textContent = exerciseMinutes + ' min'; out.classList.remove('pop-bump'); void out.offsetWidth; out.classList.add('pop-bump'); }
  const sel = EXERCISES_DB.find(x => x.id === selectedExerciseId) || EXERCISES_DB[0];
  const hero = document.getElementById('exHeroBurn');
  if (hero) { hero.textContent = calcExerciseBurn(sel.met, state.profile.weightKg, exerciseMinutes); hero.classList.remove('pop-bump'); void hero.offsetWidth; hero.classList.add('pop-bump'); }
  document.querySelectorAll('[data-ex-burn]').forEach(el => {
    const met = parseFloat(el.getAttribute('data-ex-met'));
    el.textContent = calcExerciseBurn(met, state.profile.weightKg, exerciseMinutes) + ' kcal';
  });
  const exHdrMin = document.getElementById('exCompareMin'); if (exHdrMin) exHdrMin.textContent = exerciseMinutes + ' min';
  const exSelKcal = document.getElementById('exCompareSelKcal'); if (exSelKcal) exSelKcal.textContent = calcExerciseBurn(sel.met, state.profile.weightKg, exerciseMinutes) + ' kcal';
  if (typeof updateExerciseChart === 'function') updateExerciseChart(true); else if (typeof initExerciseChart === 'function') initExerciseChart();
}

function renderExercises() {
  const p = state.profile;
  const wt = p.weightKg || 70;
  const sel = EXERCISES_DB.find(x => x.id === selectedExerciseId) || EXERCISES_DB[0];
  const heroBurn = calcExerciseBurn(sel.met, wt, exerciseMinutes);
  const workouts = getTodayWorkouts();
  const totalBurned = getTodayBurnedKcal();
  const filtered = exerciseCategory === 'All' ? EXERCISES_DB : EXERCISES_DB.filter(x => x.cat === exerciseCategory);

  return `
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
      <div>
        <h1 class="font-display text-3xl font-extrabold tracking-tight">Exercise Calorie Burn</h1>
        <p class="text-sm text-stone-500 mt-0.5">Calculated live for <strong>${escapeHtml(p.name)}</strong> (${Units.weight(wt, p.units.weight)}) using Compendium of Physical Activities MET values.</p>
      </div>
      <div class="flex flex-wrap items-center gap-2">

        <div class="px-4 py-2 rounded-full bg-[#FFF4D6] border border-[#F4DC96] text-[#6B4A08] text-xs font-extrabold flex items-center gap-2 tabular-nums">
          <i data-lucide="flame" class="w-4 h-4 text-[#D9552D]"></i>Today Burned: ${totalBurned} kcal
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <div class="lg:col-span-7 card rounded-3xl p-6 space-y-5">
        ${exPhoto(sel, 'h-52')}
        <div class="flex items-start justify-between gap-3">
          <div>
            <div class="text-xs font-bold uppercase tracking-wider text-stone-400">Selected Activity</div>
            <h2 class="font-display text-2xl font-extrabold mt-0.5">${escapeHtml(sel.name)}</h2>
            <p class="text-xs text-stone-500 mt-0.5">${sel.met} MET · ${sel.intensity} intensity · Formula: MET × weight (kg) × hours</p>
          </div>
          <div class="text-right px-4 py-2.5 rounded-2xl bg-gradient-to-br from-[#8AC95A] to-[#FFC95C] text-[#141413] shrink-0">
            <div class="text-[10px] font-bold uppercase opacity-75">Est. Burn</div>
            <div class="font-display text-3xl font-extrabold tabular-nums leading-none"><span id="exHeroBurn">${heroBurn}</span></div>
            <div class="text-[10px] font-bold">kcal</div>
          </div>
        </div>

        <div class="space-y-3 p-4 rounded-2xl bg-[#F3F0EC] ">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-stone-600 ">Workout Duration</span>
            <span id="exMinReadout" class="font-display text-xl font-extrabold text-[#141413]  tabular-nums">${exerciseMinutes} min</span>
          </div>
          <input type="range" min="5" max="120" step="5" value="${exerciseMinutes}" oninput="setExerciseMinutes(this.value)" class="w-full intake-slider">
          <div class="flex flex-wrap gap-2 pt-1">
            ${[15, 30, 45, 60, 90].map(m => `<button onclick="setExerciseMinutes(${m});const sl=document.querySelector('input[type=range][oninput*=setExerciseMinutes]');if(sl)sl.value=${m};" class="px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${exerciseMinutes===m?'bg-[#141413] text-white scale-105':'bg-white  border border-stone-200  hover:border-[#8AC95A]'}">${m} min</button>`).join('')}
          </div>
        </div>

        <button onclick="logWorkout('${sel.id}', exerciseMinutes)" class="w-full py-3.5 rounded-2xl bg-[#141413]  text-white  font-display font-bold text-sm flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99] transition-transform shadow-sm">
          <i data-lucide="plus-circle" class="w-4 h-4"></i>Log ${escapeHtml(sel.name)} (${exerciseMinutes} min · ${heroBurn} kcal)
        </button>
      </div>

      <div class="lg:col-span-5 tilt-3d card-3d card rounded-3xl p-5 sm:p-6 flex flex-col justify-between">
        <div>
          <div class="flex items-start justify-between gap-2 mb-1">
            <div>
              <h3 class="font-display font-extrabold text-base text-[#0E3124] ">Burn Leaderboard (<span id="exCompareMin">${exerciseMinutes} min</span>)</h3>
              <p class="text-[11px] text-[#6E7A82] ">Your selected activity vs. top burners · ${wt} kg</p>
            </div>
            <span id="exCompareSelKcal" class="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-[#FFF0C2] text-[#0E3124]   tabular-nums shrink-0">${heroBurn} kcal</span>
          </div>
          <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-semibold text-[#6E7A82]  mb-3">
            <span class="inline-flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-[#0E3124] "></span>Selected</span>
            <span class="inline-flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-[#F97316]"></span>High (8+ MET)</span>
            <span class="inline-flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-[#F59E0B]"></span>Moderate</span>
            <span class="inline-flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-[#38BDF8]"></span>Light</span>
          </div>
        </div>
        <div class="relative h-[248px]"><canvas id="exCompareChart"></canvas></div>
        <div class="mt-2.5 pt-2.5 border-t border-[#F2E9D3]  flex items-center justify-between text-[10px] text-[#6E7A82] ">
          <span>Tap any exercise card below to compare live</span>
          <span class="font-bold text-[#0E3124] ">±15–20% est.</span>
        </div>
      </div>
    </div>

    <div class="space-y-4">
      <div class="flex flex-wrap items-center gap-2">
        ${['All','Cardio','Strength','Sports','Flexibility'].map(c => `<button onclick="exerciseCategory='${c}';renderApp();" class="px-4 py-2 rounded-full text-xs font-bold transition-all ${exerciseCategory===c?'coral-hero text-white shadow-sm':'bg-white  border border-stone-200  text-stone-600 '}">${c}</button>`).join('')}
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        ${filtered.map(ex => {
          const burn = calcExerciseBurn(ex.met, wt, exerciseMinutes);
          const active = ex.id === selectedExerciseId;
          return `<div onclick="selectedExerciseId='${ex.id}';renderApp();" class="card card-hover rounded-3xl p-5 cursor-pointer flex flex-col justify-between gap-3 ${active?'ring-2 ring-[#8AC95A] bg-[#FFF8F5] ':''}">
            ${exPhoto(ex, 'h-36')}
            <div class="flex items-start justify-between gap-2">
              <div class="w-11 h-11 rounded-2xl ${ex.bg} flex items-center justify-center"><i data-lucide="${ex.icon}" class="w-5 h-5 text-[#141413] "></i></div>
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#F3F0EC]  text-stone-600 ">${ex.met} MET</span>
            </div>
            <div>
              <h3 class="font-display font-bold text-sm">${escapeHtml(ex.name)}</h3>
              <p class="text-[11px] text-stone-500 mt-1 leading-snug">${escapeHtml(ex.desc)}</p>
            </div>
            <div class="pt-3 border-t border-stone-100  flex items-center justify-between">
              <span class="font-display font-extrabold text-base text-[#D9552D] tabular-nums" data-ex-burn="1" data-ex-met="${ex.met}">${burn} kcal</span>
              <button onclick="event.stopPropagation();logWorkout('${ex.id}', exerciseMinutes);" class="px-3 py-1 rounded-full coral-hero text-white hover:opacity-95 text-[10px] font-bold">+ Log</button>
            </div>
          </div>`;
        }).join('')}
      </div>
    </div>

    <div class="card rounded-3xl p-6 space-y-3">
      <div class="flex items-center justify-between">
        <h3 class="font-display font-bold text-base">Today's Logged Workouts</h3>
        <span class="text-xs font-bold text-stone-500">${workouts.length} sessions · ${totalBurned} kcal burned</span>
      </div>
      ${workouts.length ? `<div class="grid grid-cols-1 md:grid-cols-2 gap-3">${workouts.map(w => `
        <div class="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#F3F0EC] ">
          <div>
            <div class="text-xs font-bold">${escapeHtml(w.name)}</div>
            <div class="text-[11px] text-stone-500">${w.mins} min · ${w.met} MET · ${w.time}</div>
          </div>
          <div class="flex items-center gap-3">
            <span class="font-display font-extrabold text-sm text-[#D9552D] tabular-nums">-${w.kcal} kcal</span>
            <button onclick="deleteWorkout('${w.id}')" class="p-1.5 rounded-lg hover:bg-rose-50 text-stone-400 hover:text-rose-600"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
          </div>
        </div>`).join('')}</div>`
      : `<p class="text-xs text-stone-400 py-3">No workouts logged yet today. Select an exercise above and click Log.</p>`}
      <p class="text-[10px] text-stone-400 pt-1">MET estimates are based on the Compendium of Physical Activities (individual calorie expenditure varies by roughly ±15–20%).</p>
    </div>
  </div>`;
}

let exChartRef = null;
function getExerciseCompareData() {
  const wt = state.profile.weightKg || 70;
  const sel = EXERCISES_DB.find(x => x.id === selectedExerciseId) || EXERCISES_DB[0];
  let list = [...EXERCISES_DB].sort((a, b) => b.met - a.met).slice(0, 6);
  if (!list.some(x => x.id === sel.id)) list.push(sel);
  list.sort((a, b) => b.met - a.met);
  const maxVal = Math.max(100, ...list.map(x => calcExerciseBurn(x.met, wt, exerciseMinutes)));
  const niceMax = Math.ceil(maxVal / 100) * 100;
    return {
    list,
    labels: list.map(x => x.name.split(' (')[0]),
    values: list.map(x => calcExerciseBurn(x.met, wt, exerciseMinutes)),
    bgTrack: list.map(() => niceMax),
    colors: list.map(x => {
      if (x.id === selectedExerciseId) return '#0E3124';
      if (x.met >= 8) return '#F97316';
      if (x.met >= 5.5) return '#F59E0B';
      return '#38BDF8';
    }),
    niceMax
  };
}

function updateExerciseChart(instant) {
  if (!exChartRef || !document.getElementById('exCompareChart') || exChartRef.canvas !== document.getElementById('exCompareChart')) {
    initExerciseChart();
    return;
  }
  const d = getExerciseCompareData();
  exChartRef.data.labels = d.labels;
  exChartRef.data.datasets[0].data = d.bgTrack;
  exChartRef.data.datasets[1].data = d.values;
  exChartRef.data.datasets[1].backgroundColor = d.colors;
  exChartRef.options.scales.x.max = d.niceMax;
  exChartRef.$metaList = d.list;
  exChartRef.update(instant ? 'none' : { duration: 220, easing: 'easeOutCubic' });
}

function initExerciseChart() {
  const ctx = document.getElementById('exCompareChart');
  if (!ctx || typeof Chart === 'undefined') return;
  if (exChartRef && exChartRef.canvas === ctx) {
    updateExerciseChart(false);
    return;
  }
  if (exChartRef) { try { exChartRef.destroy(); } catch (e) {} exChartRef = null; }
  const d = getExerciseCompareData();
    const tickCol = '#334155';
  const subCol = 'rgba(14,49,36,0.45)';
  const trackCol = 'rgba(14,49,36,0.055)';

  exChartRef = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: d.labels,
      datasets: [
        {
          label: 'Scale',
          data: d.bgTrack,
          backgroundColor: trackCol,
          borderRadius: 999,
          borderSkipped: false,
          barPercentage: 0.66,
          categoryPercentage: 0.88,
          grouped: false,
          order: 2
        },
        {
          label: 'Burn (kcal)',
          data: d.values,
          backgroundColor: d.colors,
          borderRadius: 999,
          borderSkipped: false,
          barPercentage: 0.66,
          categoryPercentage: 0.88,
          grouped: false,
          order: 1
        }
      ]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 280, easing: 'easeOutCubic' },
      plugins: {
        legend: { display: false },
        tooltip: {
          filter: (item) => item.datasetIndex === 1,
          backgroundColor: 'rgba(14,49,36,0.95)',
          titleColor: '#FFE39A',
          bodyColor: '#F8FAFC',
          borderColor: 'rgba(255,227,154,0.3)',
          borderWidth: 1,
          padding: 10,
          cornerRadius: 12,
          callbacks: {
            label: (c) => {
              const ex = (exChartRef && exChartRef.$metaList) ? exChartRef.$metaList[c.dataIndex] : d.list[c.dataIndex];
              const kcal = c.parsed.x;
              const perMin = (kcal / Math.max(1, exerciseMinutes)).toFixed(1);
              return ` ${kcal} kcal · ${perMin} kcal/min · ${ex ? ex.met : ''} MET`;
            }
          }
        }
      },
      scales: {
        x: {
          beginAtZero: true,
          max: d.niceMax,
          grid: { color: 'rgba(14,49,36,0.05)' },
          border: { display: false },
          ticks: { color: subCol, font: { size: 10, weight: '600' }, maxTicksLimit: 5, callback: v => v + ' kcal' }
        },
        y: {
          grid: { display: false },
          border: { display: false },
          ticks: {
            color: tickCol,
            font: { size: 11, weight: '700' },
            padding: 6
          }
        }
      }
    }
  });
  exChartRef.$metaList = d.list;
}

function getFilteredFoods() {
  const ex = state.explore;
  const q = ex.query.trim().toLowerCase();
  let list = FOODS.filter(f => {
    if (ex.category !== 'All' && f.group !== ex.category) return false;
    if (ex.photoOnly && !FOOD_IMAGES[f.id]) return false;
    if (ex.savedOnly && !(state.favorites || []).includes(f.id)) return false;
    if (ex.maxKcal && f.kcal > ex.maxKcal) return false;
    if (ex.minProt && f.prot < ex.minProt) return false;
    if (q && !(f.name.toLowerCase().includes(q) || f.local.toLowerCase().includes(q) || f.group.toLowerCase().includes(q))) return false;
    for (const nf of ex.nutrients) {
      if (nf === 'high_protein' && f.prot < 15) return false;
      if (nf === 'low_cal' && f.kcal > 80) return false;
      if (nf === 'low_carb' && f.carb > 10) return false;
      if (nf === 'high_fiber' && (f.fiber === null || f.fiber < 4)) return false;
      if (nf === 'high_iron' && (f.iron === null || f.iron < 2.5)) return false;
      if (nf === 'high_calcium' && (f.cal === null || f.cal < 100)) return false;
    }
    if (ex.suitFilter !== 'All' && evaluateSuitability(f, state.profile).status !== ex.suitFilter) return false;
    return true;
  });
  if (ex.sort === 'photo_first') list.sort((a,b) => (FOOD_IMAGES[b.id]?1:0) - (FOOD_IMAGES[a.id]?1:0) || a.name.localeCompare(b.name));
  else if (ex.sort === 'protein') list.sort((a,b) => b.prot - a.prot);
  else if (ex.sort === 'kcal_asc') list.sort((a,b) => a.kcal - b.kcal);
  else if (ex.sort === 'carb_asc') list.sort((a,b) => a.carb - b.carb);
  else if (ex.sort === 'score') list.sort((a,b) => computeHealthScore(b, state.profile) - computeHealthScore(a, state.profile));
  else if (ex.sort === 'kcal_desc') list.sort((a,b) => b.kcal - a.kcal);
  else if (ex.sort === 'fat_asc') list.sort((a,b) => a.fat - b.fat);
  else if (ex.sort === 'iron') list.sort((a,b) => (b.iron||0) - (a.iron||0));
  else if (ex.sort === 'calcium') list.sort((a,b) => (b.cal||0) - (a.cal||0));
  else if (ex.sort === 'fiber') list.sort((a,b) => (b.fiber||0) - (a.fiber||0));
  else list.sort((a,b) => a.name.localeCompare(b.name));
  return list;
}

function computeHealthScore(food, profile) {
  const s = evaluateSuitability(food, profile);
  let score = s.status === 'suitable' ? 8 : s.status === 'caution' ? 6 : 3;
  if ((food.prot || 0) >= 15) score += 1;
  if ((food.fiber || 0) >= 4) score += 1;
  if ((food.sod || 0) > 500) score -= 1;
  return Math.max(2, Math.min(10, score));
}

function renderHealthBars(score) {
  return `<div class="flex items-center gap-0.5">${Array.from({length: 10}).map((_, i) =>
    `<span class="w-1.5 h-3.5 rounded-full ${i < score ? 'bg-[#8AC95A] ' : 'bg-stone-200 '}"></span>`
  ).join('')}</div>`;
}

function renderExplore() {
  const ex = state.explore;
  const groups = ['All', ...Array.from(new Set(FOODS.map(f => f.group))).sort()];
  const filtered = getFilteredFoods();
  const visible = filtered.slice(0, ex.page * ex.perPage);
  const photoTotal = Object.keys(FOOD_IMAGES).length;
  const featured = filtered.find(f => FOOD_IMAGES[f.id] && evaluateSuitability(f, state.profile).status === 'suitable') || filtered[0] || FOODS[0];
  const featScore = featured ? computeHealthScore(featured, state.profile) * 10 : 80;
  const popularPicks = FOODS.filter(f => FOOD_IMAGES[f.id]).slice(0, 3);
  const recPicks = FOODS.filter(f => evaluateSuitability(f, state.profile).status === 'suitable' && FOOD_IMAGES[f.id]).slice(3, 6);
  const chips = [
    ['high_protein','High Protein'], ['low_cal','Low Calorie'], ['low_carb','Low Carb'],
    ['high_fiber','High Fiber'], ['high_iron','High Iron'], ['high_calcium','High Calcium']
  ];

  return `
  <div class="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
    <div class="xl:col-span-9 space-y-5">

      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 class="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">Healthy Menu</h1>
          <p class="text-xs text-stone-500 mt-0.5"><strong>${FOODS.length}</strong> real foods · <strong>${photoTotal}</strong> unique photos</p>
        </div>
        <div class="flex items-center gap-2">
          <div class="relative flex-1 sm:w-64">
            <i data-lucide="search" class="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2"></i>
            <input value="${escapeHtml(ex.query)}" oninput="state.explore.query=this.value;state.explore.page=1;updateExploreGrid();" placeholder="Search menu..." class="w-full pl-10 pr-4 py-2 rounded-full border border-stone-200  bg-white  text-xs outline-none focus:ring-2 focus:ring-[#8AC95A]/30">
          </div>

        </div>
      </div>

      <div class="card rounded-3xl p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5 flex-1">
            ${groups.map(g => `<button onclick="state.explore.category='${escapeHtml(g)}';state.explore.page=1;renderApp();" class="px-3.5 py-1.5 rounded-full text-[11px] font-bold whitespace-nowrap transition-colors ${ex.category===g?'bg-[#1E262B] text-white':'bg-[#F3F0EC]  text-stone-600 '}">${escapeHtml(g)}</button>`).join('')}
          </div>
          <div class="flex items-center gap-2">
            <select onchange="state.explore.suitFilter=this.value;state.explore.page=1;renderApp();" class="px-3 py-1.5 rounded-full border border-stone-200  bg-white  text-[11px] font-bold">
              <option value="All" ${ex.suitFilter==='All'?'selected':''}>All Suitability</option>
              <option value="suitable" ${ex.suitFilter==='suitable'?'selected':''}>Suitable</option>
              <option value="caution" ${ex.suitFilter==='caution'?'selected':''}>Caution</option>
              <option value="avoid" ${ex.suitFilter==='avoid'?'selected':''}>Avoid</option>
            </select>
            <select onchange="state.explore.sort=this.value;state.explore.page=1;renderApp();" class="px-3 py-1.5 rounded-full border border-stone-200  bg-white  text-[11px] font-bold">
              <option value="photo_first" ${ex.sort==='photo_first'?'selected':''}>Photos First</option>
              ${[['score','Best for Me'],['kcal_desc','Highest Cal'],['carb_asc','Lowest Carb'],['fat_asc','Lowest Fat'],['iron','Most Iron'],['calcium','Most Calcium']].map(([v,l]) => `<option value="${v}" ${ex.sort===v?'selected':''}>${l}</option>`).join('')}
              <option value="name" ${ex.sort==='name'?'selected':''}>A–Z</option>
              <option value="kcal_asc" ${ex.sort==='kcal_asc'?'selected':''}>Lowest Cal</option>
              <option value="protein" ${ex.sort==='protein'?'selected':''}>Highest Protein</option>
              <option value="fiber" ${ex.sort==='fiber'?'selected':''}>Highest Fiber</option>
            </select>
          </div>
        </div>
        <div class="grid sm:grid-cols-3 gap-3 items-center text-xs font-bold">
          <label>Max calories: ${ex.maxKcal || 'any'}<input type="range" class="w-full" min="0" max="900" step="25" value="${ex.maxKcal || 0}" onchange="state.explore.maxKcal=+this.value;state.explore.page=1;renderApp()"></label>
          <label>Min protein: ${ex.minProt || 0} g<input type="range" class="w-full" min="0" max="40" value="${ex.minProt || 0}" onchange="state.explore.minProt=+this.value;state.explore.page=1;renderApp()"></label>
          <span>${filtered.length} foods match</span>
        </div>
        <div class="flex flex-wrap items-center gap-1.5">
          <button onclick="state.explore.savedOnly=!state.explore.savedOnly;state.explore.page=1;renderApp();" class="px-3 py-1 rounded-full text-[11px] font-bold border ${ex.savedOnly ? 'bg-[#0E3124] text-[#FFE39A]' : ''}">♥ Saved (${(state.favorites || []).length})</button>
          <button onclick="state.explore.photoOnly=!state.explore.photoOnly;state.explore.page=1;renderApp();" class="px-3 py-1 rounded-full text-[11px] font-bold border ${ex.photoOnly?'bg-[#0E3124] text-white border-[#8AC95A]':'bg-white  border-stone-200  text-stone-600'}">Photos Only (${photoTotal})</button>
          ${chips.map(([id, lbl]) => `<button onclick="toggleNut('${id}')" class="px-2.5 py-1 rounded-full text-[11px] font-semibold ${ex.nutrients.includes(id)?'coral-hero text-white':'bg-[#F3F0EC]  text-stone-600 '}">${lbl}</button>`).join('')}
          ${(ex.query||ex.category!=='All'||ex.nutrients.length||ex.suitFilter!=='All'||ex.photoOnly) ? `<button onclick="state.explore={query:'',category:'All',nutrients:[],suitFilter:'All',photoOnly:false,sort:'photo_first',page:1,perPage:24};renderApp();" class="ml-auto text-[11px] font-bold text-rose-600 hover:underline">Reset</button>` : ''}
        </div>
      </div>

      <div id="exploreGrid" class="yt-grid">${renderExploreCards(visible)}</div>
      <div id="exploreMore" class="flex justify-center pt-2">${visible.length < filtered.length ? `<button onclick="state.explore.page++;updateExploreGrid();" class="px-6 py-2.5 rounded-full card text-xs font-bold hover:border-[#8AC95A]">Load More (${filtered.length-visible.length} left)</button>` : ''}</div>
    </div>

    <aside class="xl:col-span-3 space-y-5">
      <div class="card rounded-3xl p-4 space-y-3">
        <div class="flex items-center justify-between"><h3 class="font-display font-bold text-sm">Popular Picks</h3><span class="text-[10px] text-stone-400">Live</span></div>
        ${popularPicks.map(f => `
          <div onclick="openFoodModal('${escapeHtml(f.id)}')" class="p-2.5 rounded-2xl bg-[#F3F0EC]  flex items-center gap-2.5 cursor-pointer hover:ring-1 hover:ring-[#8AC95A]">
            <div class="w-12 h-12 rounded-xl overflow-hidden shrink-0">${renderFoodMedia(f, 'w-full h-full', 'w-4 h-4')}</div>
            <div class="min-w-0 flex-1">
              <div class="text-xs font-bold truncate">${escapeHtml(f.name)}</div>
              <div class="text-[10px] text-stone-400">${Math.round(f.kcal)} kcal · ${f.prot}g P</div>
            </div>
            <span class="w-7 h-7 rounded-lg coral-hero text-white flex items-center justify-center font-bold text-sm shrink-0">+</span>
          </div>`).join('')}
      </div>

      <div class="card rounded-3xl p-4 space-y-3">
        <div class="flex items-center justify-between"><h3 class="font-display font-bold text-sm">Recommended</h3><span class="text-[10px] text-[#8AC95A] font-bold">For You</span></div>
        ${recPicks.map(f => `
          <div onclick="openFoodModal('${escapeHtml(f.id)}')" class="p-2.5 rounded-2xl bg-[#F3F0EC]  flex items-center gap-2.5 cursor-pointer hover:ring-1 hover:ring-[#8AC95A]">
            <div class="w-12 h-12 rounded-xl overflow-hidden shrink-0">${renderFoodMedia(f, 'w-full h-full', 'w-4 h-4')}</div>
            <div class="min-w-0 flex-1">
              <div class="text-xs font-bold truncate">${escapeHtml(f.name)}</div>
              <div class="text-[10px] text-stone-400">C ${f.carb}g · P ${f.prot}g · F ${f.fat}g</div>
            </div>
            <span class="w-7 h-7 rounded-lg coral-hero text-white flex items-center justify-center font-bold text-sm shrink-0">+</span>
          </div>`).join('')}
      </div>
    </aside>
  </div>`;
}

const FOOD_EMOJI = g => [[/fruit/i,'🍎'],[/veg|leaf/i,'🥦'],[/fish|sea/i,'🐟'],[/meat|poultry/i,'🍗'],[/milk|dairy/i,'🥛'],[/egg/i,'🥚'],[/cereal|grain|rice/i,'🌾'],[/pulse|legume|bean/i,'🫘'],[/nut|seed/i,'🥜'],[/drink|bever/i,'🧃'],[/sweet|sugar/i,'🍯'],[/spice|herb/i,'🌿'],[/fat|oil/i,'🫒'],[/root|tuber/i,'🥔']].find(x => x[0].test(g))?.[1] || '🍽️';
function renderExploreCards(items) {
  if (!items.length) return `<div class="card rounded-3xl p-10 text-center text-sm col-span-full">No foods match your filters.</div>`;
  const saved = state.favorites || [];
  return items.map(f => {
    const ai = generateAiSuggestion(f, state.profile), id = escapeHtml(f.id), on = saved.includes(f.id);
    const bar = (label, v, max) => `<div class="flex items-center gap-2"><span class="w-14">${label}</span><span class="flex-1 h-1.5 rounded-full bg-white/25"><span class="yt-bar" style="width:${Math.min(100, v / max * 100)}%"></span></span><span>${v}g</span></div>`;
    return `<div onclick="openFoodModal('${id}')" class="yt-card group">
      <div class="yt-thumb">
        ${renderFoodMedia(f, 'w-full h-full', 'w-9 h-9')}
        <div class="yt-peek">${bar('Protein', f.prot, 40)}${bar('Carbs', f.carb, 80)}${bar('Fat', f.fat, 40)}</div>
        <span class="yt-time">${Math.round(f.kcal)} kcal</span>
        <button aria-label="Save" aria-pressed="${on}" onclick="event.stopPropagation();toggleFav('${id}')" class="yt-btn yt-save ${on ? 'on' : ''}">♥</button>
        <button aria-label="Add to today's meals" onclick="event.stopPropagation();quickAdd('${id}')" class="yt-btn yt-add">+</button>
      </div>
      <div class="flex gap-3 pt-3">
        <span class="yt-avatar">${escapeHtml(f.group.charAt(0))}</span>
        <div class="min-w-0 flex-1 space-y-1">
          <h3 class="font-bold text-sm leading-snug line-clamp-2">${escapeHtml(f.name)}</h3>
          <div class="text-xs opacity-70">${escapeHtml(f.group)}</div>
          ${aiSlot(ai.label + ': ' + ai.shortNote, 'food')}
        </div>
      </div>
    </div>`;
  }).join('');
}
function toggleFav(id) {
  const list = state.favorites || (state.favorites = []);
  const i = list.indexOf(id);
  i < 0 ? list.push(id) : list.splice(i, 1);
  saveState(); updateExploreGrid();
  toast(i < 0 ? 'Saved to your foods' : 'Removed from saved');
}
function quickAdd(id) {
  const h = new Date().getHours();
  Service.addLog(id, h < 11 ? 'Breakfast' : h < 15 ? 'Lunch' : h < 18 ? 'Snacks' : 'Dinner', FOOD_MAP.get(id).servG);
}

window.addEventListener('scroll', () => {
  const more = document.querySelector('#exploreMore button');
  if (more && more.getBoundingClientRect().top < innerHeight + 300) more.click();
}, { passive: true });
function updateExploreGrid() {
  const filtered = getFilteredFoods();
  const visible = filtered.slice(0, state.explore.page * state.explore.perPage);
  document.getElementById('exploreGrid').innerHTML = renderExploreCards(visible);
  document.getElementById('exploreMore').innerHTML = visible.length < filtered.length ? `<button onclick="state.explore.page++;updateExploreGrid();" class="px-5 py-2.5 rounded-xl card text-xs font-semibold">Load More (${filtered.length-visible.length} left)</button>` : '';
  lucide.createIcons();
}
function toggleNut(id) {
  const a = state.explore.nutrients;
  const i = a.indexOf(id); if (i >= 0) a.splice(i,1); else a.push(id);
  state.explore.page = 1; renderApp();
}

function renderNutrition() {
  const t = Service.dayTotals(state.selectedDate);
  const tgt = state.profile.targets;
  const l = Service.dayLife(state.selectedDate);
  const logs = Service.dayLogs(state.selectedDate);
  const remKcal = Math.max(0, Math.round(tgt.kcal - t.kcal));
  const calPct = Math.min(100, Math.round((t.kcal / Math.max(tgt.kcal, 1)) * 100));
  const waterPct = Math.min(100, Math.round(((l.waterMl||0) / Math.max(tgt.waterMl||2500, 1)) * 100));

  const ringR = 46, ringCirc = 2 * Math.PI * ringR;
  const ringOff = (ringCirc * (1 - Math.max(0.06, calPct / 100))).toFixed(1);

  const mealMeta = [
    { name: 'Breakfast', bg: 'bg-[#FFF8E6]', border: 'border-[#F4DC96]', accent: 'text-[#8C6108]', pill: 'bg-[#EE9400] text-[#0E3124]', dot: '#EE9400', icon: 'sunrise' },
    { name: 'Lunch',     bg: 'bg-[#F4F9F6]', border: 'border-[#D9E8DE]', accent: 'text-[#2B4E35]', pill: 'bg-[#FFE39A] text-[#0E3124]', dot: '#98D460', icon: 'sun' },
    { name: 'Snacks',    bg: 'bg-[#F2F8FC]', border: 'border-[#D2E6F2]', accent: 'text-[#1D5F7F]', pill: 'bg-[#8ED8CF] text-[#0E3124]', dot: '#5BC0F8', icon: 'cookie' },
    { name: 'Dinner',    bg: 'bg-white ', border: 'border-[#EFE5CE] ', accent: 'text-[#0E3124] ', pill: 'bg-[#0E3124] text-[#EE9400]', dot: '#0E3124', icon: 'moon' },
  ];

  const mealTotals = mealMeta.map(mm => ({
    ...mm,
    kcal: Math.round(logs.filter(x => x.meal === mm.name).reduce((acc, x) => { const f = FOOD_MAP.get(x.foodId); return acc + (f ? f.kcal * x.grams / 100 : 0); }, 0))
  }));

  return `
  <div class="space-y-6 pb-8">

    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
      <div>
        <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF4D6] text-[#7A5508] text-[10px] font-extrabold uppercase tracking-wider mb-1.5">
          <i data-lucide="utensils" class="w-3.5 h-3.5"></i>Daily Meal Journal
        </div>
        <h1 class="font-display text-3xl sm:text-[34px] font-extrabold tracking-tight text-[#0E3124] ">
          My Nutrition
        </h1>
        <p class="text-sm text-[#6E7A82] mt-0.5">Balance portions, track micronutrients &amp; compare meal energy distribution</p>
      </div>
      <div class="flex items-center gap-2.5">
        <input type="date" aria-label="Date" value="${state.selectedDate}" onchange="if(this.value){state.selectedDate=this.value;saveState();renderApp();}" class="rounded-full px-4 py-2 border text-xs font-bold bg-white ">
        <button onclick="openAddMealModal('Dinner')" class="px-5 py-2.5 rounded-full bg-[#0E3124] hover:bg-[#164A36] text-[#EE9400] text-xs font-bold flex items-center gap-1.5 shadow-md transition-colors">
          <i data-lucide="plus" class="w-4 h-4"></i><span>Add Food</span>
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-12 gap-5">

      <div class="md:col-span-4 rounded-[28px] bg-white  border border-[#EFEAE0]  p-5 flex items-center justify-between gap-4 shadow-sm card-hover min-h-[168px]">
        <div class="space-y-1.5 min-w-0 flex-1">
          <div class="text-xs font-extrabold text-[#0E3124] ">Macro Targets</div>
          <div class="text-[11px] text-[#6E7A82] flex justify-between tabular-nums"><span>Protein</span><span class="text-[#8C6108]  font-bold">${Math.round(t.prot)}/${tgt.prot}g</span></div>
          <div class="text-[11px] text-[#6E7A82] flex justify-between tabular-nums"><span>Carbs</span><span class="text-[#1D5F7F]  font-bold">${Math.round(t.carb)}/${tgt.carb}g</span></div>
          <div class="text-[11px] text-[#6E7A82] flex justify-between tabular-nums"><span>Fats</span><span class="text-[#406B22]  font-bold">${Math.round(t.fat)}/${tgt.fat}g</span></div>
        </div>
        <div class="relative w-24 h-24 shrink-0 flex items-center justify-center">
          <svg viewBox="0 0 110 110" class="w-full h-full -rotate-90">
            <circle cx="55" cy="55" r="${ringR}" fill="none" stroke="#F4EFE3" stroke-width="11"/>
            <circle cx="55" cy="55" r="${ringR}" fill="none" stroke="#EE9400" stroke-width="11" stroke-linecap="round"
              stroke-dasharray="${ringCirc.toFixed(1)}" stroke-dashoffset="${ringOff}" class="ring-stroke"/>
          </svg>
          <span class="absolute text-xs font-extrabold text-[#0E3124]  tabular-nums">${calPct}%</span>
        </div>
      </div>

      <div class="md:col-span-4 rounded-[28px] bg-[#0E3124] text-white p-5 shadow-lg card-hover flex flex-col justify-between min-h-[168px]">
        <div class="flex items-center justify-between mb-2">
          <h3 class="font-display font-extrabold text-sm text-white">Micros &amp; Water</h3>
          <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/10 text-[#EE9400] tabular-nums">${logs.length} items</span>
        </div>
        <div class="space-y-2.5">
          <div>
            <div class="flex justify-between text-[11px] mb-1"><span class="text-[#B8C4CC]">Hydration</span><span class="font-bold text-white tabular-nums">${(l.waterMl/1000).toFixed(1)} / ${(tgt.waterMl/1000).toFixed(1)} L</span></div>
            <div class="h-1.5 rounded-full bg-white/10 overflow-hidden"><div class="h-full rounded-full bg-[#8ED8CF] anim-bar" style="width:${waterPct}%"></div></div>
          </div>
          <div>
            <div class="flex justify-between text-[11px] mb-1"><span class="text-[#B8C4CC]">Fiber</span><span class="font-bold text-white tabular-nums">${t.fiber.toFixed(1)} / 28 g</span></div>
            <div class="h-1.5 rounded-full bg-white/10 overflow-hidden"><div class="h-full rounded-full bg-[#FFE39A] anim-bar" style="width:${Math.min(100, Math.round(t.fiber/28*100))}%"></div></div>
          </div>
          <div>
            <div class="flex justify-between text-[11px] mb-1"><span class="text-[#B8C4CC]">Iron</span><span class="font-bold text-white tabular-nums">${t.iron.toFixed(1)} / 18 mg</span></div>
            <div class="h-1.5 rounded-full bg-white/10 overflow-hidden"><div class="h-full rounded-full bg-[#EE9400] anim-bar" style="width:${Math.min(100, Math.round(t.iron/18*100))}%"></div></div>
          </div>
        </div>
      </div>

      <div class="md:col-span-4 rounded-[28px] bg-gradient-to-br from-[#FFF1C4] via-[#FFE28A] to-[#FFD266] p-6 flex flex-col justify-between shadow-sm card-hover min-h-[168px]">
        <div class="flex items-center justify-between">
          <span class="px-3 py-1 rounded-full bg-white/85 text-[10px] font-extrabold text-[#6B4A08]">Energy Left</span>
          <span class="w-9 h-9 rounded-2xl bg-white/85 flex items-center justify-center"><i data-lucide="flame" class="w-4 h-4 text-[#9C6505]"></i></span>
        </div>
        <div class="mt-3">
          <div class="font-display text-3xl font-extrabold text-[#3B2A04] tabular-nums">${remKcal} <span class="text-sm font-bold text-[#6B4A08]">kcal</span></div>
          <p class="text-xs text-[#6B4A08] mt-1 tabular-nums">${Math.round(t.kcal)} eaten of ${tgt.kcal} goal</p>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div class="lg:col-span-8 space-y-4">
        ${mealMeta.map(mm => {
          const items = logs.filter(x => x.meal === mm.name);
          const mCal = Math.round(items.reduce((acc, x) => { const f = FOOD_MAP.get(x.foodId); return acc + (f ? f.kcal * x.grams / 100 : 0); }, 0));
          const sharePct = Math.min(100, Math.round((mCal / Math.max(tgt.kcal * 0.35, 1)) * 100));
          return `<div class="rounded-[26px] ${mm.bg} border ${mm.border} p-5 shadow-sm">
            <div class="flex items-center justify-between gap-3 mb-2.5">
              <div class="flex items-center gap-3">
                <div class="w-9 h-9 rounded-xl bg-white/85  flex items-center justify-center shadow-sm">
                  <i data-lucide="${mm.icon}" class="w-4 h-4 ${mm.accent}"></i>
                </div>
                <div>
                  <h2 class="font-display font-extrabold text-sm text-[#0E3124] ">${mm.name}</h2>
                  <span class="text-[11px] text-[#5A666E]  tabular-nums">${items.length} item${items.length!==1?'s':''} · ${mCal} kcal</span>
                </div>
              </div>
              <button onclick="openAddMealModal('${mm.name}')" class="px-3.5 py-1.5 rounded-full ${mm.pill} text-[11px] font-extrabold hover:scale-105 transition-transform shadow-sm">+ Add</button>
            </div>
            <div class="h-1 rounded-full bg-black/5  overflow-hidden mb-3">
              <div class="h-full rounded-full anim-bar" style="width:${sharePct}%; background:${mm.dot};"></div>
            </div>
            <div class="space-y-2">
              ${items.length === 0
                ? `<div class="text-xs text-[#6E7A82] border border-dashed border-black/15  rounded-2xl p-4 text-center bg-white/40 ">Nothing logged for ${mm.name.toLowerCase()} yet.</div>`
                : items.map(x => {
                  const f = FOOD_MAP.get(x.foodId); if (!f) return '';
                  const m = x.grams / 100;
                  return `<div class="flex items-center gap-3 p-2.5 rounded-2xl bg-white/90  border border-black/5  shadow-sm">
                    <div class="w-11 h-11 rounded-xl overflow-hidden shrink-0 cursor-pointer" onclick="openFoodModal('${f.id}')">${renderFoodMedia(f, 'w-full h-full', 'w-4 h-4')}</div>
                    <div class="min-w-0 flex-1">
                      <button onclick="openFoodModal('${f.id}')" class="text-xs font-extrabold text-[#0E3124]  truncate block w-full text-left hover:underline">${escapeHtml(f.name)}</button>
                      <div class="text-[10px] text-[#6E7A82] tabular-nums mt-0.5">${Math.round(f.kcal*m)} kcal · P:${(f.prot*m).toFixed(1)}g C:${(f.carb*m).toFixed(1)}g F:${(f.fat*m).toFixed(1)}g</div>
                    </div>
                    <input type="number" min="10" max="1000" step="5" value="${x.grams}" onchange="Service.updateLog('${x.uid}',{grams:Math.max(5,Number(this.value)||100)});showFluidToast({title:'Serving Updated',subtitle:'${escapeHtml(f.name)} → '+this.value+'g'});" class="w-14 px-1.5 py-1 rounded-xl border border-[#E8DABA]  bg-[#F6ECCF]  text-[11px] font-bold text-center tabular-nums">
                    <button onclick="Service.removeLog('${x.uid}');showFluidToast({title:'Entry Removed',subtitle:'Meal diary updated.',icon:'trash-2'});" class="w-8 h-8 rounded-full text-[#6E7A82] hover:text-[#A83824] hover:bg-[#FDEEEC] flex items-center justify-center transition-colors"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                  </div>`;
                }).join('')}
            </div>
          </div>`;
        }).join('')}
      </div>

      <div class="lg:col-span-4 rounded-[28px] bg-white  border border-[#EFEAE0]  p-6 shadow-sm space-y-4 lg:sticky lg:top-20">
        <div>
          <h3 class="font-display font-extrabold text-base text-[#0E3124] ">Meal Energy Split</h3>
          <p class="text-[11px] text-[#6E7A82]">Calories distributed across meals</p>
        </div>
        <div class="relative h-52"><canvas id="nutrDonut"></canvas></div>
        <div class="space-y-2.5 pt-2 border-t border-[#F1EFEA] ">
          ${mealTotals.map(m => {
            const pct = t.kcal > 0 ? Math.round((m.kcal / t.kcal) * 100) : 0;
            return `<div class="flex items-center justify-between text-xs">
              <span class="flex items-center gap-2 font-semibold text-[#0E3124] "><span class="w-2.5 h-2.5 rounded-full" style="background:${m.dot}"></span>${m.name}</span>
              <span class="font-bold text-[#0E3124]  tabular-nums">${m.kcal} kcal <span class="text-[10px] font-normal text-[#6E7A82]">(${pct}%)</span></span>
            </div>`;
          }).join('')}
        </div>
      </div>
    </div>
  </div>`;
}

function initNutritionChart() {
  const ctx = document.getElementById('nutrDonut');
  if (!ctx || typeof Chart === 'undefined') return;
  const logs = Service.dayLogs(state.selectedDate);
  const sum = (name) => Math.round(logs.filter(x => x.meal === name).reduce((acc, x) => { const f = FOOD_MAP.get(x.foodId); return acc + (f ? f.kcal * x.grams / 100 : 0); }, 0));
  const data = [sum('Breakfast'), sum('Lunch'), sum('Snacks'), sum('Dinner')];
  const hasData = data.some(v => v > 0);
  charts.push(new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Breakfast', 'Lunch', 'Snacks', 'Dinner'],
      datasets: [{
        data: hasData ? data : [1, 1, 1, 1],
        backgroundColor: ['#EE9400', '#98D460', '#5BC0F8', '#0E3124'],
        borderWidth: 0,
        hoverOffset: 6
      }]
    },
    options: { responsive: true, maintainAspectRatio: false, cutout: '66%', plugins: { legend: { display: false } } }
  }));
}

let reportViewMode = 'analyzed';
let showUploadPanel = false;
let pendingReportText = '';
let pendingReportFileName = '';

const LAB_RULES = [
  { name: 'Fasting Blood Glucose', rx: /(?:fasting\s*(?:blood\s*)?glucose|fbg|glucose)\s*[:=\-]?\s*([0-9]+(?:\.[0-9]+)?)/i, unit: 'mg/dL', low: 70, high: 99, range: '70–99' },
  { name: 'HbA1c', rx: /(?:hba1c|a1c)\s*[:=\-]?\s*([0-9]+(?:\.[0-9]+)?)/i, unit: '%', low: 4.0, high: 5.6, range: '4.0–5.6' },
  { name: 'Hemoglobin', rx: /(?:hemoglobin|haemoglobin|\bhb\b)\s*[:=\-]?\s*([0-9]+(?:\.[0-9]+)?)/i, unit: 'g/dL', low: 12.0, high: 15.5, range: '12.0–15.5' },
  { name: 'Ferritin', rx: /ferritin\s*[:=\-]?\s*([0-9]+(?:\.[0-9]+)?)/i, unit: 'ng/mL', low: 20, high: 200, range: '20–200' },
  { name: 'Total Cholesterol', rx: /(?:total\s*cholesterol|cholesterol)\s*[:=\-]?\s*([0-9]+(?:\.[0-9]+)?)/i, unit: 'mg/dL', low: 0, high: 199, range: '< 200' },
  { name: 'LDL Cholesterol', rx: /ldl(?:\s*cholesterol)?\s*[:=\-]?\s*([0-9]+(?:\.[0-9]+)?)/i, unit: 'mg/dL', low: 0, high: 99, range: '< 100' },
  { name: 'HDL Cholesterol', rx: /hdl(?:\s*cholesterol)?\s*[:=\-]?\s*([0-9]+(?:\.[0-9]+)?)/i, unit: 'mg/dL', low: 50, high: 999, range: '> 50' },
  { name: 'Triglycerides', rx: /triglycerides?\s*[:=\-]?\s*([0-9]+(?:\.[0-9]+)?)/i, unit: 'mg/dL', low: 0, high: 149, range: '< 150' },
  { name: 'Vitamin D (25-OH)', rx: /vitamin\s*d(?:\s*\(25-oh\))?\s*[:=\-]?\s*([0-9]+(?:\.[0-9]+)?)/i, unit: 'ng/mL', low: 30, high: 100, range: '30–100' },
  { name: 'Vitamin B12', rx: /(?:vitamin\s*b12|\bb12\b)\s*[:=\-]?\s*([0-9]+(?:\.[0-9]+)?)/i, unit: 'pg/mL', low: 200, high: 900, range: '200–900' },
  { name: 'Potassium', rx: /potassium\s*[:=\-]?\s*([0-9]+(?:\.[0-9]+)?)/i, unit: 'mEq/L', low: 3.5, high: 5.0, range: '3.5–5.0' },
  { name: 'Sodium', rx: /sodium\s*[:=\-]?\s*([0-9]+(?:\.[0-9]+)?)/i, unit: 'mEq/L', low: 136, high: 145, range: '136–145' },
  { name: 'Creatinine', rx: /creatinine\s*[:=\-]?\s*([0-9]+(?:\.[0-9]+)?)/i, unit: 'mg/dL', low: 0.6, high: 1.2, range: '0.6–1.2' },
  { name: 'Uric Acid', rx: /uric\s*acid\s*[:=\-]?\s*([0-9]+(?:\.[0-9]+)?)/i, unit: 'mg/dL', low: 2.4, high: 6.0, range: '2.4–6.0' },
  { name: 'TSH', rx: /\btsh\b\s*[:=\-]?\s*([0-9]+(?:\.[0-9]+)?)/i, unit: 'mIU/L', low: 0.4, high: 4.0, range: '0.4–4.0' },
];

function getReportRawText(rep) {
  if (rep.rawText && rep.rawText.trim()) return rep.rawText;
  const lines = [
    `LABORATORY REPORT — ${rep.title.toUpperCase()}`,
    `Facility: ${rep.lab}`,
    `Date: ${rep.date}`,
    `--------------------------------------------------`,
    ...rep.biomarkers.map(b => `${b.name.padEnd(26)} ${String(b.value)} ${b.unit}   (Ref: ${b.range})   [${b.status.toUpperCase()}]`),
    `--------------------------------------------------`,
    `Source: Demo lab record included for prototype walkthrough.`
  ];
  return lines.join('\n');
}

function extractBiomarkersFromText(text) {
  const found = [];
  for (const rule of LAB_RULES) {
    const m = text.match(rule.rx);
    if (!m) continue;
    const val = parseFloat(m[1]);
    if (!Number.isFinite(val)) continue;
    let status = 'Normal';
    let note = 'Within typical reference range.';
    if (val < rule.low) { status = 'Low'; note = 'Below typical reference range; review with clinician.'; }
    else if (val > rule.high) { status = 'High'; note = 'Above typical reference range; review with clinician.'; }
    found.push({ name: rule.name, value: val, unit: rule.unit, range: rule.range, status, note });
  }
  return found;
}

function getReportRagAnalysis(rep) {
  const flagged = rep.biomarkers.filter(b => b.status !== 'Normal');
  const queryTags = [];
  let scorer = () => 0;
  const checks = {
    glucose: flagged.some(b => /glucose|hba1c/i.test(b.name) && b.status === 'High'),
    iron: flagged.some(b => /hemoglobin|ferritin/i.test(b.name) && b.status === 'Low'),
    ldl: flagged.some(b => /ldl|cholesterol|triglyceride/i.test(b.name) && b.status === 'High'),
    vitD: flagged.some(b => /vitamin d/i.test(b.name) && b.status === 'Low'),
    b12: flagged.some(b => /b12/i.test(b.name) && b.status === 'Low'),
    sodium: flagged.some(b => /sodium/i.test(b.name) && b.status === 'High'),
  };
  if (checks.glucose) queryTags.push({ label: 'High Fiber / Lower Carb (Glucose/HbA1c)', cls: 'bg-[#EBF8DB] text-[#0E3124] border-[#8AC95A]/30  ' });
  if (checks.iron) queryTags.push({ label: 'Iron + Vitamin C Rich (Hemoglobin/Ferritin)', cls: 'bg-rose-50 text-rose-700 border-rose-200  ' });
  if (checks.ldl) queryTags.push({ label: 'Low Sat-Fat / High Fiber (LDL/Lipids)', cls: 'bg-amber-50 text-amber-700 border-amber-200  ' });
  if (checks.vitD) queryTags.push({ label: 'Vitamin D Sources (25-OH Vit D)', cls: 'bg-sky-50 text-sky-700 border-sky-200  ' });
  if (checks.b12) queryTags.push({ label: 'Vitamin B12 Sources', cls: 'bg-[#EBF8DB] text-[#0E3124] border-[#8AC95A]/30  ' });
  if (checks.sodium) queryTags.push({ label: 'Low Sodium Options', cls: 'bg-blue-50 text-blue-700 border-blue-200  ' });
  if (!queryTags.length) queryTags.push({ label: 'Balanced Daily Nutrition', cls: 'bg-[#EBF8DB] text-[#0E3124] border-[#8AC95A]/30  ' });

  const scored = FOODS.map(f => {
    const suit = evaluateSuitability(f, state.profile);
    if (suit.status === 'avoid') return { f, score: -999, reason: 'Avoided' };
    let score = suit.status === 'suitable' ? 2 : 0;
    const reasons = [];
    if (FOOD_IMAGES[f.id]) score += 1.2;
    if (checks.iron && (f.iron || 0) >= 2.0) { score += 3; reasons.push(`Iron ${f.iron}mg`); }
    if (checks.glucose && ((f.fiber || 0) >= 4 || (f.carb <= 15 && f.prot >= 10))) { score += 2.5; reasons.push(f.fiber >= 4 ? `Fiber ${f.fiber}g` : `Low carb ${f.carb}g`); }
    if (checks.ldl && (f.satFat === null || f.satFat <= 2.5) && ((f.fiber || 0) >= 3 || f.prot >= 12)) { score += 2; reasons.push('Heart-conscious macros'); }
    if (checks.vitD && (f.vitD || 0) >= 1.5) { score += 3.5; reasons.push(`Vit D ${f.vitD}µg`); }
    if (checks.b12 && (f.vitB12 || 0) >= 1.0) { score += 3; reasons.push(`B12 ${f.vitB12}µg`); }
    if (checks.sodium && f.sod !== null && f.sod <= 120) { score += 2; reasons.push(`Low sodium ${f.sod}mg`); }
    if (!reasons.length && f.prot >= 12) reasons.push(`Protein ${f.prot}g`);
    return { f, score, reason: reasons.slice(0, 2).join(' · ') || 'Balanced profile' };
  }).filter(x => x.score > 0).sort((a, b) => b.score - a.score);

  const summary = flagged.length
    ? `Extracted ${rep.biomarkers.length} biomarkers (${flagged.length} outside typical range: ${flagged.map(b => `${b.name} ${b.status}`).join(', ')}). Matched ${scored.length} supportive foods from your active CSV database using client-side RAG filtering.`
    : `All ${rep.biomarkers.length} extracted biomarkers are within typical reference ranges. Showing balanced foods from your active database that fit your profile.`;

  return { queryTags, suggestions: scored.slice(0, 8), summary, flaggedCount: flagged.length };
}

function handleReportFileUpload(input) {
  const file = input && input.files && input.files[0];
  if (!file) return;
  pendingReportFileName = file.name;
  const titleEl = document.getElementById('repUploadTitle');
  if (titleEl && !titleEl.value.trim()) titleEl.value = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ');
  const isTextLike = /\.(txt|csv|json|md|log)$/i.test(file.name) || (file.type && file.type.startsWith('text/'));
  if (isTextLike) {
    const reader = new FileReader();
    reader.onload = () => {
      pendingReportText = String(reader.result || '');
      const ta = document.getElementById('repUploadText');
      if (ta) ta.value = pendingReportText;
      toast(`Extracted text from ${file.name}`);
    };
    reader.readAsText(file);
  } else {
    toast(`Selected "${file.name}". Binary PDF OCR requires a backend — paste text below or load sample text to test AI extraction.`);
    const badge = document.getElementById('repFileLabel');
    if (badge) badge.textContent = `Selected: ${file.name} (paste report text below to extract biomarkers)`;
  }
  input.value = '';
}

function loadSampleReportText() {
  const sample = `Comprehensive Follow-Up Blood Panel\nLab: Dhaka MedLab Diagnostics\nDate: 2026-12-24\nFasting Blood Glucose: 108 mg/dL\nHbA1c: 5.9 %\nHemoglobin: 11.6 g/dL\nFerritin: 21 ng/mL\nLDL Cholesterol: 112 mg/dL\nHDL Cholesterol: 54 mg/dL\nVitamin D: 22 ng/mL\nVitamin B12: 310 pg/mL\nSodium: 141 mEq/L\nPotassium: 4.3 mEq/L`;
  const ta = document.getElementById('repUploadText');
  if (ta) ta.value = sample;
  const tEl = document.getElementById('repUploadTitle');
  if (tEl && !tEl.value.trim()) tEl.value = 'Follow-Up Blood Panel (Uploaded)';
  const lEl = document.getElementById('repUploadLab');
  if (lEl && !lEl.value.trim()) lEl.value = 'Dhaka MedLab Diagnostics';
  toast('Loaded sample report text — click Analyze & Save Report');
}

function submitNewReport() {
  const title = (document.getElementById('repUploadTitle')?.value || '').trim() || 'Uploaded Medical Report';
  const lab = (document.getElementById('repUploadLab')?.value || '').trim() || 'Self-Uploaded Report';
  const date = (document.getElementById('repUploadDate')?.value || '').trim() || '2026-12-24';
  const rawText = (document.getElementById('repUploadText')?.value || '').trim();
  if (!rawText) {
    toast('Paste report text or upload a text report first.');
    return;
  }
  let biomarkers = extractBiomarkersFromText(rawText);
  if (!biomarkers.length) {
    biomarkers = [{ name: 'General Report Text', value: 'Extracted', unit: '', range: 'N/A', status: 'Normal', note: 'No numeric lab keys matched automatically — original text preserved for review.' }];
  }
  const newRep = {
    id: 'rep_user_' + Date.now(),
    title, lab, date,
    fileName: pendingReportFileName || 'pasted-report.txt',
    userUploaded: true,
    rawText,
    biomarkers
  };
  state.reports.unshift(newRep);
  state.selectedReportId = newRep.id;
  reportViewMode = 'split';
  showUploadPanel = false;
  pendingReportText = '';
  pendingReportFileName = '';
  saveState();
  renderApp();
  toast(`Analyzed ${biomarkers.length} biomarkers & updated RAG food suggestions`);
}

function deleteUserReport(id) {
  if (state.reports.length <= 1) { toast('Keep at least one report in history.'); return; }
  state.reports = state.reports.filter(r => r.id !== id);
  state.selectedReportId = state.reports[0].id;
  saveState();
  renderApp();
  toast('Report removed from history');
}

function _biomarkerRangePos(valStr, rangeStr, status) {
  const num = parseFloat(String(valStr).replace(/[^0-9.\-]/g, ''));
  const parts = String(rangeStr).match(/[\d.]+/g);
  if (isNaN(num) || !parts || parts.length === 0) {
    return status === 'Low' ? 14 : status === 'High' ? 86 : 50;
  }
  let lo = 0, hi = 100;
  if (parts.length >= 2) {
    lo = parseFloat(parts[0]);
    hi = parseFloat(parts[1]);
  } else {
    const bound = parseFloat(parts[0]);
    lo = String(rangeStr).includes('>') ? bound : 0;
    hi = String(rangeStr).includes('<') ? bound : bound * 1.5;
  }
  if (hi <= lo) hi = lo + 10;
  const span = hi - lo;
  const pct = ((num - (lo - 0.5 * span)) / (2 * span)) * 100;
  return Math.max(4, Math.min(96, Math.round(pct)));
}

function renderReports() {
  const rep = state.reports.find(r => r.id === state.selectedReportId) || state.reports[0];
  const rag = getReportRagAnalysis(rep);
  const rawText = getReportRawText(rep);

  const totalM = rep.biomarkers.length || 1;
  const normalCnt = rep.biomarkers.filter(b => b.status === 'Normal').length;
  const lowCnt = rep.biomarkers.filter(b => b.status === 'Low').length;
  const highCnt = rep.biomarkers.filter(b => b.status === 'High').length;
  const flaggedCnt = lowCnt + highCnt;
  const scorePct = Math.round((normalCnt / totalM) * 100);
  const normPct = Math.round((normalCnt / totalM) * 100);
  const lowPct = Math.round((lowCnt / totalM) * 100);
  const highPct = Math.round((highCnt / totalM) * 100);

  const rRing = 44, rCirc = 2 * Math.PI * rRing;
  const rOff = (rCirc * (1 - Math.max(0.08, scorePct / 100))).toFixed(1);

  return `
  <div class="space-y-6 pb-8">

    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
      <div>
        <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DCF0FA] text-[#1D5F7F] text-[10px] font-extrabold uppercase tracking-wider mb-1.5">
          <i data-lucide="shield-check" class="w-3.5 h-3.5"></i>Lab &amp; RAG Intelligence
        </div>
        <h1 class="font-display text-3xl sm:text-[34px] font-extrabold tracking-tight text-[#0E3124]  flex items-center gap-2.5">
          Medical Report Center
        </h1>
        <p class="text-sm text-[#6E7A82]  mt-0.5">Visual biomarker ranges, historical lab comparison &amp; tailored food matches</p>
      </div>
      <button onclick="showUploadPanel=!showUploadPanel;renderApp();" class="px-5 py-2.5 rounded-full ${showUploadPanel ? 'bg-white  text-[#0E3124]  border border-[#EDE2C8] ' : 'bg-[#1D5F7F] hover:bg-[#164C66] text-white'} text-xs font-bold flex items-center gap-2 shadow-md transition-all self-start sm:self-auto">
        <i data-lucide="${showUploadPanel ? 'x' : 'upload'}" class="w-4 h-4"></i>
        <span>${showUploadPanel ? 'Close Uploader' : 'Upload Report'}</span>
      </button>
    </div>

    ${renderRxCard()}

    <div role="note" class="dev-note"><b>Under development.</b> The medical image analyzer is not implemented yet. Scans and report photos cannot be analyzed.</div>

    <div class="rounded-[28px] bg-white  border border-[#CFE6F2]  p-6 shadow-sm ${showUploadPanel ? '' : 'hidden'}">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
        <div>
          <h2 class="font-display font-extrabold text-base text-[#0E3124]  flex items-center gap-2">
            <span class="w-8 h-8 rounded-xl bg-[#DCF0FA] text-[#1D5F7F] flex items-center justify-center"><i data-lucide="file-up" class="w-4 h-4"></i></span>
            Upload &amp; Analyze New Report
          </h2>
          <p class="text-xs text-[#6E7A82] mt-1">Extracts lab text client-side, stores original + analyzed views, and finds matching foods.</p>
        </div>
        <button onclick="loadSampleReportText()" class="px-3.5 py-1.5 rounded-full bg-[#DCF0FA] hover:bg-[#C6E7F8] text-[#1D5F7F] text-xs font-bold self-start sm:self-auto transition-colors">Load Sample Lab Text</button>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
        <input id="repUploadTitle" type="text" placeholder="Report title (e.g. Annual Blood Panel)" class="px-4 py-2.5 rounded-2xl border border-[#DCE8EE]  bg-[#F4F8FA]  text-xs font-medium outline-none focus:ring-2 focus:ring-[#8ED8CF]">
        <input id="repUploadLab" type="text" placeholder="Lab / Hospital name" class="px-4 py-2.5 rounded-2xl border border-[#DCE8EE]  bg-[#F4F8FA]  text-xs font-medium outline-none focus:ring-2 focus:ring-[#8ED8CF]">
        <input id="repUploadDate" type="date" value="2026-12-24" class="px-4 py-2.5 rounded-2xl border border-[#DCE8EE]  bg-[#F4F8FA]  text-xs font-medium outline-none focus:ring-2 focus:ring-[#8ED8CF]">
      </div>
      <div class="flex flex-wrap items-center gap-3 mb-3">
        <label class="px-4 py-2 rounded-full border border-dashed border-[#5DB4DE] bg-[#EDF7FC] text-[#1D5F7F] text-xs font-bold cursor-pointer hover:bg-[#DCF0FA] flex items-center gap-1.5 transition-colors">
          <i data-lucide="paperclip" class="w-3.5 h-3.5"></i>Choose File (.txt, .pdf)
          <input type="file" accept=".txt,.md,.pdf" class="hidden" onchange="handleReportFileUpload(this)">
        </label>
        <span id="repFileLabel" class="text-[11px] text-[#6E7A82]">Text files extract automatically. For scanned PDFs, paste text below.</span>
      </div>
      <textarea id="repUploadText" rows="5" placeholder="Paste your lab report text here..." class="w-full p-4 rounded-2xl border border-[#DCE8EE]  bg-[#F4F8FA]  text-xs font-mono outline-none focus:ring-2 focus:ring-[#8ED8CF]"></textarea>
      <div class="flex items-center justify-end gap-2 mt-4">
        <button onclick="showUploadPanel=false;renderApp();" class="px-4 py-2 rounded-full text-xs font-semibold text-[#6E7A82] hover:bg-[#F8F0DC]">Cancel</button>
        <button onclick="submitNewReport()" class="px-5 py-2.5 rounded-full bg-[#1D5F7F] hover:bg-[#164C66] text-white text-xs font-bold flex items-center gap-1.5 shadow-md"><span class="ai-orb">${LP_MASCOT}</span>Extract, Analyze &amp; Save</button>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-12 gap-5">

      <div class="md:col-span-3 rounded-[28px] bg-white  border border-[#E5ECF0]  p-5 flex items-center justify-between gap-3 shadow-sm card-hover min-h-[168px]">
        <div class="min-w-0">
          <div class="text-[11px] font-semibold text-[#6E7A82]">Health Index</div>
          <div class="font-display text-3xl font-extrabold text-[#0E3124]  mt-1 tabular-nums">${scorePct}%</div>
          <p class="text-[11px] text-[#1D5F7F]  mt-1 font-bold">${normalCnt} of ${rep.biomarkers.length} in range</p>
        </div>
        <div class="relative w-24 h-24 shrink-0 flex items-center justify-center">
          <svg viewBox="0 0 110 110" class="w-full h-full -rotate-90">
            <circle cx="55" cy="55" r="${rRing}" fill="none" stroke="#EDF3F7" stroke-width="11"/>
            <circle cx="55" cy="55" r="${rRing}" fill="none" stroke="#5BC0F8" stroke-width="11" stroke-linecap="round"
              stroke-dasharray="${rCirc.toFixed(1)}" stroke-dashoffset="${rOff}" class="ring-stroke"/>
          </svg>
          <span class="absolute text-xs font-extrabold text-[#0E3124]  tabular-nums">${normalCnt}/${rep.biomarkers.length}</span>
        </div>
      </div>

      <div class="md:col-span-4 rounded-[28px] bg-[#0E3124] text-white p-5 shadow-lg card-hover flex flex-col justify-between min-h-[168px]">
        <div class="flex items-center justify-between mb-2">
          <h3 class="font-display font-extrabold text-sm text-white">Marker Status</h3>
          <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/10 text-[#8ED8CF]">${state.reports.length} records</span>
        </div>
        <div class="space-y-2.5">
          <div class="flex items-center gap-3">
            <span class="w-9 h-7 rounded-lg bg-[#8ED8CF] text-[#0E3124] flex items-center justify-center text-xs font-extrabold shrink-0 tabular-nums">${normalCnt}</span>
            <div class="flex-1 min-w-0">
              <div class="flex justify-between text-[11px] mb-1"><span class="text-[#B8C4CC]">Normal</span><span class="font-bold text-white tabular-nums">${normPct}%</span></div>
              <div class="h-1.5 rounded-full bg-white/10 overflow-hidden"><div class="h-full rounded-full bg-[#8ED8CF] anim-bar" style="width:${normPct}%"></div></div>
            </div>
          </div>
          <div class="flex items-center gap-3">
            <span class="w-9 h-7 rounded-lg bg-[#EE9400] text-[#0E3124] flex items-center justify-center text-xs font-extrabold shrink-0 tabular-nums">${lowCnt}</span>
            <div class="flex-1 min-w-0">
              <div class="flex justify-between text-[11px] mb-1"><span class="text-[#B8C4CC]">Low</span><span class="font-bold text-white tabular-nums">${lowPct}%</span></div>
              <div class="h-1.5 rounded-full bg-white/10 overflow-hidden"><div class="h-full rounded-full bg-[#EE9400] anim-bar" style="width:${lowPct}%"></div></div>
            </div>
          </div>
          <div class="flex items-center gap-3">
            <span class="w-9 h-7 rounded-lg bg-[#F5A89F] text-[#5B1810] flex items-center justify-center text-xs font-extrabold shrink-0 tabular-nums">${highCnt}</span>
            <div class="flex-1 min-w-0">
              <div class="flex justify-between text-[11px] mb-1"><span class="text-[#B8C4CC]">High</span><span class="font-bold text-white tabular-nums">${highPct}%</span></div>
              <div class="h-1.5 rounded-full bg-white/10 overflow-hidden"><div class="h-full rounded-full bg-[#F5A89F] anim-bar" style="width:${highPct}%"></div></div>
            </div>
          </div>
        </div>
      </div>

      <div class="md:col-span-5 relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#DCF0FA] via-[#CBE9F8] to-[#B7E1F6] p-6 flex flex-col justify-between shadow-sm card-hover min-h-[168px]">
        <div class="flex items-start justify-between gap-3">
          <div class="min-w-0">
            <span class="px-2.5 py-0.5 rounded-full bg-white/85 text-[10px] font-bold text-[#1D5F7F]">Selected Lab Panel</span>
            <h2 class="font-display text-xl font-extrabold text-[#163647] leading-snug mt-2 line-clamp-1">${escapeHtml(rep.title)}</h2>
            <p class="text-xs text-[#2B5D77] mt-0.5 truncate">${escapeHtml(rep.lab)} · ${rep.date}</p>
          </div>
          <div class="w-11 h-11 rounded-2xl bg-white/90 flex items-center justify-center shrink-0 shadow-sm">
            <i data-lucide="file-heart" class="w-5 h-5 text-[#1D5F7F]"></i>
          </div>
        </div>
        <div class="flex items-center justify-between gap-2 mt-4">
          <div class="flex items-center gap-2 text-[11px] font-bold text-[#163647]">
            <span class="px-2.5 py-1 rounded-full bg-white/80 tabular-nums">${rep.biomarkers.length} Markers</span>
            <span class="px-2.5 py-1 rounded-full bg-[#EE9400] text-[#0E3124] tabular-nums">${flaggedCnt} Flagged</span>
          </div>
          <button onclick="document.getElementById('reportFoodsSection')?.scrollIntoView({behavior:'smooth'})" title="Jump to Food Matches" class="w-10 h-10 rounded-full bg-[#1D5F7F] text-white shadow flex items-center justify-center hover:scale-105 transition-transform shrink-0">
            <i data-lucide="arrow-down" class="w-4 h-4"></i>
          </button>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-12 gap-5">
      <div class="md:col-span-4 rounded-[28px] bg-[#FFF8E6]  border border-[#F5E0A3]  p-5 shadow-sm flex flex-col justify-between">
        <div>
          <h3 class="font-display font-extrabold text-sm text-[#4F3907] ">Status Distribution</h3>
          <p class="text-[11px] text-[#7D6120] ">Active report proportion</p>
        </div>
        <div class="relative h-44 my-2"><canvas id="repDonut"></canvas></div>
        <div class="flex items-center justify-around text-[10px] font-bold text-[#4F3907] ">
          <span class="flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full bg-[#5BC0F8]"></span>Normal (${normalCnt})</span>
          <span class="flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full bg-[#EE9400]"></span>Low (${lowCnt})</span>
          <span class="flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full bg-[#E87A6D]"></span>High (${highCnt})</span>
        </div>
      </div>

      <div class="md:col-span-8 rounded-[28px] bg-white  border border-[#E5ECF0]  p-5 shadow-sm">
        <div class="flex items-center justify-between mb-1">
          <h3 class="font-display font-extrabold text-sm text-[#0E3124] ">Historical Biomarker Trend</h3>
          <span class="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#DCF0FA] text-[#1D5F7F]">3 Lab Visits</span>
        </div>
        <p class="text-[11px] text-[#6E7A82] mb-3">HbA1c (%) &amp; Hemoglobin (g/dL) over time</p>
        <div class="relative h-52"><canvas id="repChart"></canvas></div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">

      <div class="lg:col-span-8 rounded-[28px] bg-white  border border-[#E5ECF0]  p-5 sm:p-6 shadow-sm space-y-5 min-w-0">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="min-w-0">
            <h2 class="font-display font-extrabold text-lg text-[#0E3124]  truncate">Biomarker Range Analysis</h2>
            <p class="text-xs text-[#6E7A82] truncate">${escapeHtml(rep.title)} · ${rep.date}</p>
          </div>
          <div class="p-1 rounded-full bg-[#EEF4F7]  flex gap-1 self-start shrink-0">
            ${[['analyzed','Range Bars'],['original','Original Text'],['split','Side-by-Side']].map(([k,lbl]) =>
              `<button onclick="reportViewMode='${k}';renderApp();" class="px-3.5 py-1.5 rounded-full text-[11px] font-bold transition-all whitespace-nowrap ${reportViewMode===k ? 'bg-[#1D5F7F] text-white shadow-sm' : 'text-[#5A6D78] hover:text-[#0E3124] '}">${lbl}</button>`
            ).join('')}
          </div>
        </div>

        <div class="p-4 rounded-2xl bg-[#EDF7FC]  border border-[#C3E3F5]  space-y-2">
          <div class="flex items-center gap-1.5 text-xs font-extrabold text-[#1D5F7F] "><span class="ai-orb">${LP_MASCOT}</span>AI Text Extract &amp; RAG Summary</div>
          <p class="text-xs text-[#223F4F]  leading-relaxed">${escapeHtml(rag.summary)}</p>
          <div class="flex flex-wrap gap-1.5 pt-0.5">
            ${rag.queryTags.map(t => `<span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${t.cls}">${escapeHtml(t.label)}</span>`).join('')}
          </div>
        </div>

        <div class="grid grid-cols-1 ${reportViewMode==='split' ? 'xl:grid-cols-2' : ''} gap-4">
          ${reportViewMode !== 'original' ? `
            <div class="grid grid-cols-1 ${reportViewMode==='split' ? '' : 'sm:grid-cols-2'} gap-3 min-w-0">
              ${rep.biomarkers.map(b => {
                const pos = _biomarkerRangePos(b.value, b.range, b.status);
                const dotColor = b.status === 'Normal' ? '#2596CE' : b.status === 'High' ? '#D95B4B' : '#E3A417';
                const badgeCls = b.status === 'Normal'
                  ? 'bg-[#DCF0FA] text-[#1D5F7F]  '
                  : b.status === 'High'
                    ? 'bg-[#FDEEEC] text-[#A83824]  '
                    : 'bg-[#FFF4D6] text-[#6B4A08]  ';
                return `<div class="p-3.5 rounded-2xl bg-[#FEFAF0]  border border-[#E5EEF2] ">
                  <div class="flex items-start justify-between gap-2 mb-2.5">
                    <div class="min-w-0">
                      <div class="font-display font-bold text-xs text-[#0E3124]  truncate">${escapeHtml(b.name)}</div>
                      <div class="text-[10px] text-[#6E7A82]">Ref: ${escapeHtml(b.range)}</div>
                    </div>
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${badgeCls}">${b.status}</span>
                  </div>
                  <div class="font-display font-extrabold text-base text-[#0E3124]  tabular-nums mb-2">${escapeHtml(b.value)} <span class="text-[10px] font-medium text-[#6E7A82]">${escapeHtml(b.unit)}</span></div>
                  <div class="relative h-2 rounded-full overflow-hidden flex bg-[#EBF1F4]">
                    <div class="w-1/4 h-full bg-[#FFE29A]"></div>
                    <div class="w-1/2 h-full bg-[#A8DCF7]"></div>
                    <div class="w-1/4 h-full bg-[#F7BDB5]"></div>
                    <span class="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-white shadow border-[2.5px]" style="left:${pos}%; border-color:${dotColor};"></span>
                  </div>
                </div>`;
              }).join('')}
            </div>` : ''}

          ${reportViewMode !== 'analyzed' ? `
            <div class="min-w-0">
              <div class="flex items-center justify-between mb-2">
                <span class="text-[10px] font-extrabold uppercase tracking-wider text-[#6E7A82]">Original Extracted Text</span>
                <span class="text-[10px] text-[#6E7A82]">Source verbatim</span>
              </div>
              <pre class="p-4 rounded-2xl bg-[#163647] text-[#CBE9F8] text-[11px] font-mono leading-relaxed overflow-x-auto max-h-[420px] whitespace-pre-wrap">${escapeHtml(rawText)}</pre>
            </div>` : ''}
        </div>
      </div>

      <div class="lg:col-span-4 rounded-[28px] bg-white  border border-[#E5ECF0]  p-5 shadow-sm space-y-3">
        <div class="flex items-center justify-between px-1">
          <h2 class="font-display font-extrabold text-sm text-[#0E3124]  flex items-center gap-1.5">
            <i data-lucide="history" class="w-4 h-4 text-[#1D5F7F]"></i>Past History
          </h2>
          <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#DCF0FA] text-[#1D5F7F]">${state.reports.length}</span>
        </div>
        <div class="space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
          ${state.reports.map(r => {
            const active = r.id === rep.id;
            const flagCnt = r.biomarkers.filter(b => b.status !== 'Normal').length;
            return `<div onclick="state.selectedReportId='${r.id}';renderApp();" class="p-4 rounded-2xl border cursor-pointer transition-all ${active ? 'bg-[#1D5F7F] text-white border-[#1D5F7F] shadow-md' : 'bg-[#FEFAF0]  border-[#E5EEF2]  hover:border-[#5BC0F8]'}">
              <div class="flex items-start justify-between gap-2">
                <div class="min-w-0">
                  <div class="text-xs font-extrabold truncate">${escapeHtml(r.title)}</div>
                  <div class="text-[10px] ${active ? 'text-[#CBE9F8]' : 'text-[#6E7A82]'} truncate mt-0.5">${escapeHtml(r.lab)} · ${r.date}</div>
                </div>
                ${r.userUploaded ? `<button onclick="event.stopPropagation();deleteUserReport('${r.id}');" title="Delete report" class="p-1 rounded-lg ${active ? 'hover:bg-white/15 text-[#CBE9F8]' : 'hover:bg-[#FDEEEC] text-[#6E7A82] hover:text-[#A83824]'}"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>` : ''}
              </div>
              <div class="flex items-center gap-1.5 mt-3 text-[10px] font-bold">
                <span class="px-2 py-0.5 rounded-full ${active ? 'bg-white/15 text-white' : 'bg-white  text-[#0E3124]  border border-[#EDE2C8] '}">${r.biomarkers.length} markers</span>
                ${flagCnt ? `<span class="px-2 py-0.5 rounded-full ${active ? 'bg-[#EE9400] text-[#0E3124]' : 'bg-[#FFF4D6] text-[#6B4A08]'}">${flagCnt} flagged</span>` : `<span class="px-2 py-0.5 rounded-full ${active ? 'bg-[#FFE39A] text-[#0E3124]' : 'bg-[#FFF0C2] text-[#2F470E]'}">All normal</span>`}
              </div>
            </div>`;
          }).join('')}
        </div>
      </div>
    </div>

    <div id="reportFoodsSection" class="rounded-[28px] bg-white  border border-[#E5ECF0]  p-6 shadow-sm space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 class="font-display font-extrabold text-lg text-[#0E3124]  flex items-center gap-2">
            <i data-lucide="utensils-crossed" class="w-4 h-4 text-[#1D5F7F]"></i>Dietary Matches for This Report
          </h2>
          <p class="text-xs text-[#6E7A82] mt-0.5">Targeted foods linked to your flagged lab markers — tap any row to open the full dossier.</p>
        </div>
        <button onclick="goView('explore')" class="px-4 py-2 rounded-full bg-[#DCF0FA] hover:bg-[#C6E7F8] text-[#1D5F7F] text-xs font-bold self-start sm:self-auto whitespace-nowrap transition-colors">All ${FOODS.length} Foods →</button>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        ${rag.suggestions.map(({ f, reason }) => {
          const ai = generateAiSuggestion(f, state.profile);
          return `<button onclick="openFoodModal('${escapeHtml(f.id)}')" class="w-full text-left p-3 rounded-2xl bg-[#FEFAF0]  border border-[#E5EEF2]  hover:border-[#5BC0F8] hover:shadow-md flex items-center gap-3.5 transition-all group">
            <div class="w-16 h-16 rounded-2xl overflow-hidden shrink-0 border border-[#E5EEF2] ">
              ${renderFoodMedia(f, 'w-full h-full', 'w-6 h-6')}
            </div>
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2">
                <h3 class="font-display font-bold text-sm text-[#0E3124]  truncate">${escapeHtml(f.name)}</h3>

              </div>
              ${aiSlot(ai.label + ': ' + reason, 'report')}
              <div class="text-[11px] text-[#6E7A82] mt-1 tabular-nums">${Math.round(f.kcal)} kcal · ${f.prot}g P · ${f.carb}g C · ${f.fat}g F</div>
            </div>
            <span class="w-9 h-9 rounded-full bg-white  border border-[#DCE8EE]  flex items-center justify-center shrink-0 group-hover:bg-[#1D5F7F] group-hover:text-white transition-colors">
              <i data-lucide="arrow-right" class="w-4 h-4"></i>
            </span>
          </button>`;
        }).join('')}
      </div>
      <p class="text-[10px] text-[#6E7A82]">Informational only — nutrition does not replace prescribed medical care or normalize laboratory results on its own.</p>
    </div>
  </div>`;
}

function initReportChart() {
  if (typeof Chart === 'undefined') return;
  const ctx = document.getElementById('repChart');
  if (ctx) {
    charts.push(new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Dec 2025','Jun 2026','Dec 2026'],
        datasets: [
          { label: 'HbA1c (%)', data: [6.4,6.3,6.1], borderColor: '#2596CE', backgroundColor: 'rgba(91,192,248,0.16)', fill: true, tension: 0.4, yAxisID: 'y', borderWidth: 2.5, pointRadius: 4, pointBackgroundColor: '#FFFFFF', pointBorderColor: '#2596CE', pointBorderWidth: 2.5 },
          { label: 'Hemoglobin (g/dL)', data: [10.7,10.9,11.4], borderColor: '#E8A317', backgroundColor: 'rgba(255,200,71,0.10)', fill: false, tension: 0.4, yAxisID: 'y1', borderWidth: 2.5, pointRadius: 4, pointBackgroundColor: '#FFFFFF', pointBorderColor: '#E8A317', pointBorderWidth: 2.5 },
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom', labels: { color: '#5A6D78', usePointStyle: true, boxWidth: 8, font: { size: 11 } } } },
        scales: {
          x: { grid: { display: false }, ticks: { color: '#6E7A82', font: { size: 10 } } },
          y: { position: 'left', min: 5.5, max: 6.8, grid: { color: 'rgba(14,49,36,0.06)' }, ticks: { color: '#1D5F7F', font: { size: 10 } } },
          y1: { position: 'right', min: 10, max: 12.2, grid: { drawOnChartArea: false }, ticks: { color: '#B07B10', font: { size: 10 } } }
        }
      }
    }));
  }

  const dctx = document.getElementById('repDonut');
  if (dctx) {
    const rep = state.reports.find(r => r.id === state.selectedReportId) || state.reports[0];
    const normalCnt = rep.biomarkers.filter(b => b.status === 'Normal').length;
    const lowCnt = rep.biomarkers.filter(b => b.status === 'Low').length;
    const highCnt = rep.biomarkers.filter(b => b.status === 'High').length;
    charts.push(new Chart(dctx, {
      type: 'doughnut',
      data: {
        labels: ['Normal', 'Low', 'High'],
        datasets: [{
          data: [normalCnt, lowCnt, highCnt],
          backgroundColor: ['#5BC0F8', '#EE9400', '#E87A6D'],
          borderWidth: 0,
          hoverOffset: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '66%',
        plugins: { legend: { display: false } }
      }
    }));
  }
}

function renderInsights() {
  const period = state.analyticsPeriod || 'weekly';
  const sector = state.analyticsSector || 'all';
  const s = Service.analytics(period);
  const tgt = state.profile.targets;
  const showSec = (key) => sector === 'all' || sector === key;
  const sectors = [
    { id: 'all', label: 'All Sectors', icon: 'layout-grid' },
    { id: 'nutrients', label: 'Nutrients', icon: 'utensils' },
    { id: 'sleep', label: 'Sleep', icon: 'moon-star' },
    { id: 'workout', label: 'Workout', icon: 'flame' },
    { id: 'hydration', label: 'Hydration', icon: 'droplets' },
    { id: 'vitals', label: 'Vitals & Balance', icon: 'activity' },
  ];
  const avgPctKcal = Math.round((s.avgKcal / Math.max(1, tgt.kcal)) * 100);
  const avgPctWater = Math.round((s.avgWater / Math.max(1, tgt.waterMl)) * 100);
  const wtUnit = state.profile.units.weight || 'kg';
  const latestWt = wtUnit === 'lb' ? (s.weight[s.weight.length - 1] * 2.20462).toFixed(1) : s.weight[s.weight.length - 1].toFixed(1);
  const startWt = wtUnit === 'lb' ? (s.weight[0] * 2.20462).toFixed(1) : s.weight[0].toFixed(1);
  const wtDelta = +(latestWt - startWt).toFixed(1);

  return `
  <div class="space-y-5">

    <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
      <div>
        <div class="flex items-center gap-2 mb-1">
          <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#FFF0C2] text-[#0E3124]  ">
            <span class="w-1.5 h-1.5 rounded-full bg-[#4D9E21] animate-pulse"></span>
            Live Dynamic Charts
          </span>
          <span class="text-[11px] font-semibold text-[#6E7A82] ">${s.titleTag}</span>
        </div>
        <h1 class="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0E3124] ">Health &amp; Activity Reports</h1>
      </div>

      <div class="flex flex-wrap items-center gap-2">

        <div class="seg-3d rounded-full p-1 bg-[#F3EAD2]  border border-[#E8DABA]  inline-flex items-center gap-1">
          ${['daily','weekly','monthly'].map(per => `
            <button onclick="setAnalyticsPeriod('${per}')" class="px-4 py-1.5 rounded-full text-xs font-bold capitalize transition-all ${period===per ? 'btn-3d bg-[#0E3124] text-[#FFE39A]  ' : 'text-[#5A666E]  hover:text-[#0E3124] '}">${per}</button>
          `).join('')}
        </div>
        <button onclick="exportAnalyticsSummary()" class="px-3.5 py-2 rounded-full text-xs font-bold bg-white  text-[#0E3124]  border border-[#E8DABA]  hover:bg-[#F8F0DC]  flex items-center gap-1.5 card-3d" title="Copy Snapshot">
          <i data-lucide="share-2" class="w-3.5 h-3.5"></i>
          <span class="hidden sm:inline">Snapshot</span>
        </button>
      </div>
    </div>

    <div class="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
      <div class="tilt-3d card-3d rounded-[26px] bg-white  border border-[#EFE5CE]  p-4 flex flex-col justify-between min-h-[128px]">
        <div class="flex items-center justify-between">
          <span class="w-9 h-9 rounded-2xl bg-[#FFF4D6]  text-[#B45309]  flex items-center justify-center"><i data-lucide="flame" class="w-4 h-4"></i></span>
          <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FFF4D6] text-[#B45309]  ">${avgPctKcal}% goal</span>
        </div>
        <div class="mt-3">
          <div class="text-[11px] font-semibold text-[#6E7A82] ">Avg Intake</div>
          <div class="font-display text-2xl font-extrabold text-[#0E3124]  tabular-nums">${s.avgKcal} <span class="text-xs font-bold text-[#6E7A82]">kcal</span></div>
        </div>
      </div>

      <div class="tilt-3d hero-3d-dark rounded-[26px] bg-[#0E3124] text-white border border-white/10 p-4 flex flex-col justify-between min-h-[128px]">
        <div class="flex items-center justify-between">
          <span class="w-9 h-9 rounded-2xl bg-white/12 text-[#C4B5FD] flex items-center justify-center"><i data-lucide="moon-star" class="w-4 h-4"></i></span>
          <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/12 text-[#C4B5FD]">${s.avgSleepQuality}% quality</span>
        </div>
        <div class="mt-3">
          <div class="text-[11px] font-semibold text-white/65">Avg Sleep</div>
          <div class="font-display text-2xl font-extrabold text-white tabular-nums">${s.avgSleep} <span class="text-xs font-bold text-white/60">hrs</span></div>
        </div>
      </div>

      <div class="tilt-3d hero-3d-lime rounded-[26px] bg-[#FFF0C2]  border border-[#C7E6A3]  p-4 flex flex-col justify-between min-h-[128px]">
        <div class="flex items-center justify-between">
          <span class="w-9 h-9 rounded-2xl bg-[#0E3124] text-[#FFE39A] flex items-center justify-center"><i data-lucide="dumbbell" class="w-4 h-4"></i></span>
          <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/70  text-[#0E3124] ">${s.totalWorkoutMin} min</span>
        </div>
        <div class="mt-3">
          <div class="text-[11px] font-semibold text-[#3B4E2A] ">Workout Burn</div>
          <div class="font-display text-2xl font-extrabold text-[#0E3124]  tabular-nums">${s.avgBurn} <span class="text-xs font-bold text-[#3B4E2A] ">kcal/d</span></div>
        </div>
      </div>

      <div class="tilt-3d hero-3d-sky rounded-[26px] bg-[#DCF0FA]  border border-[#B2DCF1]  p-4 flex flex-col justify-between min-h-[128px]">
        <div class="flex items-center justify-between">
          <span class="w-9 h-9 rounded-2xl bg-[#0284C7] text-white flex items-center justify-center"><i data-lucide="droplets" class="w-4 h-4"></i></span>
          <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/75  text-[#0369A1] ">Meds ${s.avgMeds}%</span>
        </div>
        <div class="mt-3">
          <div class="text-[11px] font-semibold text-[#23546E] ">Hydration (${avgPctWater}%)</div>
          <div class="font-display text-2xl font-extrabold text-[#0F2A38]  tabular-nums">${s.avgWater} <span class="text-xs font-bold text-[#23546E] ">mL</span></div>
        </div>
      </div>
    </div>

    <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
      <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
        ${sectors.map(sec => `
          <button onclick="setAnalyticsSector('${sec.id}')" class="px-3 py-1.5 rounded-full text-[11px] font-bold whitespace-nowrap shrink-0 flex items-center gap-1.5 border transition-all ${sector===sec.id ? 'btn-3d bg-[#0E3124] text-[#FFE39A] border-transparent  ' : 'bg-white/90  text-[#5A666E]  border-[#E1E8E3]  hover:text-[#0E3124] '}">
            <i data-lucide="${sec.icon}" class="w-3.5 h-3.5"></i>
            <span>${sec.label}</span>
          </button>
        `).join('')}
      </div>
      <div class="text-[11px] text-[#4C5961]  bg-white/80  border border-[#E2EAE4]  rounded-full px-3.5 py-1.5 shrink-0">${md(s.summary)}</div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">

      ${showSec('nutrients') ? `
      <div class="tilt-3d card-3d ${sector==='all'?'lg:col-span-8':'lg:col-span-12'} rounded-[28px] bg-white  border border-[#EFE5CE]  p-5">
        <div class="flex items-start justify-between gap-2 mb-3">
          <div>
            <h3 class="font-display font-extrabold text-sm sm:text-base text-[#0E3124] ">Energy Balance &amp; Target Curve</h3>
            <p class="text-[11px] text-[#6E7A82]">Calories consumed vs. active workout burn (${period})</p>
          </div>
          <span class="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#FFF0C2] text-[#2F5212]  ">Target ${tgt.kcal} kcal</span>
        </div>
        <div class="relative h-64 sm:h-72"><canvas id="cKcal"></canvas></div>
      </div>` : ''}

      ${showSec('vitals') ? `
      <div class="tilt-3d card-3d ${sector==='all'?'lg:col-span-4':'lg:col-span-6'} rounded-[28px] bg-white  border border-[#EFE5CE]  p-5">
        <div class="mb-2">
          <h3 class="font-display font-extrabold text-sm sm:text-base text-[#0E3124] ">6-Sector Balance</h3>
          <p class="text-[11px] text-[#6E7A82]">Current % vs. optimal target</p>
        </div>
        <div class="relative h-64 sm:h-72"><canvas id="cRadar"></canvas></div>
      </div>` : ''}

      ${showSec('sleep') ? `
      <div class="tilt-3d hero-3d-dark lg:col-span-6 rounded-[28px] bg-[#0E3124] text-white border border-white/10 p-5">
        <div class="flex items-start justify-between gap-2 mb-3">
          <div>
            <h3 class="font-display font-extrabold text-sm sm:text-base text-white">Sleep Stages &amp; Quality</h3>
            <p class="text-[11px] text-white/60">Deep, REM, Light duration + recovery score curve</p>
          </div>
          <span class="text-[10px] font-bold px-2.5 py-1 rounded-full bg-violet-500/25 text-violet-200">${s.avgSleep}h avg</span>
        </div>
        <div class="relative h-64"><canvas id="cSleep"></canvas></div>
      </div>` : ''}

      ${showSec('workout') ? `
      <div class="tilt-3d card-3d lg:col-span-6 rounded-[28px] bg-white  border border-[#EFE5CE]  p-5">
        <div class="flex items-start justify-between gap-2 mb-3">
          <div>
            <h3 class="font-display font-extrabold text-sm sm:text-base text-[#0E3124] ">Workout Burn &amp; Duration</h3>
            <p class="text-[11px] text-[#6E7A82]">Active calories (kcal) paired with active minutes</p>
          </div>
          <span class="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#FFF4D6] text-[#B45309]  ">${s.totalWorkoutMin} min total</span>
        </div>
        <div class="relative h-64"><canvas id="cWorkout"></canvas></div>
      </div>` : ''}

      ${showSec('nutrients') ? `
      <div class="tilt-3d card-3d lg:col-span-6 rounded-[28px] bg-white  border border-[#EFE5CE]  p-5">
        <div class="flex items-start justify-between gap-2 mb-3">
          <div>
            <h3 class="font-display font-extrabold text-sm sm:text-base text-[#0E3124] ">Macronutrients &amp; Fiber</h3>
            <p class="text-[11px] text-[#6E7A82]">Protein, Carbs, Fat, and Fiber distribution (g)</p>
          </div>
          <span class="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#FFF0C2] text-[#2F5212]  ">${s.avgProt}g protein</span>
        </div>
        <div class="relative h-64"><canvas id="cMacro"></canvas></div>
      </div>` : ''}

      ${showSec('hydration') ? `
      <div class="tilt-3d hero-3d-sky lg:col-span-6 rounded-[28px] bg-gradient-to-br from-[#F0F9FF] to-[#DCF0FA]   border border-[#BCE0F2]  p-5">
        <div class="flex items-start justify-between gap-2 mb-3">
          <div>
            <h3 class="font-display font-extrabold text-sm sm:text-base text-[#0F2A38] ">Hydration &amp; Daily Target</h3>
            <p class="text-[11px] text-[#2E5D75] ">Water intake (mL) vs. ${tgt.waterMl} mL goal</p>
          </div>
          <span class="text-[10px] font-bold px-2.5 py-1 rounded-full bg-white/80  text-[#0369A1] ">${Math.round(s.avgWater/250)} cups avg</span>
        </div>
        <div class="relative h-64"><canvas id="cWater"></canvas></div>
      </div>` : ''}

      ${showSec('vitals') ? `
      <div class="tilt-3d card-3d lg:col-span-12 rounded-[28px] bg-white  border border-[#EFE5CE]  p-5">
        <div class="flex items-start justify-between gap-2 mb-3">
          <div>
            <h3 class="font-display font-extrabold text-sm sm:text-base text-[#0E3124] ">Steps &amp; Body Weight Trend (${wtUnit})</h3>
            <p class="text-[11px] text-[#6E7A82]">Daily movement paired with weight trajectory (${wtDelta > 0 ? '+' : ''}${wtDelta} ${wtUnit} across period)</p>
          </div>
          <span class="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#F5EDD9]  text-[#0E3124] ">${s.avgSteps.toLocaleString()} steps/d</span>
        </div>
        <div class="relative h-64"><canvas id="cSteps"></canvas></div>
      </div>` : ''}

    </div>

    <div class="text-[10px] text-[#6E7A82]  px-1">
      Demo trend baselines blend with your live logged meals, workouts, water, sleep, and medications. Informational only — not a substitute for clinical care.
    </div>
  </div>`;
}

function initAnalyticsCharts() {
  if (typeof Chart === 'undefined') return;
  const s = Service.analytics(state.analyticsPeriod || 'weekly');
    const gridCol = 'rgba(14,49,36,0.06)';
  const tickCol = '#64748B';
  const ttOpts = {
    backgroundColor: 'rgba(14,49,36,0.94)',
    titleColor: '#FFE39A',
    bodyColor: '#F8FAFC',
    borderColor: 'rgba(255,227,154,0.28)',
    borderWidth: 1,
    padding: 10,
    cornerRadius: 12,
    displayColors: true,
    boxPadding: 4
  };
  const baseAnim = { duration: 750, easing: 'easeOutQuart' };
  const makeGrad = (ctx, cTop, cBot) => {
    const g = ctx.createLinearGradient(0, 0, 0, 260);
    g.addColorStop(0, cTop);
    g.addColorStop(1, cBot);
    return g;
  };

  const elKcal = document.getElementById('cKcal');
  if (elKcal) {
    const ctx = elKcal.getContext('2d');
    const gKcal = makeGrad(ctx, 'rgba(138,201,90,0.42)', 'rgba(138,201,90,0.02)');
    charts.push(new Chart(elKcal, {
      data: {
        labels: s.labels,
        datasets: [
          { type: 'line', label: 'Intake (kcal)', data: s.kcal, borderColor: '#5DA630', backgroundColor: gKcal, fill: true, tension: 0.42, borderWidth: 3, pointRadius: 4, pointHoverRadius: 7, pointBackgroundColor: '#fff', pointBorderColor: '#5DA630', pointBorderWidth: 2.5 },
          { type: 'bar', label: 'Active Burn (kcal)', data: s.burn, backgroundColor: '#EE9400', borderRadius: 8, barPercentage: 0.45 },
          { type: 'line', label: 'Daily Target', data: s.labels.map(() => s.targetKcal), borderColor: 'rgba(14,49,36,0.35)', borderDash: [6, 5], borderWidth: 1.5, pointRadius: 0, fill: false }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false, animation: baseAnim,
        interaction: { mode: 'index', intersect: false },
        plugins: { legend: { position: 'bottom', labels: { color: tickCol, usePointStyle: true, boxWidth: 8, padding: 14, font: { size: 11, weight: '600' } } }, tooltip: ttOpts },
        scales: { x: { grid: { display: false }, ticks: { color: tickCol, font: { size: 11, weight: '600' } } }, y: { grid: { color: gridCol }, ticks: { color: tickCol, font: { size: 10 } } } }
      }
    }));
  }

  const elRadar = document.getElementById('cRadar');
  if (elRadar) {
    charts.push(new Chart(elRadar, {
      type: 'radar',
      data: {
        labels: ['Protein', 'Sleep', 'Workout', 'Water', 'Steps', 'Meds'],
        datasets: [
          { label: 'Your Period', data: s.radarScores, backgroundColor: 'rgba(138,201,90,0.30)', borderColor: '#5DA630', borderWidth: 2.5, pointBackgroundColor: '#0E3124', pointBorderColor: '#FFE39A', pointRadius: 4 },
          { label: 'Goal (100%)', data: [100,100,100,100,100,100], backgroundColor: 'rgba(143,211,244,0.06)', borderColor: 'rgba(143,211,244,0.65)', borderDash: [4,4], borderWidth: 1.5, pointRadius: 0 }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false, animation: baseAnim,
        plugins: { legend: { position: 'bottom', labels: { color: tickCol, usePointStyle: true, boxWidth: 8, font: { size: 10, weight: '600' } } }, tooltip: ttOpts },
        scales: { r: { suggestedMin: 0, suggestedMax: 110, angleLines: { color: gridCol }, grid: { color: gridCol }, pointLabels: { color: tickCol, font: { size: 11, weight: '700' } }, ticks: { display: false } } }
      }
    }));
  }

  const elSleep = document.getElementById('cSleep');
  if (elSleep) {
    charts.push(new Chart(elSleep, {
      data: {
        labels: s.sleepLabels,
        datasets: [
          { type: 'bar', label: 'Deep (h)', data: s.sleepDeep, backgroundColor: '#7C3AED', stack: 'sleep', borderRadius: 4 },
          { type: 'bar', label: 'REM (h)', data: s.sleepRem, backgroundColor: '#38BDF8', stack: 'sleep', borderRadius: 4 },
          { type: 'bar', label: 'Light (h)', data: s.sleepLight, backgroundColor: 'rgba(255,227,154,0.75)', stack: 'sleep', borderRadius: 6 },
          { type: 'line', label: 'Quality %', data: s.sleepQuality, yAxisID: 'y1', borderColor: '#EE9400', backgroundColor: '#EE9400', tension: 0.4, borderWidth: 2.5, pointRadius: 3.5 }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false, animation: baseAnim,
        interaction: { mode: 'index', intersect: false },
        plugins: { legend: { position: 'bottom', labels: { color: 'rgba(255,255,255,0.78)', usePointStyle: true, boxWidth: 8, font: { size: 10, weight: '600' } } }, tooltip: ttOpts },
        scales: {
          x: { stacked: true, grid: { display: false }, ticks: { color: 'rgba(255,255,255,0.68)', font: { size: 11 } } },
          y: { stacked: true, position: 'left', grid: { color: 'rgba(255,255,255,0.09)' }, ticks: { color: 'rgba(255,255,255,0.6)' } },
          y1: { position: 'right', min: 50, max: 100, grid: { drawOnChartArea: false }, ticks: { color: '#EE9400', font: { size: 10 } } }
        }
      }
    }));
  }

  const elWorkout = document.getElementById('cWorkout');
  if (elWorkout) {
    const ctxW = elWorkout.getContext('2d');
    const gW = makeGrad(ctxW, 'rgba(249,115,22,0.88)', 'rgba(255,200,71,0.52)');
    charts.push(new Chart(elWorkout, {
      data: {
        labels: s.labels,
        datasets: [
          { type: 'bar', label: 'Burn (kcal)', data: s.burn, backgroundColor: gW, borderRadius: 10, barPercentage: 0.56, yAxisID: 'y' },
          { type: 'line', label: 'Minutes', data: s.workoutMin, borderColor: '#0E3124', tension: 0.42, borderWidth: 2.5, pointRadius: 4, pointBackgroundColor: '#FFE39A', pointBorderColor: '#0E3124', pointBorderWidth: 2, yAxisID: 'y1' }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false, animation: baseAnim,
        interaction: { mode: 'index', intersect: false },
        plugins: { legend: { position: 'bottom', labels: { color: tickCol, usePointStyle: true, boxWidth: 8, font: { size: 11, weight: '600' } } }, tooltip: ttOpts },
        scales: {
          x: { grid: { display: false }, ticks: { color: tickCol, font: { size: 11 } } },
          y: { position: 'left', grid: { color: gridCol }, ticks: { color: tickCol } },
          y1: { position: 'right', grid: { drawOnChartArea: false }, ticks: { color: tickCol } }
        }
      }
    }));
  }

  const elMacro = document.getElementById('cMacro');
  if (elMacro) {
    charts.push(new Chart(elMacro, {
      type: 'bar',
      data: {
        labels: s.labels,
        datasets: [
          { label: 'Protein (g)', data: s.prot, backgroundColor: '#5DA630', borderRadius: 6 },
          { label: 'Carbs (g)', data: s.carb, backgroundColor: '#38BDF8', borderRadius: 6 },
          { label: 'Fat (g)', data: s.fat, backgroundColor: '#F59E0B', borderRadius: 6 },
          { label: 'Fiber (g)', data: s.fiber, backgroundColor: '#8B5CF6', borderRadius: 6 }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false, animation: baseAnim,
        interaction: { mode: 'index', intersect: false },
        plugins: { legend: { position: 'bottom', labels: { color: tickCol, usePointStyle: true, boxWidth: 8, font: { size: 11, weight: '600' } } }, tooltip: ttOpts },
        scales: { x: { grid: { display: false }, ticks: { color: tickCol, font: { size: 11 } } }, y: { grid: { color: gridCol }, ticks: { color: tickCol } } }
      }
    }));
  }

  const elWater = document.getElementById('cWater');
  if (elWater) {
    const ctxWat = elWater.getContext('2d');
    const gWat = makeGrad(ctxWat, 'rgba(2,132,199,0.88)', 'rgba(125,211,252,0.45)');
    charts.push(new Chart(elWater, {
      data: {
        labels: s.labels,
        datasets: [
          { type: 'bar', label: 'Water (mL)', data: s.water, backgroundColor: gWat, borderRadius: 10, barPercentage: 0.56 },
          { type: 'line', label: 'Goal (mL)', data: s.labels.map(() => s.targetWater), borderColor: '#0369A1', borderDash: [6, 5], borderWidth: 2, pointRadius: 0, fill: false }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false, animation: baseAnim,
        interaction: { mode: 'index', intersect: false },
        plugins: { legend: { position: 'bottom', labels: { color: '#23546E', usePointStyle: true, boxWidth: 8, font: { size: 11, weight: '600' } } }, tooltip: ttOpts },
        scales: { x: { grid: { display: false }, ticks: { color: '#23546E', font: { size: 11 } } }, y: { grid: { color: 'rgba(3,105,161,0.10)' }, ticks: { color: '#23546E' } } }
      }
    }));
  }

  const elSteps = document.getElementById('cSteps');
  if (elSteps) {
    const wt = state.profile.units.weight === 'lb' ? s.weight.map(x => +(x * 2.20462).toFixed(1)) : s.weight;
    const ctxSt = elSteps.getContext('2d');
    const gSt = makeGrad(ctxSt, 'rgba(13,148,136,0.75)', 'rgba(13,148,136,0.22)');
    charts.push(new Chart(elSteps, {
      data: {
        labels: s.labels,
        datasets: [
          { type: 'bar', label: 'Steps', data: s.steps, backgroundColor: gSt, borderRadius: 10, barPercentage: 0.5, yAxisID: 'y' },
          { type: 'line', label: 'Weight (' + (state.profile.units.weight || 'kg') + ')', data: wt, borderColor: '#0E3124', borderWidth: 3, pointRadius: 4.5, pointBackgroundColor: '#EE9400', pointBorderColor: '#0E3124', pointBorderWidth: 2, tension: 0.35, yAxisID: 'y1' }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false, animation: baseAnim,
        interaction: { mode: 'index', intersect: false },
        plugins: { legend: { position: 'bottom', labels: { color: tickCol, usePointStyle: true, boxWidth: 8, font: { size: 11, weight: '600' } } }, tooltip: ttOpts },
        scales: {
          x: { grid: { display: false }, ticks: { color: tickCol, font: { size: 11 } } },
          y: { position: 'left', grid: { color: gridCol }, ticks: { color: tickCol } },
          y1: { position: 'right', grid: { drawOnChartArea: false }, ticks: { color: tickCol } }
        }
      }
    }));
  }
}

const AI_THREADS_KEY = 'nutriva_ai_threads_v1';
let aiDrawerOpen = false;
let aiExpanded = false;
let aiStatusText = '';
let aiStatusTimer = null;
let aiShowHistoryMobile = false;

const AI_WAIT_MESSAGES = [
  'Reading your full health profile and body metrics...',
  'Checking your active medical conditions & goals...',
  'Scanning listed allergies and food intolerances...',
  'Reviewing current medications for nutrient timing notes...',
  'Fetching your loaded food database records...',
  'Searching vector DB embeddings for semantic matches...',
  'Cross-referencing your latest medical report biomarkers...',
  'Calculating today\'s remaining calories and macros...',
  'Filtering out allergen-conflicting food items...',
  'Ranking top candidate foods by micronutrient density...',
  'Checking iron, fiber, sugar, and sodium thresholds...',
  'Evaluating glycemic balance for your profile...',
  'Matching realistic serving sizes to your daily goal...',
  'Running RAG retrieval across food health tags...',
  'Comparing nutrient values per 100g serving...',
  'Checking progress toward your daily protein target...',
  'Reviewing historical lab report trend directions...',
  'Syncing lifestyle context (water, steps, sleep, weight)...',
  'Building bar chart visualization dataset...',
  'Formatting structured comparison table...',
  'Validating food suitability badges against safety rules...',
  'Generating practical serving and pairing suggestions...',
  'Synthesizing personalized profile-aware explanation...',
  'Finalizing interactive visual response...',
];

function createWelcomeMessage() {
  const name = (state && state.profile && state.profile.name) ? state.profile.name : 'there';
  return {
    id: 'ai_welcome',
    role: 'ai',
    ts: new Date().toISOString(),
    text: `Hi ${name}! I'm **Pushtibondhu AI**, connected live to your full health profile, medical reports, daily meal log, and loaded food database. Ask me anything — I can present results with **tables, bar charts, and clickable food cards**.`,
    kpis: [],
    table: null,
    barChart: null,
    foodIds: ['M00347', 'M00578', 'M00400']
  };
}

function loadAiThreads() {
  try {
    const raw = localStorage.getItem(AI_THREADS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) return parsed;
    }
  } catch (e) {}
  return [{
    id: 'thr_' + Date.now(),
    title: 'Welcome & Profile Overview',
    updatedAt: new Date().toISOString(),
    messages: [createWelcomeMessage()]
  }];
}

let aiThreads = loadAiThreads();
let activeThreadId = aiThreads[0].id;

function saveAiThreads() {
  try { localStorage.setItem(AI_THREADS_KEY, JSON.stringify(aiThreads)); } catch (e) {}
}

function getActiveThread() {
  let t = aiThreads.find(x => x.id === activeThreadId);
  if (!t) {
    if (!aiThreads.length) {
      aiThreads = [{ id: 'thr_' + Date.now(), title: 'New Conversation', updatedAt: new Date().toISOString(), messages: [createWelcomeMessage()] }];
    }
    t = aiThreads[0];
    activeThreadId = t.id;
  }
  return t;
}

function newAiThread() {
  if (aiThinking) return;
  const thr = { id: 'thr_' + Date.now(), title: 'New Conversation', updatedAt: new Date().toISOString(), messages: [createWelcomeMessage()] };
  aiThreads.unshift(thr);
  activeThreadId = thr.id;
  aiShowHistoryMobile = false;
  saveAiThreads();
  refreshFloatingAi();
}

function selectAiThread(id) {
  if (aiThinking) return;
  activeThreadId = id;
  aiShowHistoryMobile = false;
  refreshFloatingAi();
}

function deleteAiThread(id) {
  if (aiThinking) return;
  aiThreads = aiThreads.filter(t => t.id !== id);
  if (!aiThreads.length) {
    aiThreads.push({ id: 'thr_' + Date.now(), title: 'New Conversation', updatedAt: new Date().toISOString(), messages: [createWelcomeMessage()] });
  }
  if (activeThreadId === id) activeThreadId = aiThreads[0].id;
  saveAiThreads();
  refreshFloatingAi();
  toast('Deleted conversation from history');
}

function toggleFloatingAi(force) {
  aiDrawerOpen = (typeof force === 'boolean') ? force : !aiDrawerOpen;
  const ov = document.getElementById('floatingAiOverlay');
  if (ov) {
    ov.classList.toggle('hidden', !aiDrawerOpen);
    if (aiDrawerOpen) {
      refreshFloatingAi();
      setTimeout(() => {
        const s = document.getElementById('floatChatScroll');
        if (s) s.scrollTop = s.scrollHeight;
        const inp = document.getElementById('floatChatIn');
        if (inp) inp.focus();
      }, 60);
    }
  } else {
    renderApp();
  }
}

function refreshFloatingAi() {
  const page = document.getElementById('aiPagePanel');
  const panel = page || document.getElementById('floatingAiPanel');
  if (!panel) return;
  if (!page) panel.className = `${aiThinking ? 'ai-glow-thinking' : ''} ${aiExpanded ? 'w-full h-[96vh] max-w-6xl mx-auto' : 'w-full sm:w-[min(94vw,900px)] h-[90vh] sm:h-[min(85vh,680px)]'} bg-white  border border-slate-200/90  rounded-t-3xl sm:rounded-3xl shadow-float overflow-hidden flex flex-col modal-in`;
  panel.innerHTML = renderFloatingAiInner();
  lucide.createIcons();
  const sc = document.getElementById('floatChatScroll');
  if (sc) sc.scrollTop = sc.scrollHeight;
}

function renderAiBarChart(chart) {
  if (!chart || !chart.bars || !chart.bars.length) return '';
  const maxVal = Math.max(...chart.bars.map(b => Math.max(b.max || b.value || 0, 1)));
  return `<div class="p-3.5 rounded-2xl bg-white  border border-slate-200/80  space-y-2.5">
    <div class="flex items-center justify-between">
      <div class="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5"><i data-lucide="bar-chart-3" class="w-3.5 h-3.5 text-[#164A36]"></i>${escapeHtml(chart.title || 'Visual Comparison')}</div>
      ${chart.unit ? `<span class="text-[10px] font-semibold text-slate-400">${escapeHtml(chart.unit)}</span>` : ''}
    </div>
    <div class="space-y-2">
      ${chart.bars.map(b => {
        const pct = Math.min(100, Math.round((Math.max(0, b.value) / (b.max || maxVal)) * 100));
        return `<div class="space-y-0.5">
          <div class="flex items-center justify-between text-[11px] gap-2">
            <span class="font-semibold text-slate-700  truncate">${escapeHtml(b.label)}</span>
            <span class="font-bold tabular-nums text-slate-900  shrink-0">${escapeHtml(b.display || b.value)}${b.sub ? ` <span class="text-[10px] font-normal text-slate-400">${escapeHtml(b.sub)}</span>` : ''}</span>
          </div>
          <div class="h-2 rounded-full bg-slate-100  overflow-hidden">
            <div class="h-full rounded-full transition-all duration-700 ${b.color || 'bg-[#8AC95A]'}" style="width:${pct}%"></div>
          </div>
        </div>`;
      }).join('')}
    </div>
  </div>`;
}

function renderAiTable(tbl) {
  if (!tbl || !tbl.headers || !tbl.rows || !tbl.rows.length) return '';
  return `<div class="rounded-2xl border border-slate-200/80  bg-white  overflow-x-auto">
    <table class="w-full text-left text-[11px]">
      <thead class="bg-slate-50  text-[10px] uppercase text-slate-500 border-b border-slate-200 ">
        <tr>${tbl.headers.map(h => `<th class="px-3 py-2 font-bold whitespace-nowrap">${escapeHtml(h)}</th>`).join('')}</tr>
      </thead>
      <tbody class="divide-y divide-slate-100 ">
        ${tbl.rows.map(row => `<tr>${row.map((cell, ci) => `<td class="px-3 py-2 ${ci===0?'font-semibold text-slate-800 ':'text-slate-600  tabular-nums'} whitespace-nowrap">${escapeHtml(cell)}</td>`).join('')}</tr>`).join('')}
      </tbody>
    </table>
  </div>`;
}

function renderFloatingAiInner() {
  const thr = getActiveThread();
  const p = state.profile;
  const quickPrompts = [
    'Show my full profile summary',
    'Top iron-rich foods for me',
    'Today\'s calories & macro chart',
    'Analyze my latest blood report',
    'High-protein safe foods',
    'My lifestyle progress',
    'Plan my breakfast', 'Suggest a light dinner', 'Low-sugar snack ideas', 'Calcium-rich foods',
    'High-fibre foods for me', 'What should I avoid?', 'My medication list', 'Water intake today',
    'How did I sleep?', 'My step progress', 'My BMI and weight', 'Heart-friendly foods'
  ];

  return `

  <div class="px-4 py-3 border-b border-slate-200/80  flex items-center justify-between gap-2 bg-gradient-to-r from-emerald-500/8 via-white to-violet-500/8    shrink-0">
    <div class="flex items-center gap-2.5 min-w-0">
      <button onclick="aiShowHistoryMobile=!aiShowHistoryMobile;refreshFloatingAi();" class="md:hidden w-8 h-8 rounded-xl border border-slate-200  flex items-center justify-center"><i data-lucide="history" class="w-4 h-4"></i></button>
      <div class="w-9 h-9 rounded-xl ai-orb-btn flex items-center justify-center shrink-0 ${aiThinking ? 'animate-pulse' : ''}"><span class="ai-orb">${LP_MASCOT}</span></div>
      <div class="min-w-0">
        <div class="font-display font-extrabold text-sm leading-none flex items-center gap-2">
          <span>Pushtibondhu AI</span>
          ${aiThinking ? `<span class="px-2 py-0.5 rounded-full bg-[#DCF2C0] text-[#0E3124]   text-[9px] font-bold animate-pulse">Thinking…</span>` : `<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-[#0E3124]   text-[9px] font-bold">Profile Linked</span>`}
        </div>
        <div class="text-[11px] text-slate-500 truncate mt-0.5">${escapeHtml(p.name)} · ${p.conditions.length} conditions · ${p.allergies.length} allergies · ${FOODS.length} foods</div>
      </div>
    </div>
    <div class="flex items-center gap-1.5 shrink-0">
      <button onclick="aiExpanded=!aiExpanded;refreshFloatingAi();" title="${aiExpanded?'Compact':'Expand'}" class="hidden sm:flex w-8 h-8 rounded-xl hover:bg-slate-100  items-center justify-center text-slate-500"><i data-lucide="${aiExpanded?'minimize-2':'maximize-2'}" class="w-4 h-4"></i></button>
      <button onclick="toggleFloatingAi(false)" title="Close" class="w-8 h-8 rounded-xl hover:bg-rose-50  hover:text-rose-600 flex items-center justify-center text-slate-500"><i data-lucide="x" class="w-4 h-4"></i></button>
    </div>
  </div>

  <div class="flex-1 flex min-h-0 overflow-hidden relative">

    <aside class="${aiShowHistoryMobile ? 'flex absolute inset-y-0 left-0 z-20 w-64 shadow-xl' : 'hidden md:flex md:w-56'} flex-col bg-slate-50  border-r border-slate-200/80  shrink-0">
      <div class="p-3 border-b border-slate-200/70 ">
        <button onclick="newAiThread()" class="w-full py-2 rounded-xl bg-navy-900  text-white text-xs font-bold flex items-center justify-center gap-1.5 hover:opacity-95"><i data-lucide="plus" class="w-3.5 h-3.5"></i>New Chat</button>
      </div>
      <div class="flex-1 overflow-y-auto p-2 space-y-1">
        <div class="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">Chat History (${aiThreads.length})</div>
        ${aiThreads.map(t => {
          const active = t.id === thr.id;
          return `<div onclick="selectAiThread('${t.id}')" class="group flex items-center gap-1.5 px-2.5 py-2 rounded-xl cursor-pointer transition-colors ${active ? 'bg-white  shadow-sm border border-[#8AC95A]/60/70 ' : 'hover:bg-slate-200/50  border border-transparent'}">
            <i data-lucide="message-square" class="w-3.5 h-3.5 shrink-0 ${active?'text-[#164A36]':'text-slate-400'}"></i>
            <span class="text-[11px] font-semibold truncate flex-1 ${active?'text-navy-900 ':'text-slate-600 '}">${escapeHtml(t.title)}</span>
            <button onclick="event.stopPropagation();deleteAiThread('${t.id}');" title="Delete chat" class="p-1 rounded-lg opacity-70 sm:opacity-0 group-hover:opacity-100 hover:bg-rose-50 hover:text-rose-600 text-slate-400 transition-opacity"><i data-lucide="trash-2" class="w-3 h-3"></i></button>
          </div>`;
        }).join('')}
      </div>
    </aside>

    <div class="flex-1 flex flex-col min-w-0 bg-white ">
      <div role="note" class="dev-note"><b>Under development.</b> The AI chatbot is not implemented yet. Replies are pre-written and are not medical advice.</div>
      <div id="floatChatScroll" class="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
        ${thr.messages.length < 2 ? `<div class="ai-starters">${[['🥗','Plan my breakfast'],['🩸','Analyze my latest blood report'],['⌚','Show my smartwatch data'],['😴','Tips to sleep better']].map(x => `<button onclick="sendChat('${x[1]}')"><span>${x[0]}</span>${x[1]}</button>`).join('')}</div>` : ''}
        ${thr.messages.map(m => {
          if (m.role === 'user') {
            return `<div class="flex justify-end"><div class="max-w-[82%] px-4 py-2.5 rounded-2xl rounded-tr-sm bg-navy-900  text-white text-xs sm:text-sm shadow-sm">${escapeHtml(m.text)}</div></div>`;
          }
          const fcards = (m.foodIds || []).map(id => FOOD_MAP.get(id)).filter(Boolean);
          return `<div class="flex items-start gap-2.5">
            <div class="w-7 h-7 rounded-xl bg-gradient-to-br from-[#8AC95A] to-[#C05AF7] flex items-center justify-center shrink-0 mt-0.5"><span class="ai-orb">${LP_MASCOT}</span></div>
            <div class="flex-1 min-w-0 max-w-[92%] space-y-2.5">
              <div class="px-4 py-3 rounded-2xl rounded-tl-sm bg-slate-50  border border-slate-100  text-xs sm:text-sm leading-relaxed ${m.fresh ? 'typing-msg' : ''}" data-mid="${m.id}">${md(m.text)}</div>
              ${(m.kpis && m.kpis.length) ? `<div class="grid grid-cols-2 sm:grid-cols-4 gap-2">${m.kpis.map(k => `<div class="p-2.5 rounded-xl bg-white  border border-slate-200/80 "><div class="text-[9px] font-bold uppercase text-slate-400">${escapeHtml(k.label)}</div><div class="font-display text-sm font-extrabold tabular-nums mt-0.5 ${k.cls||''}">${escapeHtml(k.value)}</div></div>`).join('')}</div>` : ''}
              ${m.barChart ? renderAiBarChart(m.barChart) : ''}
              ${m.table ? renderAiTable(m.table) : ''}
              ${fcards.length ? `<div class="grid grid-cols-1 sm:grid-cols-3 gap-2">${fcards.map(f => {
                const s = evaluateSuitability(f, p);
                return `<button onclick="openFoodModal('${escapeHtml(f.id)}')" class="text-left p-2 rounded-2xl border border-slate-200  bg-white  flex items-center gap-2 hover:border-[#8AC95A] transition-colors">
                  <div class="w-10 h-10 rounded-lg overflow-hidden shrink-0">${renderFoodMedia(f,'w-full h-full','w-4 h-4')}</div>
                  <div class="min-w-0 flex-1"><div class="text-[11px] font-bold truncate">${escapeHtml(f.name)}</div><span class="text-[9px] font-bold px-1.5 py-0.5 rounded-full ${s.badge}">${s.label}</span></div>
                </button>`;
              }).join('')}</div>` : ''}
            </div>
          </div>`;
        }).join('')}

        ${aiThinking ? `<div class="flex items-start gap-2.5">
          <div class="w-7 h-7 rounded-xl ai-orb-btn flex items-center justify-center shrink-0 animate-spin" style="animation-duration:4s"><span class="ai-orb">${LP_MASCOT}</span></div>
          <div class="flex-1 max-w-md p-3.5 rounded-2xl rounded-tl-sm bg-gradient-to-r from-[#FFF0E9] to-[#F4F0FF]   border border-[#8AC95A]/45/70  space-y-2 ai-glow-thinking">
            <div class="flex items-center gap-2">
              <span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>
              <span id="aiLiveStatus" class="text-[11px] font-bold text-[#0E3124]  truncate">${escapeHtml(aiStatusText || AI_WAIT_MESSAGES[0])}</span>
            </div>
            <div class="h-1 rounded-full overflow-hidden bg-slate-200/70 "><div class="h-full w-full ai-shimmer-bar"></div></div>
          </div>
        </div>` : ''}
      </div>

      <div class="px-4 pb-2 flex gap-1.5 overflow-x-auto no-scrollbar shrink-0">
        ${quickPrompts.map(qp => `<button onclick="sendChat('${escapeHtml(qp).replace(/'/g,"\\'")}')" ${aiThinking?'disabled':''} class="px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap bg-slate-100  hover:bg-[#EBF8DB] hover:text-[#0E3124] disabled:opacity-50 transition-colors">${escapeHtml(qp)}</button>`).join('')}
      </div>

      <form onsubmit="event.preventDefault();const i=document.getElementById('floatChatIn');sendChat(i.value);i.value='';" class="p-3 border-t border-slate-200  flex gap-2 shrink-0">
        <input id="floatChatIn" ${aiThinking?'disabled':''} placeholder="Ask about your profile, lab report, or any food..." class="flex-1 px-4 py-2.5 rounded-xl bg-slate-100  text-xs sm:text-sm outline-none focus:ring-2 focus:ring-violet-500/40 disabled:opacity-60">
        <button ${aiThinking?'disabled':''} class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#8AC95A] to-[#7465E8] text-white text-xs font-bold hover:opacity-95 disabled:opacity-50 flex items-center gap-1.5"><i data-lucide="send" class="w-3.5 h-3.5"></i>Send</button>
      </form>
    </div>
  </div>`;
}

const DEMO_REPLIES = [
  [/^\s*(hi|hello|hey|salam|assalamu)\b/, 'Hello! I can help with meals, activity, sleep and your health records. What would you like to check?'],
  [/thank/, 'You are welcome. Ask me anytime.'],
  [/what can you do|^\s*help\s*$/, 'Try asking me to **plan breakfast**, **show smartwatch data**, or give tips on **sleep**, **stress**, **weight** or **exercise**.'],
  [/smart ?watch|heart rate|pulse|spo2/, 'Your watch is not connected yet, so these are **sample readings**. A heart rate of 74 bpm and 98% oxygen would be typical at rest, and 6,482 steps would leave about 1,500 to reach 8,000.', [['Heart rate','74 bpm'],['SpO2','98%'],['Steps','6,482'],['Sleep','7h 10m']]],
  [/sleep better|insomnia|tips.*sleep/, 'Better sleep usually starts with a steady routine. Try going to bed and waking at the same time every day, skip tea or coffee after 4 PM, and put your phone away 30 minutes before bed.\n\nDo you have more trouble falling asleep or staying asleep?'],
  [/stress|anxious|anxiety/, 'That can feel heavy. Try breathing in for 4 seconds and out for 6, for about two minutes, then take a short walk if you can.\n\nIf stress keeps affecting your sleep or daily life, please talk to a doctor.'],
  [/lose weight|weight loss/, 'Steady habits work best. Fill half your plate with vegetables, include protein at each meal, cut back on sugary drinks and walk every day.\n\nA dietitian can help you set a target that is safe for your health conditions.'],
  [/exercise|workout/, 'A good starting week is 30 minutes of brisk walking on 5 days, plus light strength work on 2 days. Please check with your doctor before trying anything harder.'],
  [/headache|fever|chest pain|dizz/, 'I am sorry you are feeling unwell. I cannot assess symptoms, so please speak to a doctor. If you have chest pain, trouble breathing or fainting, get emergency care now.'],
  [/dinner/, () => `For a light dinner, I suggest a small portion of rice with ${hasAllergy('fish') ? 'dal' : 'grilled fish'}, mixed vegetables and a cucumber salad.\n\nIt is filling without being heavy. Would you like a vegetarian option?`],
  [/breakfast/, () => `Here is a balanced start for your morning: one whole-wheat roti${hasAllergy('wheat|gluten') ? ' (swap for rice, since you avoid wheat)' : ''}, ${hasAllergy('egg') ? 'a bowl of dal' : 'a boiled egg'}, sautéed vegetables and a small fruit.\n\nThis gives you protein and fibre to stay full until lunch. Would you like another option?`],
];
function hasAllergy(re) {
  const p = state.profile;
  return new RegExp(re, 'i').test(JSON.stringify([p.allergies, p.intolerances]));
}
function buildSmartAiVisualReply(msg) {
  const q = msg.toLowerCase();
  const demo = DEMO_REPLIES.find(d => d[0].test(q));
  if (demo) return { text: typeof demo[1] === 'function' ? demo[1]() : demo[1], kpis: (demo[2] || []).map(k => ({ label: k[0], value: k[1] })) };
  const p = state.profile;
  const t = Service.dayTotals(state.selectedDate);
  const tgt = p.targets;
  const l = Service.dayLife(state.selectedDate);
  const bmi = p.heightCm > 0 ? (p.weightKg / Math.pow(p.heightCm / 100, 2)).toFixed(1) : '—';
  const latestRep = state.reports[0];

  if (/profile|about me|my detail|my health|bmi|medication|allergy|condition/i.test(q)) {
    return {
      text: `Here is your complete saved health profile for **${p.name}**. Every recommendation and food suitability badge updates live from these details.`,
      kpis: [
        { label: 'BMI', value: `${bmi}` },
        { label: 'Weight', value: Units.weight(p.weightKg, p.units.weight) },
        { label: 'Height', value: Units.height(p.heightCm, p.units.height) },
        { label: 'Daily Goal', value: `${tgt.kcal} kcal`, cls: 'text-[#164A36]' },
      ],
      table: {
        headers: ['Profile Field', 'Current Value'],
        rows: [
          ['Full Name', p.name || '—'],
          ['Email', p.email || '—'],
          ['Date of Birth / Gender', `${p.dob || '—'} · ${p.gender || '—'}`],
          ['Activity / Diet', `${p.activityLevel || '—'} · ${p.dietaryPreference || '—'}`],
          ['Medical Conditions', p.conditions.length ? p.conditions.join(', ') : 'None listed'],
          ['Allergies', p.allergies.length ? p.allergies.join(', ') : 'None listed'],
          ['Medications', p.medications.length ? p.medications.map(m => `${m.name} (${m.dosage})`).join(', ') : 'None listed'],
          ['Health Goals', (p.goals || []).length ? p.goals.join(', ') : 'General nutrition'],
        ]
      },
      barChart: {
        title: 'Today\'s Intake vs. Profile Targets',
        unit: '% of goal',
        bars: [
          { label: 'Calories', value: t.kcal, max: tgt.kcal, display: `${Math.round(t.kcal)} / ${tgt.kcal} kcal`, color: 'bg-[#8AC95A]' },
          { label: 'Protein', value: t.prot, max: tgt.prot, display: `${Math.round(t.prot)} / ${tgt.prot} g`, color: 'bg-[#8AC95A]' },
          { label: 'Carbs', value: t.carb, max: tgt.carb, display: `${Math.round(t.carb)} / ${tgt.carb} g`, color: 'bg-blue-500' },
          { label: 'Fat', value: t.fat, max: tgt.fat, display: `${Math.round(t.fat)} / ${tgt.fat} g`, color: 'bg-amber-500' },
        ]
      },
      foodIds: []
    };
  }

  if (/iron|anemia|ferritin|hemoglobin/i.test(q)) {
    const picks = FOODS
      .filter(f => (f.iron || 0) >= 1.5 && evaluateSuitability(f, p).status !== 'avoid')
      .sort((a, b) => (b.iron || 0) - (a.iron || 0))
      .slice(0, 6);
    const maxIron = Math.max(1, ...picks.map(f => f.iron || 0));
    return {
      text: `I scanned **${FOODS.length} foods** in your database and filtered out allergen conflicts (${p.allergies.join(', ') || 'none'}). Here are the top iron-rich options (tip: pair with Vitamin C and separate from tea/coffee if taking iron supplements).`,
      barChart: {
        title: 'Iron Content Comparison (per 100g)',
        unit: 'mg Iron',
        bars: picks.map(f => ({ label: f.name, value: f.iron || 0, max: maxIron, display: `${f.iron} mg`, color: 'bg-rose-500' }))
      },
      table: {
        headers: ['Food', 'Iron', 'Protein', 'Calories', 'Suitability'],
        rows: picks.map(f => [f.name, `${f.iron} mg`, `${f.prot} g`, `${Math.round(f.kcal)}`, evaluateSuitability(f, p).label])
      },
      foodIds: picks.slice(0, 3).map(f => f.id)
    };
  }

  if (/report|blood|lab|hba1c|glucose|sugar|cholesterol|vitamin d/i.test(q) && latestRep) {
    const flagged = latestRep.biomarkers.filter(b => b.status !== 'Normal');
    const safePicks = FOODS.filter(f => evaluateSuitability(f, p).status === 'suitable' && ((f.fiber || 0) >= 3 || f.prot >= 15)).slice(0, 3);
    return {
      text: `Based on your latest report (**${latestRep.title}**, ${latestRep.date}), **${flagged.length} of ${latestRep.biomarkers.length}** biomarkers are outside typical reference ranges. Always confirm changes with your clinician.`,
      kpis: [
        { label: 'Total Markers', value: String(latestRep.biomarkers.length) },
        { label: 'Flagged', value: String(flagged.length), cls: flagged.length ? 'text-amber-600' : 'text-[#164A36]' },
        { label: 'Report Date', value: latestRep.date },
        { label: 'Conditions', value: String(p.conditions.length) },
      ],
      table: {
        headers: ['Biomarker', 'Result', 'Ref Range', 'Status'],
        rows: latestRep.biomarkers.map(b => [b.name, `${b.value} ${b.unit}`, b.range, b.status])
      },
      barChart: {
        title: 'Key Lab Indicators Snapshot',
        unit: 'Relative to reference high',
        bars: latestRep.biomarkers.slice(0, 5).map(b => {
          const val = typeof b.value === 'number' ? b.value : 0;
          const color = b.status === 'High' ? 'bg-rose-500' : b.status === 'Low' ? 'bg-amber-500' : 'bg-[#8AC95A]';
          return { label: b.name, value: val, max: Math.max(val * 1.15, 1), display: `${b.value} ${b.unit}`, sub: `(${b.status})`, color };
        })
      },
      foodIds: safePicks.map(f => f.id)
    };
  }

  if (/calorie|macro|protein|today|chart|eaten|logged/i.test(q)) {
    const highProt = FOODS.filter(f => f.prot >= 16 && evaluateSuitability(f, p).status === 'suitable').sort((a, b) => b.prot - a.prot).slice(0, 5);
    return {
      text: `You have logged **${Math.round(t.kcal)} kcal** so far today (**${Math.max(0, Math.round(tgt.kcal - t.kcal))} kcal remaining**) with **${Math.round(t.prot)}g** of your **${tgt.prot}g** protein goal.`,
      kpis: [
        { label: 'Calories Left', value: `${Math.max(0, Math.round(tgt.kcal - t.kcal))} kcal`, cls: 'text-[#164A36]' },
        { label: 'Protein', value: `${Math.round(t.prot)} / ${tgt.prot}g` },
        { label: 'Carbs', value: `${Math.round(t.carb)} / ${tgt.carb}g` },
        { label: 'Fiber', value: `${t.fiber.toFixed(1)} g` },
      ],
      barChart: {
        title: 'Daily Macro Progress',
        unit: 'Consumed vs. Goal',
        bars: [
          { label: 'Calories', value: t.kcal, max: tgt.kcal, display: `${Math.round(t.kcal)} kcal`, sub: `/ ${tgt.kcal}`, color: 'bg-[#8AC95A]' },
          { label: 'Protein', value: t.prot, max: tgt.prot, display: `${Math.round(t.prot)} g`, sub: `/ ${tgt.prot}g`, color: 'bg-[#8AC95A]' },
          { label: 'Carbs', value: t.carb, max: tgt.carb, display: `${Math.round(t.carb)} g`, sub: `/ ${tgt.carb}g`, color: 'bg-blue-500' },
          { label: 'Fat', value: t.fat, max: tgt.fat, display: `${Math.round(t.fat)} g`, sub: `/ ${tgt.fat}g`, color: 'bg-amber-500' },
        ]
      },
      table: {
        headers: ['Top Safe High-Protein Picks', 'Protein', 'Carbs', 'Calories'],
        rows: highProt.map(f => [f.name, `${f.prot} g`, `${f.carb} g`, `${Math.round(f.kcal)}`])
      },
      foodIds: highProt.slice(0, 3).map(f => f.id)
    };
  }

  if (/water|sleep|step|weight|lifestyle/i.test(q)) {
    return {
      text: `Here's your live lifestyle snapshot for today (${state.selectedDate}) compared against your saved targets.`,
      barChart: {
        title: 'Daily Lifestyle Goals',
        unit: 'Progress',
        bars: [
          { label: 'Water Intake', value: l.waterMl, max: tgt.waterMl, display: Units.water(l.waterMl, p.units.water), sub: `/ ${Units.water(tgt.waterMl, p.units.water)}`, color: 'bg-blue-500' },
          { label: 'Steps', value: l.steps, max: tgt.steps, display: l.steps.toLocaleString(), sub: `/ ${tgt.steps.toLocaleString()}`, color: 'bg-[#8AC95A]' },
          { label: 'Sleep', value: l.sleepH, max: tgt.sleepH, display: `${l.sleepH.toFixed(1)} h`, sub: `/ ${tgt.sleepH} h`, color: 'bg-[#8AC95A]' },
        ]
      },
      table: {
        headers: ['Metric', 'Logged Today', 'Goal'],
        rows: [
          ['Water', Units.water(l.waterMl, p.units.water), Units.water(tgt.waterMl, p.units.water)],
          ['Steps', l.steps.toLocaleString(), tgt.steps.toLocaleString()],
          ['Sleep', `${l.sleepH.toFixed(1)} h (Quality ${l.sleepQuality}/100)`, `${tgt.sleepH} h`],
          ['Weight', Units.weight(l.weightKg, p.units.weight), Units.weight(p.goalWeightKg, p.units.weight)],
        ]
      },
      foodIds: []
    };
  }

  const base = Service.aiReply(msg);
  const fcards = (base.foodIds || []).map(id => FOOD_MAP.get(id)).filter(Boolean);
  const maxCal = Math.max(100, ...fcards.map(f => f.kcal || 0));
  return {
    text: base.text,
    table: fcards.length ? {
      headers: ['Food', 'Calories', 'Protein', 'Carbs', 'Suitability'],
      rows: fcards.map(f => [f.name, `${Math.round(f.kcal)} kcal`, `${f.prot}g`, `${f.carb}g`, evaluateSuitability(f, p).label])
    } : null,
    barChart: fcards.length ? {
      title: 'Calorie Comparison (per 100g)',
      unit: 'kcal',
      bars: fcards.map(f => ({ label: f.name, value: f.kcal, max: maxCal, display: `${Math.round(f.kcal)} kcal`, color: 'bg-[#8AC95A]' }))
    } : null,
    foodIds: base.foodIds || []
  };
}

function sendChat(raw) {
  const msg = (raw || '').trim();
  if (!msg || aiThinking) return;
  const thr = getActiveThread();
  if (thr.title === 'New Conversation' || thr.title === 'Welcome & Profile Overview') {
    thr.title = msg.slice(0, 34) + (msg.length > 34 ? '…' : '');
  }
  thr.messages.push({ id: 'u' + Date.now(), role: 'user', ts: new Date().toISOString(), text: msg });
  thr.updatedAt = new Date().toISOString();
  aiThinking = true;

  const shuffled = aiPhrases(/report|blood|lab/i.test(msg) ? 'report' : /exercise|step|water|sleep|workout/i.test(msg) ? 'fitness' : /medic|prescription/i.test(msg) ? 'medicine' : 'food');
  let stepIdx = 0;
  aiStatusText = shuffled[0];
  saveAiThreads();
  refreshFloatingAi();

  clearInterval(aiStatusTimer);
  aiStatusTimer = setInterval(() => {
    stepIdx = (stepIdx + 1) % shuffled.length;
    aiStatusText = shuffled[stepIdx];
    const el = document.getElementById('aiLiveStatus');
    if (el) el.textContent = aiStatusText;
  }, 560);

  setTimeout(async () => {
    let reply = buildSmartAiVisualReply(msg);
    if (aiKey()) {
      try {
        reply = { text: await callOpenAi([{ role: 'system', content: healthContext() },
          ...thr.messages.slice(-12).map(m => ({ role: m.role === 'ai' ? 'assistant' : 'user', content: m.text }))]) };
      } catch (e) { reply.text = `OpenAI request failed (${e.message}). Built-in answer: ${reply.text}`; }
    }
    clearInterval(aiStatusTimer);
    aiStatusTimer = null;
    thr.messages.push({
      id: 'a' + Date.now(),
      role: 'ai',
      ts: new Date().toISOString(),
      text: reply.text,
      kpis: reply.kpis || [],
      table: reply.table || null,
      barChart: reply.barChart || null,
      foodIds: reply.foodIds || [],
      fresh: true
    });
    thr.updatedAt = new Date().toISOString();
    aiThinking = false;
    aiStatusText = '';
    saveAiThreads();
    refreshFloatingAi();
  }, 2600);
}

function renderProfilePage() {
  const p = state.profile;
  return `
  <div class="max-w-4xl mx-auto space-y-5">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div class="flex items-center gap-3.5">
        ${avatarHtml(p, 'w-14 h-14 text-lg')}
        <div><h1 class="font-display text-2xl font-extrabold">${escapeHtml(p.name)}</h1><p class="text-xs text-slate-500">${escapeHtml(p.email)} · Saved locally in browser</p></div>
      </div>
      <div class="flex gap-2">
        <button onclick="state.stage='onboarding';state.onboardingStep=1;saveState();renderApp();" class="px-3.5 py-2 rounded-xl card text-xs font-semibold">Edit Onboarding Wizard</button>
        <button onclick="resetDemoAll()" class="px-3.5 py-2 rounded-xl bg-rose-50  text-rose-700  text-xs font-semibold">Reset Demo Data</button>
      </div>
    </div>

    <div class="card rounded-3xl p-6 space-y-5">
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div class="p-3 rounded-2xl bg-slate-50 "><div class="text-[10px] font-bold text-slate-400 uppercase">Height</div><div class="font-bold text-sm mt-0.5">${Units.height(p.heightCm, p.units.height)}</div></div>
        <div class="p-3 rounded-2xl bg-slate-50 "><div class="text-[10px] font-bold text-slate-400 uppercase">Weight</div><div class="font-bold text-sm mt-0.5">${Units.weight(p.weightKg, p.units.weight)}</div></div>
        <div class="p-3 rounded-2xl bg-slate-50 "><div class="text-[10px] font-bold text-slate-400 uppercase">Diet</div><div class="font-bold text-sm mt-0.5">${escapeHtml(p.dietaryPreference)}</div></div>
        <div class="p-3 rounded-2xl bg-slate-50 "><div class="text-[10px] font-bold text-slate-400 uppercase">Activity</div><div class="font-bold text-sm mt-0.5">${escapeHtml(p.activityLevel)}</div></div>
      </div>

      <div>
        <div class="text-xs font-bold uppercase text-slate-400 mb-2">Preferred Display Units</div>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <select onchange="state.profile.units.weight=this.value;saveState();renderApp();" class="px-3 py-2 rounded-xl border border-slate-200  bg-white  text-xs font-semibold"><option value="kg" ${p.units.weight==='kg'?'selected':''}>Weight: kg</option><option value="lb" ${p.units.weight==='lb'?'selected':''}>Weight: lb</option></select>
          <select onchange="state.profile.units.height=this.value;saveState();renderApp();" class="px-3 py-2 rounded-xl border border-slate-200  bg-white  text-xs font-semibold"><option value="cm" ${p.units.height==='cm'?'selected':''}>Height: cm</option><option value="ft" ${p.units.height==='ft'?'selected':''}>Height: ft/in</option></select>
          <select onchange="state.profile.units.water=this.value;saveState();renderApp();" class="px-3 py-2 rounded-xl border border-slate-200  bg-white  text-xs font-semibold"><option value="mL" ${p.units.water==='mL'?'selected':''}>Water: mL</option><option value="L" ${p.units.water==='L'?'selected':''}>Water: L</option><option value="oz" ${p.units.water==='oz'?'selected':''}>Water: fl oz</option></select>
          <button onclick="state.stage='login';saveState();renderApp();" class="px-3 py-2 rounded-xl border border-slate-200  text-xs font-semibold hover:bg-slate-50 ">Back to Login Screen</button>
        </div>
      </div>

      <div>
        <div class="text-xs font-bold uppercase text-slate-400 mb-2">Active Medical Conditions (updates food badges live)</div>
        <div class="flex flex-wrap gap-1.5">${CONDITION_OPTIONS.map(c => `<button onclick="toggleArr('conditions','${c.code}')" class="px-2.5 py-1.5 rounded-xl text-[11px] font-semibold ${p.conditions.includes(c.code)?'bg-navy-900  text-white':'bg-slate-100  text-slate-600 '}">${escapeHtml(c.label)}</button>`).join('')}</div>
      </div>

      <div>
        <div class="text-xs font-bold uppercase text-slate-400 mb-2">Allergies</div>
        <div class="flex flex-wrap gap-1.5">${ALLERGEN_OPTIONS.map(a => `<button onclick="toggleArr('allergies','${a}')" class="px-2.5 py-1.5 rounded-xl text-[11px] font-semibold ${p.allergies.includes(a)?'bg-rose-600 text-white':'bg-slate-100  text-slate-600 '}">${a}</button>`).join('')}</div>
      </div>

    </div>
  </div>`;
}
