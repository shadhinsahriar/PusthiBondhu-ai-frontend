let charts = [];
function killCharts() { charts.forEach(c => { try { c.destroy(); } catch (e) {} }); charts = []; }
function escapeHtml(s) { return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function md(s) { return escapeHtml(s).replace(/\*\*(.+?)\*\*/g,'<strong class="font-semibold text-navy-900 ">$1</strong>').replace(/`(.+?)`/g,'<code class="text-[11px] bg-slate-200/70  px-1 rounded">$1</code>').replace(/\*(.+?)\*/g,'<em>$1</em>'); }
let toastT;
function toast(msg) {
  const el = document.getElementById('toast');
  el.innerHTML = `<i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-400"></i><span>${escapeHtml(msg)}</span>`;
  el.classList.remove('hidden'); lucide.createIcons();
  clearTimeout(toastT); toastT = setTimeout(() => el.classList.add('hidden'), 2800);
}
function ring(pct, size, stroke, color, label, sub) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r;
  const off = c - (Math.max(0, Math.min(100, pct)) / 100) * c;
  return `<div class="relative inline-flex items-center justify-center shrink-0" style="width:${size}px;height:${size}px;">
    <svg width="${size}" height="${size}" class="-rotate-90">
      <circle cx="${size/2}" cy="${size/2}" r="${r}" stroke="currentColor" stroke-width="${stroke}" fill="none" class="text-slate-200/80 "/>
      <circle cx="${size/2}" cy="${size/2}" r="${r}" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" fill="none" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" class="ring-stroke"/>
    </svg>
    <div class="absolute inset-0 flex flex-col items-center justify-center text-center">
      <span class="font-display font-extrabold tabular-nums leading-none ${size>=120?'text-2xl':'text-xs'}">${label}</span>
      ${sub ? `<span class="text-[10px] text-slate-500  mt-0.5">${sub}</span>` : ''}
    </div>
  </div>`;
}
function avatarHtml(profile, sz = 'w-8 h-8 text-xs') {
  const theme = (AVATAR_THEMES.find(a => a.id === profile.avatarTheme) || AVATAR_THEMES[0]).cls;
  const initials = (profile.name || 'U').split(' ').filter(Boolean).slice(0,2).map(x => x[0].toUpperCase()).join('');
  return `<div class="${sz} rounded-full bg-gradient-to-br ${theme} text-white font-display font-bold flex items-center justify-center shadow-sm shrink-0">${initials}</div>`;
}
function toggleTheme() {  }
function toggleUi3d() {
  state.ui3d = !state.ui3d;
  document.documentElement.classList.add('ui-3d');
  saveState();
  if (typeof showFluidToast === 'function') {
    showFluidToast(state.ui3d ? '3D Vibe Activated' : 'Flat Minimal Mode', state.ui3d ? 'Full UI depth, glossy bevels & dynamic tilt are now ON' : 'Switched to crisp flat elevation across all pages', 'layers');
  } else {
    toast(state.ui3d ? 'Full UI 3D Vibe ON' : 'Full UI 3D Vibe OFF');
  }
  renderApp();
}
function setAnalyticsPeriod(per) {
  state.analyticsPeriod = per;
  saveState();
  renderApp();
}
function setAnalyticsSector(sec) {
  state.analyticsSector = sec;
  saveState();
  renderApp();
}
function exportAnalyticsSummary() {
  const s = Service.analytics(state.analyticsPeriod);
  const msg = `${state.analyticsPeriod.toUpperCase()} Report · ${s.avgKcal} kcal/d · ${s.avgSleep}h sleep · ${s.totalWorkoutMin}m active`;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(msg).catch(() => {});
  }
  if (typeof showFluidToast === 'function') {
    showFluidToast('Report Snapshot Ready', msg, 'download-cloud');
  } else {
    toast('Copied report snapshot');
  }
}
function startDemoLogin() {
  state.stage = 'onboarding';
  state.onboardingStep = 1;
  saveState();
  renderApp();
}
function completeOnboarding() {
  state.stage = 'app';
  state.activeView = 'overview';
  saveState();
  toast('Welcome to Pushtibondhu AI! Your profile is saved locally.');
  renderApp();
}
function resetDemoAll() {
  try { localStorage.removeItem(APP_CONFIG.STORAGE_KEY); } catch (e) {}
  state = createDefaultState();
  saveState();
  document.documentElement.classList.remove('dark');
  toast('Demo data reset');
  renderApp();
}
function goView(v) {
  if (typeof closeFoodModal === 'function') closeFoodModal(); state.activeView = v; state.mobileMenuOpen = false; saveState(); renderApp(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
